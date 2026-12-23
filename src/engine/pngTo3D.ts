import * as THREE from 'three';

export interface PngConvertOptions {
  depth: number;       // 0.2 .. 1.5
  smoothness: number;  // 0 .. 1 (Gaussian blur passes on heightmap)
  invertMask?: boolean;
  material: THREE.Material;
}

/**
 * 1D squared Euclidean distance transform (Felzenszwalb & Huttenlocher).
 */
function edt1d(f: Float32Array, n: number, d: Float32Array, v: Int32Array, z: Float32Array) {
  let k = 0;
  v[0] = 0;
  z[0] = -1e20;
  z[1] = 1e20;

  for (let q = 1; q < n; q++) {
    let s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
    while (s <= z[k]) {
      k--;
      s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
    }
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = 1e20;
  }

  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++;
    const dx = q - v[k];
    d[q] = dx * dx + f[v[k]];
  }
}

function computeDistanceTransform(mask: Uint8Array, w: number, h: number): Float32Array {
  const INF = 1e12;
  const grid = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    grid[i] = mask[i] > 0 ? INF : 0;
  }

  const maxDim = Math.max(w, h);
  const f = new Float32Array(maxDim);
  const d = new Float32Array(maxDim);
  const v = new Int32Array(maxDim);
  const z = new Float32Array(maxDim + 1);

  // Columns
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) f[y] = grid[y * w + x];
    edt1d(f, h, d, v, z);
    for (let y = 0; y < h; y++) grid[y * w + x] = d[y];
  }

  // Rows
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) f[x] = grid[y * w + x];
    edt1d(f, w, d, v, z);
    for (let x = 0; x < w; x++) grid[y * w + x] = Math.sqrt(d[x]);
  }

  return grid;
}

function boxBlur(src: Float32Array, w: number, h: number): Float32Array {
  const dst = new Float32Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x;
      dst[idx] =
        (src[idx - w - 1] +
          src[idx - w] +
          src[idx - w + 1] +
          src[idx - 1] +
          src[idx] +
          src[idx + 1] +
          src[idx + w - 1] +
          src[idx + w] +
          src[idx + w + 1]) /
        9;
    }
  }
  return dst;
}

export async function build3DFromImage(
  imageUrl: string,
  opts: PngConvertOptions
): Promise<THREE.Group> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = 'anonymous';
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Failed to load image'));
    el.src = imageUrl;
  });

  const res = 192;
  const pad = 12;
  const canvas = document.createElement('canvas');
  canvas.width = res;
  canvas.height = res;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, res, res);

  // Fit image inside padded square
  const avail = res - pad * 2;
  const scale = Math.min(avail / img.width, avail / img.height);
  const drawW = img.width * scale;
  const drawH = img.height * scale;
  ctx.drawImage(img, (res - drawW) / 2, (res - drawH) / 2, drawW, drawH);

  const imgData = ctx.getImageData(0, 0, res, res).data;
  const mask = new Uint8Array(res * res);

  // Detect if image has meaningful transparency
  let hasAlpha = false;
  for (let i = 3; i < imgData.length; i += 4) {
    if (imgData[i] < 245) {
      hasAlpha = true;
      break;
    }
  }

  // Sample corner pixel as background reference when opaque
  const bgR = imgData[0];
  const bgG = imgData[1];
  const bgB = imgData[2];

  for (let i = 0; i < res * res; i++) {
    const r = imgData[i * 4];
    const g = imgData[i * 4 + 1];
    const b = imgData[i * 4 + 2];
    const a = imgData[i * 4 + 3];

    let inside = false;
    if (hasAlpha) {
      inside = a > 96;
    } else {
      const diff = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);
      inside = diff > 45;
    }
    if (opts.invertMask) inside = !inside;
    mask[i] = inside ? 1 : 0;
  }

  const dist = computeDistanceTransform(mask, res, res);
  let maxDist = 1;
  for (let i = 0; i < dist.length; i++) {
    if (dist[i] > maxDist) maxDist = dist[i];
  }

  // Convert distance to smooth spherical/pillow height profile
  let height: Float32Array = new Float32Array(res * res);
  const bevelRadius = Math.max(4, maxDist * 0.65);
  for (let i = 0; i < res * res; i++) {
    if (mask[i] === 0) {
      height[i] = 0;
    } else {
      const t = Math.min(1, dist[i] / bevelRadius);
      // Circular arc profile for realistic rounded chrome edge
      height[i] = Math.sqrt(Math.max(0, 1 - (1 - t) * (1 - t)));
    }
  }

  const blurPasses = Math.round(1 + opts.smoothness * 4);
  for (let p = 0; p < blurPasses; p++) {
    height = boxBlur(height, res, res);
    // Keep outside zeroed
    for (let i = 0; i < res * res; i++) {
      if (mask[i] === 0) height[i] = 0;
    }
  }

  // Build double-sided inflated mesh only for foreground quads
  const worldSize = 3.2;
  const halfWorld = worldSize * 0.5;
  const zScale = opts.depth * 0.55;

  const positions: number[] = [];
  const indices: number[] = [];
  const frontIndex = new Int32Array(res * res).fill(-1);
  const backIndex = new Int32Array(res * res).fill(-1);

  const getOrAddVertex = (x: number, y: number, isFront: boolean): number => {
    const idx = y * res + x;
    const map = isFront ? frontIndex : backIndex;
    if (map[idx] !== -1) return map[idx];

    const wx = (x / (res - 1) - 0.5) * worldSize;
    const wy = -(y / (res - 1) - 0.5) * worldSize;
    const wz = height[idx] * zScale * (isFront ? 1 : -1);

    const vIdx = positions.length / 3;
    positions.push(wx, wy, wz);
    map[idx] = vIdx;
    return vIdx;
  };

  for (let y = 0; y < res - 1; y++) {
    for (let x = 0; x < res - 1; x++) {
      const i00 = y * res + x;
      const i10 = y * res + (x + 1);
      const i01 = (y + 1) * res + x;
      const i11 = (y + 1) * res + (x + 1);

      // Include quad if at least 2 corners are inside the mask
      const count = mask[i00] + mask[i10] + mask[i01] + mask[i11];
      if (count >= 2) {
        const f00 = getOrAddVertex(x, y, true);
        const f10 = getOrAddVertex(x + 1, y, true);
        const f01 = getOrAddVertex(x, y + 1, true);
        const f11 = getOrAddVertex(x + 1, y + 1, true);

        indices.push(f00, f01, f10);
        indices.push(f10, f01, f11);

        const b00 = getOrAddVertex(x, y, false);
        const b10 = getOrAddVertex(x + 1, y, false);
        const b01 = getOrAddVertex(x, y + 1, false);
        const b11 = getOrAddVertex(x + 1, y + 1, false);

        indices.push(b00, b10, b01);
        indices.push(b10, b11, b01);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  // Center bounding box
  geo.computeBoundingBox();
  if (geo.boundingBox) {
    const center = new THREE.Vector3();
    geo.boundingBox.getCenter(center);
    geo.translate(-center.x, -center.y, -center.z);
  }

  // Silence unused variable warning if any
  void halfWorld;

  const mesh = new THREE.Mesh(geo, opts.material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  const group = new THREE.Group();
  group.add(mesh);
  return group;
}
