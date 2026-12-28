import * as THREE from 'three';
import { getPresetById, TextureKind } from './presets';

const textureCache = new Map<string, THREE.CanvasTexture>();

function makeCachedTexture(
  key: string,
  draw: (ctx: CanvasRenderingContext2D, size: number) => void,
  size = 256,
  isColor = false,
  repeat = 2
): THREE.CanvasTexture {
  const cached = textureCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  draw(ctx, size);

  const tex = new THREE.CanvasTexture(canvas);
  if (repeat <= 1) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(1, 1);
  } else {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat, repeat);
  }
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

function getBumpTexture(kind: TextureKind): THREE.CanvasTexture | null {
  if (!kind || kind === 'none' || kind === 'holo-prism' || kind === 'oil-slick') return null;

  return makeCachedTexture(`bump:${kind}`, (ctx, s) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, s, s);

    if (kind === 'brushed') {
      for (let i = 0; i < 600; i++) {
        const y = (i * 73) % s;
        const v = i % 2 === 0 ? 175 : 95;
        ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
        ctx.fillRect(0, y, s, 1);
      }
    } else if (kind === 'damaged') {
      for (let i = 0; i < 240; i++) {
        const x1 = (i * 53) % s;
        const y1 = (i * 97) % s;
        const len = 12 + (i % 34);
        const ang = (i % 12) * 0.52;
        ctx.strokeStyle = i % 3 === 0 ? 'rgba(40,40,40,0.45)' : 'rgba(215,215,215,0.35)';
        ctx.lineWidth = 1 + (i % 2);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x1 + Math.cos(ang) * len, y1 + Math.sin(ang) * len);
        ctx.stroke();
      }
    } else if (kind === 'corrugated') {
      for (let x = 0; x < s; x += 16) {
        const g = ctx.createLinearGradient(x, 0, x + 16, 0);
        g.addColorStop(0, '#303030');
        g.addColorStop(0.5, '#e5e5e5');
        g.addColorStop(1, '#303030');
        ctx.fillStyle = g;
        ctx.fillRect(x, 0, 16, s);
      }
    } else if (kind === 'panel') {
      ctx.strokeStyle = '#252525';
      ctx.lineWidth = 4;
      for (let i = 0; i <= s; i += 64) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, s);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(s, i);
        ctx.stroke();
      }
    } else if (kind === 'carbon') {
      const cell = 16;
      for (let y = 0; y < s; y += cell) {
        for (let x = 0; x < s; x += cell) {
          const even = ((x / cell + y / cell) & 1) === 0;
          ctx.fillStyle = even ? '#b8b8b8' : '#4a4a4a';
          ctx.fillRect(x, y, cell, cell);
        }
      }
    } else if (kind === 'forged-carbon') {
      for (let i = 0; i < 180; i++) {
        const x = (i * 47) % s;
        const y = (i * 83) % s;
        const w = 10 + (i % 22);
        const h = 6 + (i % 14);
        const v = 50 + ((i * 37) % 150);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((i % 7) * 0.45);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.restore();
      }
    } else if (kind === 'wood') {
      for (let y = 0; y < s; y += 3) {
        const wave = Math.sin(y * 0.08) * 18;
        const v = 105 + Math.floor(Math.sin(y * 0.25 + wave * 0.1) * 35);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(0, y, s, 3);
      }
    } else if (kind === 'marble') {
      ctx.fillStyle = '#c8c8c8';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(70,70,70,0.45)';
      ctx.lineWidth = 2;
      for (let v = 0; v < 6; v++) {
        ctx.beginPath();
        let y = (v * 44) % s;
        ctx.moveTo(0, y);
        for (let x = 0; x <= s; x += 16) {
          y += Math.sin(x * 0.05 + v) * 8;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (kind === 'terrazzo' || kind === 'concrete') {
      const count = kind === 'terrazzo' ? 140 : 900;
      for (let i = 0; i < count; i++) {
        const x = (i * 61) % s;
        const y = (i * 107) % s;
        const r = kind === 'terrazzo' ? 3 + (i % 6) : 1 + (i % 2);
        const v = 60 + ((i * 29) % 160);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
}

function getColorTexture(
  id: string,
  baseColor: string,
  gradientTo?: string,
  kind?: TextureKind
): THREE.CanvasTexture | null {
  if (gradientTo) {
    return makeCachedTexture(
      `grad:${id}`,
      (ctx, s) => {
        const g = ctx.createLinearGradient(0, 0, 0, s);
        g.addColorStop(0, baseColor);
        g.addColorStop(1, gradientTo);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, s, s);
      },
      256,
      true,
      1
    );
  }

  if (kind === 'holo-prism') {
    return makeCachedTexture(
      'color:holo-prism',
      (ctx, s) => {
        const g = ctx.createLinearGradient(0, 0, s, s);
        g.addColorStop(0, '#22d3ee');
        g.addColorStop(0.25, '#818cf8');
        g.addColorStop(0.5, '#f472b6');
        g.addColorStop(0.75, '#facc15');
        g.addColorStop(1, '#34d399');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, s, s);
      },
      256,
      true,
      1
    );
  }

  if (kind === 'oil-slick') {
    return makeCachedTexture(
      'color:oil-slick',
      (ctx, s) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, s, s);
        const blobs = [
          { x: 0.25, y: 0.3, r: 110, c: 'rgba(6,182,212,0.75)' },
          { x: 0.72, y: 0.35, r: 120, c: 'rgba(236,72,153,0.75)' },
          { x: 0.45, y: 0.75, r: 115, c: 'rgba(34,197,94,0.65)' },
        ];
        for (const b of blobs) {
          const g = ctx.createRadialGradient(b.x * s, b.y * s, 0, b.x * s, b.y * s, b.r);
          g.addColorStop(0, b.c);
          g.addColorStop(1, 'rgba(15,23,42,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, s, s);
        }
      },
      256,
      true,
      1
    );
  }

  if (kind === 'marble') {
    const isDark = id.includes('black') || baseColor.toLowerCase() === '#18181b' || baseColor.toLowerCase() === '#09090b';
    return makeCachedTexture(
      `color:marble:${id}:${baseColor}`,
      (ctx, s) => {
        ctx.fillStyle = baseColor;
        ctx.fillRect(0, 0, s, s);

        // Soft mineral clouds
        for (let i = 0; i < 8; i++) {
          const cx = ((i * 73 + 29) % s);
          const cy = ((i * 97 + 41) % s);
          const r = 48 + (i % 4) * 20;
          const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
          g.addColorStop(0, isDark ? 'rgba(148,163,184,0.14)' : 'rgba(148,163,184,0.2)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, s, s);
        }

        // Organic primary & secondary veins
        for (let v = 0; v < 9; v++) {
          ctx.beginPath();
          let x = 0;
          let y = ((v * 31 + 17) % s);
          ctx.moveTo(x, y);
          for (x = 0; x <= s; x += 8) {
            y += Math.sin(x * 0.045 + v * 1.7) * 5.5 + Math.cos(x * 0.11 - v) * 2.2;
            ctx.lineTo(x, y);
          }
          ctx.strokeStyle = isDark
            ? v % 3 === 0
              ? 'rgba(251, 191, 36, 0.42)'
              : 'rgba(226, 232, 240, 0.34)'
            : v % 3 === 0
              ? 'rgba(51, 65, 85, 0.48)'
              : 'rgba(100, 116, 139, 0.32)';
          ctx.lineWidth = v % 3 === 0 ? 2.2 : 1.1;
          ctx.stroke();
        }
      },
      256,
      true,
      1
    );
  }

  if (kind === 'terrazzo') {
    return makeCachedTexture(
      `color:terrazzo:${id}:${baseColor}`,
      (ctx, s) => {
        ctx.fillStyle = baseColor;
        ctx.fillRect(0, 0, s, s);
        const chips = ['#d97706', '#334155', '#be123c', '#0f766e', '#78716c', '#f59e0b'];
        for (let i = 0; i < 130; i++) {
          ctx.fillStyle = chips[i % chips.length];
          const x = (i * 61 + 13) % s;
          const y = (i * 107 + 23) % s;
          const rx = 3 + (i % 5);
          const ry = 2 + ((i * 3) % 4);
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate((i * 0.7) % Math.PI);
          ctx.beginPath();
          ctx.moveTo(-rx, -ry * 0.6);
          ctx.lineTo(rx * 0.8, -ry);
          ctx.lineTo(rx, ry * 0.7);
          ctx.lineTo(-rx * 0.5, ry);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      },
      256,
      true,
      2
    );
  }

  if (kind === 'concrete') {
    return makeCachedTexture(
      `color:concrete:${id}:${baseColor}`,
      (ctx, s) => {
        ctx.fillStyle = baseColor;
        ctx.fillRect(0, 0, s, s);
        for (let i = 0; i < 650; i++) {
          const x = (i * 73 + 11) % s;
          const y = (i * 131 + 19) % s;
          const r = 0.8 + (i % 3) * 0.6;
          ctx.fillStyle =
            i % 2 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.16)';
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      },
      256,
      true,
      2
    );
  }

  return null;
}

export function createLiquidChromeMaterial(presetId = 'chrome-clean'): THREE.MeshPhysicalMaterial {
  const s = getPresetById(presetId);
  const bumpMap = s.texture ? getBumpTexture(s.texture) : null;
  const map = getColorTexture(s.id, s.color, s.gradientTo, s.texture);

  const mat = new THREE.MeshPhysicalMaterial({
    color: map ? new THREE.Color('#ffffff') : new THREE.Color(s.color),
    map: map ?? undefined,
    bumpMap: bumpMap ?? undefined,
    bumpScale: s.bumpScale ?? 0,
    metalness: s.metalness,
    roughness: s.roughness,
    clearcoat: s.clearcoat ?? 0,
    clearcoatRoughness: s.clearcoatRoughness ?? 0.1,
    iridescence: s.iridescence ?? 0,
    iridescenceIOR: s.iridescenceIOR ?? 1.3,
    iridescenceThicknessRange: s.iridescenceThicknessRange ?? [100, 400],
    envMapIntensity: s.envMapIntensity ?? 1.4,
    emissive: s.emissive ? new THREE.Color(s.emissive) : new THREE.Color('#000000'),
    emissiveIntensity: s.emissiveIntensity ?? 0,
    transmission: s.transmission ?? 0,
    ior: s.ior ?? 1.5,
    thickness: s.thickness ?? 0,
    attenuationColor: s.attenuationColor
      ? new THREE.Color(s.attenuationColor)
      : s.transmission
      ? new THREE.Color('#dbeafe')
      : new THREE.Color('#ffffff'),
    attenuationDistance: s.transmission ? 1.35 : Infinity,
    sheen: s.sheen ?? 0,
    sheenColor: s.sheenColor ? new THREE.Color(s.sheenColor) : new THREE.Color('#ffffff'),
    sheenRoughness: s.sheenRoughness ?? 0.5,
    reflectivity: 1.0,
  });

  if (s.transmission && s.transmission > 0) {
    mat.transparent = true;
  }

  return mat;
}
