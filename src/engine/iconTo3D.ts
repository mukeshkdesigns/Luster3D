import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export interface Convert3DOptions {
  depth: number;       // 0.1 .. 1.0
  bevel: number;       // 0.02 .. 0.28
  inflate?: number;    // 0 .. 1.0
  invertMask?: boolean;
  material: THREE.Material;
}

type Pt = [number, number];

/**
 * Chaikin corner-cutting curve smoothing for closed 2D polylines.
 */
function chaikinClosed(pts: Pt[], iterations: number): Pt[] {
  let cur = pts;
  for (let it = 0; it < iterations; it++) {
    const next: Pt[] = [];
    const n = cur.length;
    for (let i = 0; i < n; i++) {
      const p0 = cur[i];
      const p1 = cur[(i + 1) % n];
      next.push([0.75 * p0[0] + 0.25 * p1[0], 0.75 * p0[1] + 0.25 * p1[1]]);
      next.push([0.25 * p0[0] + 0.75 * p1[0], 0.25 * p0[1] + 0.75 * p1[1]]);
    }
    cur = next;
  }
  return cur;
}

function signedArea(pts: Pt[]): number {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[(i + 1) % pts.length];
    a += x0 * y1 - x1 * y0;
  }
  return a * 0.5;
}

function pointInPoly(pt: Pt, poly: Pt[]): boolean {
  let inside = false;
  const [x, y] = pt;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/**
 * Extracts smooth closed 2D contours from a scalar field using Marching Squares
 * with linear sub-pixel interpolation, then chains segments into closed loops.
 */
function extractContours(field: Float32Array, w: number, h: number, iso = 0.5): Pt[][] {
  const segments: [Pt, Pt][] = [];

  const interp = (v1: number, v2: number): number => {
    const d = v2 - v1;
    if (Math.abs(d) < 1e-6) return 0.5;
    return Math.max(0, Math.min(1, (iso - v1) / d));
  };

  for (let y = 0; y < h - 1; y++) {
    for (let x = 0; x < w - 1; x++) {
      const v0 = field[y * w + x];         // top-left
      const v1 = field[y * w + x + 1];     // top-right
      const v2 = field[(y + 1) * w + x + 1]; // bottom-right
      const v3 = field[(y + 1) * w + x];   // bottom-left

      const idx =
        (v0 >= iso ? 8 : 0) |
        (v1 >= iso ? 4 : 0) |
        (v2 >= iso ? 2 : 0) |
        (v3 >= iso ? 1 : 0);

      if (idx === 0 || idx === 15) continue;

      const top: Pt = [x + interp(v0, v1), y];
      const right: Pt = [x + 1, y + interp(v1, v2)];
      const bottom: Pt = [x + interp(v3, v2), y + 1];
      const left: Pt = [x, y + interp(v0, v3)];

      switch (idx) {
        case 1: segments.push([left, bottom]); break;
        case 2: segments.push([bottom, right]); break;
        case 3: segments.push([left, right]); break;
        case 4: segments.push([top, right]); break;
        case 5: segments.push([left, top]); segments.push([bottom, right]); break;
        case 6: segments.push([top, bottom]); break;
        case 7: segments.push([left, top]); break;
        case 8: segments.push([top, left]); break;
        case 9: segments.push([top, bottom]); break;
        case 10: segments.push([top, right]); segments.push([left, bottom]); break;
        case 11: segments.push([top, right]); break;
        case 12: segments.push([right, left]); break;
        case 13: segments.push([right, bottom]); break;
        case 14: segments.push([bottom, left]); break;
      }
    }
  }

  // Chain segments into closed loops
  const key = (p: Pt) => `${Math.round(p[0] * 1000)},${Math.round(p[1] * 1000)}`;
  const adj = new Map<string, number[]>();
  segments.forEach(([a, b], i) => {
    const ka = key(a);
    const kb = key(b);
    if (!adj.has(ka)) adj.set(ka, []);
    if (!adj.has(kb)) adj.set(kb, []);
    adj.get(ka)!.push(i);
    adj.get(kb)!.push(i);
  });

  const used = new Uint8Array(segments.length);
  const loops: Pt[][] = [];

  for (let i = 0; i < segments.length; i++) {
    if (used[i]) continue;
    used[i] = 1;
    const loop: Pt[] = [segments[i][0], segments[i][1]];
    let cur = segments[i][1];
    const startKey = key(segments[i][0]);

    for (let guard = 0; guard < segments.length; guard++) {
      const k = key(cur);
      if (k === startKey && loop.length > 3) break;
      const candidates = adj.get(k);
      if (!candidates) break;
      let nextIdx = -1;
      for (const ci of candidates) {
        if (!used[ci]) {
          nextIdx = ci;
          break;
        }
      }
      if (nextIdx === -1) break;
      used[nextIdx] = 1;
      const [a, b] = segments[nextIdx];
      cur = key(a) === k ? b : a;
      loop.push(cur);
    }

    if (loop.length >= 6) {
      loops.push(chaikinClosed(loop, 3));
    }
  }

  return loops;
}

function loopsToShapes(loops: Pt[][]): THREE.Shape[] {
  const withArea = loops.map((pts) => ({ pts, area: Math.abs(signedArea(pts)) }));
  withArea.sort((a, b) => b.area - a.area);

  const outers: { pts: Pt[]; holes: Pt[][] }[] = [];
  for (const item of withArea) {
    if (item.area < 4) continue;
    const sample = item.pts[0];
    let parent: { pts: Pt[]; holes: Pt[][] } | null = null;
    for (const o of outers) {
      if (pointInPoly(sample, o.pts)) {
        parent = o;
      }
    }
    if (parent) {
      parent.holes.push(item.pts);
    } else {
      outers.push({ pts: item.pts, holes: [] });
    }
  }

  return outers.map(({ pts, holes }) => {
    const shape = new THREE.Shape();
    pts.forEach(([x, y], i) => {
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
    shape.closePath();

    for (const holePts of holes) {
      const path = new THREE.Path();
      holePts.forEach(([x, y], i) => {
        if (i === 0) path.moveTo(x, y);
        else path.lineTo(x, y);
      });
      path.closePath();
      shape.holes.push(path);
    }
    return shape;
  });
}

function cleanContourPoints(rawPts: THREE.Vector2[], minDist: number): THREE.Vector2[] {
  // getSpacedPoints(N) includes the closing duplicate point at the end; strip it first
  let pts = rawPts.slice();
  if (pts.length > 2 && pts[pts.length - 1].distanceTo(pts[0]) < 1e-4) {
    pts.pop();
  }
  if (pts.length < 3) return pts;

  const out: THREE.Vector2[] = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    if (pts[i].distanceTo(out[out.length - 1]) >= minDist) {
      out.push(pts[i]);
    }
  }
  while (out.length > 3 && out[out.length - 1].distanceTo(out[0]) < minDist) {
    out.pop();
  }

  // Remove 180-degree foldback spikes and collinear points on straight edges
  // (collinear points create thin sliver triangles on flat caps)
  const filtered: THREE.Vector2[] = [];
  const n = out.length;
  for (let i = 0; i < n; i++) {
    const prev = out[(i - 1 + n) % n];
    const curr = out[i];
    const next = out[(i + 1) % n];
    const d1 = new THREE.Vector2().subVectors(curr, prev).normalize();
    const d2 = new THREE.Vector2().subVectors(next, curr).normalize();
    const dot = d1.dot(d2);
    // Keep point if it's neither a 180° foldback nor a dead-straight collinear point
    if (dot > -0.9 && dot < 0.9999) {
      filtered.push(curr);
    }
  }
  return filtered.length >= 3 ? filtered : out;
}

function cleanShape(shape: THREE.Shape, minDist: number, flipY: boolean): THREE.Shape {
  const ySign = flipY ? -1 : 1;
  const outerPts = cleanContourPoints(shape.getSpacedPoints(180), minDist).map(
    (p) => new THREE.Vector2(p.x, p.y * ySign)
  );
  const cleaned = new THREE.Shape(outerPts);
  for (const hole of shape.holes) {
    const holePts = cleanContourPoints(hole.getSpacedPoints(110), minDist).map(
      (p) => new THREE.Vector2(p.x, p.y * ySign)
    );
    if (holePts.length >= 3) {
      cleaned.holes.push(new THREE.Path(holePts));
    }
  }
  return cleaned;
}

function extrudeSmoothShapes(
  shapes: THREE.Shape[],
  opts: Convert3DOptions,
  flipY: boolean
): THREE.Group {
  const group = new THREE.Group();
  if (shapes.length === 0) return group;

  const prepared = shapes.map((s) => cleanShape(s, 0.001, flipY));

  const box2 = new THREE.Box2();
  for (const s of prepared) {
    for (const p of s.getPoints(24)) {
      box2.expandByPoint(p);
    }
  }

  const size = new THREE.Vector2();
  const center = new THREE.Vector2();
  box2.getSize(size);
  box2.getCenter(center);

  const targetSize = 3.0;
  const maxDim = Math.max(size.x, size.y, 0.001);
  const scale = targetSize / maxDim;
  const minDist = 0.014 / scale;

  for (const rawShape of prepared) {
    const shape = cleanShape(rawShape, minDist, false);
    const inf = Math.max(0, Math.min(1, opts.inflate ?? 0));
    const bevelThickness = (opts.bevel + inf * 0.14) / scale;
    const bevelSize = (opts.bevel * 0.65 + inf * 0.08) / scale;
    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: opts.depth / scale,
      bevelEnabled: true,
      bevelThickness,
      bevelSize,
      bevelSegments: inf > 0.001 ? 28 : 20,
      curveSegments: inf > 0.001 ? 28 : 24,
    });

    extrudeGeo.translate(-center.x, -center.y, -(opts.depth / scale) * 0.5);
    // Strictly positive scale preserves outward triangle winding (never inside-out!)
    extrudeGeo.scale(scale, scale, scale);

    // Strip uv and normal before mergeVertices so cap, bevel, and side-wall vertices
    // actually weld together and produce seamless smooth normals with no hard ring crease.
    extrudeGeo.deleteAttribute('uv');
    extrudeGeo.deleteAttribute('normal');
    let smoothGeo = mergeVertices(extrudeGeo, 1e-4);
    extrudeGeo.dispose();

    if (inf > 0.001) {
      // 1 pass of 1-to-4 subdivision so flat caps have interior vertices for smooth membrane inflation
      const idxAttr = smoothGeo.getIndex();
      if (idxAttr && idxAttr.count / 3 < 10000) {
        const pos = smoothGeo.getAttribute('position');
        const triCount = idxAttr.count / 3;
        const nextPos = new Float32Array(triCount * 12 * 3);
        let ptr = 0;
        const writeTri = (
          ax: number, ay: number, az: number,
          bx: number, by: number, bz: number,
          cx: number, cy: number, cz: number
        ) => {
          nextPos[ptr++] = ax; nextPos[ptr++] = ay; nextPos[ptr++] = az;
          nextPos[ptr++] = bx; nextPos[ptr++] = by; nextPos[ptr++] = bz;
          nextPos[ptr++] = cx; nextPos[ptr++] = cy; nextPos[ptr++] = cz;
        };
        for (let t = 0; t < triCount; t++) {
          const i0 = idxAttr.getX(t * 3);
          const i1 = idxAttr.getX(t * 3 + 1);
          const i2 = idxAttr.getX(t * 3 + 2);
          const ax = pos.getX(i0), ay = pos.getY(i0), az = pos.getZ(i0);
          const bx = pos.getX(i1), by = pos.getY(i1), bz = pos.getZ(i1);
          const cx = pos.getX(i2), cy = pos.getY(i2), cz = pos.getZ(i2);
          const abx = (ax + bx) * 0.5, aby = (ay + by) * 0.5, abz = (az + bz) * 0.5;
          const bcx = (bx + cx) * 0.5, bcy = (by + cy) * 0.5, bcz = (bz + cz) * 0.5;
          const cax = (cx + ax) * 0.5, cay = (cy + ay) * 0.5, caz = (cz + az) * 0.5;
          writeTri(ax, ay, az, abx, aby, abz, cax, cay, caz);
          writeTri(abx, aby, abz, bx, by, bz, bcx, bcy, bcz);
          writeTri(cax, cay, caz, bcx, bcy, bcz, cx, cy, cz);
          writeTri(abx, aby, abz, bcx, bcy, bcz, cax, cay, caz);
        }
        const subGeo = new THREE.BufferGeometry();
        subGeo.setAttribute('position', new THREE.BufferAttribute(nextPos, 3));
        const welded = mergeVertices(subGeo, 1e-4);
        subGeo.dispose();
        smoothGeo.dispose();
        smoothGeo = welded;
      }

      // Z-only Poisson membrane diffusion (XY stays exact, eliminating all polythene wrinkles)
      const pos = smoothGeo.getAttribute('position');
      const idx = smoothGeo.getIndex();
      if (idx) {
        const vCount = pos.count;
        const adj: number[][] = Array.from({ length: vCount }, () => []);
        for (let t = 0; t < idx.count; t += 3) {
          const a = idx.getX(t);
          const b = idx.getX(t + 1);
          const c = idx.getX(t + 2);
          adj[a].push(b, c);
          adj[b].push(a, c);
          adj[c].push(a, b);
        }

        const equatorZ = opts.depth * 0.35;
        const pressure = inf * 0.016;
        const passes = 14;
        const tmpZ = new Float32Array(vCount);

        for (let pass = 0; pass < passes; pass++) {
          for (let i = 0; i < vCount; i++) {
            const z = pos.getZ(i);
            const nbrs = adj[i];
            if (nbrs.length === 0 || Math.abs(z) <= equatorZ) {
              tmpZ[i] = z;
              continue;
            }
            let sumZ = 0;
            for (let j = 0; j < nbrs.length; j++) {
              sumZ += pos.getZ(nbrs[j]);
            }
            const avgZ = sumZ / nbrs.length;
            const diffused = z + (avgZ - z) * 0.55;
            tmpZ[i] = diffused + (z >= 0 ? 1 : -1) * pressure;
          }
          for (let i = 0; i < vCount; i++) {
            pos.setZ(i, tmpZ[i]);
          }
        }
        pos.needsUpdate = true;
      }
    }
    smoothGeo.computeVertexNormals();

    // Generate clean normalized [0..1] UVs so gradients, holo, carbon, brushed, wood, and marble textures map accurately
    smoothGeo.computeBoundingBox();
    const pos = smoothGeo.getAttribute('position');
    const nrm = smoothGeo.getAttribute('normal');
    const uvs = new Float32Array(pos.count * 2);
    const halfSpan = 1.5; // targetSize = 3.0 -> [-1.5, 1.5]
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const nx = Math.abs(nrm.getX(i));
      const ny = Math.abs(nrm.getY(i));
      const nz = Math.abs(nrm.getZ(i));
      // Blend z slightly into u/v on side walls so extruded edges don't stretch
      let u = (x + halfSpan) / (halfSpan * 2);
      let v = (y + halfSpan) / (halfSpan * 2);
      if (nz < 0.35) {
        if (nx > ny) u += z * 0.35;
        else v += z * 0.35;
      }
      uvs[i * 2] = u;
      uvs[i * 2 + 1] = v;
    }
    smoothGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

    const mesh = new THREE.Mesh(smoothGeo, opts.material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  return group;
}

export async function buildChrome3DIcon(
  source: { type: 'svg'; svg: string } | { type: 'image'; url: string },
  opts: Convert3DOptions
): Promise<THREE.Group> {
  if (source.type === 'svg') {
    const loader = new SVGLoader();
    const data = loader.parse(source.svg);
    const shapes: THREE.Shape[] = [];
    for (const path of data.paths) {
      const style = path.userData?.style ?? {};
      const fill = style.fill;
      const stroke = style.stroke;
      const hasFill = fill !== undefined && fill !== 'none';
      const hasStroke = stroke !== undefined && stroke !== 'none';

      if (hasFill || (!hasFill && !hasStroke)) {
        shapes.push(...SVGLoader.createShapes(path));
      }
    }
    if (shapes.length > 0) {
      return extrudeSmoothShapes(shapes, opts, true);
    }
  }

  // Raster (PNG/JPG/WebP) or stroke-only SVG fallback:
  // Rasterize at high resolution, trace smooth sub-pixel contours via Marching Squares + Chaikin,
  // and extrude with the exact same rounded-bevel vector pipeline.
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = 'anonymous';
    let revokeUrl: string | null = null;
    el.onload = () => {
      if (revokeUrl) URL.revokeObjectURL(revokeUrl);
      resolve(el);
    };
    el.onerror = () => {
      if (revokeUrl) URL.revokeObjectURL(revokeUrl);
      reject(new Error('Failed to load image'));
    };
    if (source.type === 'svg') {
      let svg = source.svg.trim();
      if (!svg.includes('width=') && svg.includes('<svg')) {
        svg = svg.replace('<svg', '<svg width="512" height="512"');
      }
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      revokeUrl = URL.createObjectURL(blob);
      el.src = revokeUrl;
    } else {
      el.src = source.url;
    }
  });

  const res = 220;
  const pad = 16;
  const canvas = document.createElement('canvas');
  canvas.width = res;
  canvas.height = res;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, res, res);

  const avail = res - pad * 2;
  const scale = Math.min(avail / (img.width || 512), avail / (img.height || 512));
  const drawW = (img.width || 512) * scale;
  const drawH = (img.height || 512) * scale;
  ctx.drawImage(img, (res - drawW) / 2, (res - drawH) / 2, drawW, drawH);

  const imgData = ctx.getImageData(0, 0, res, res).data;
  const field = new Float32Array(res * res);

  let hasAlpha = false;
  for (let i = 3; i < imgData.length; i += 4) {
    if (imgData[i] < 245) {
      hasAlpha = true;
      break;
    }
  }

  const bgR = imgData[0];
  const bgG = imgData[1];
  const bgB = imgData[2];

  for (let i = 0; i < res * res; i++) {
    const r = imgData[i * 4];
    const g = imgData[i * 4 + 1];
    const b = imgData[i * 4 + 2];
    const a = imgData[i * 4 + 3];

    let v = 0;
    if (hasAlpha) {
      v = a / 255;
    } else {
      const diff = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);
      v = Math.min(1, Math.max(0, (diff - 20) / 50));
    }
    if (opts.invertMask) v = 1 - v;
    field[i] = v;
  }

  const loops = extractContours(field, res, res, 0.5);
  const shapes = loopsToShapes(loops);
  return extrudeSmoothShapes(shapes, opts, true);
}
