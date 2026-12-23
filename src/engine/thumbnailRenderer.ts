import * as THREE from 'three';
import { buildChrome3DIcon } from './iconTo3D';
import { createLiquidChromeMaterial } from './materials';
import { createLiquidChromeEnvironment } from './studioEnv';
import { EnvStyle, PresetDefinition } from './presets';

let offscreenRenderer: THREE.WebGLRenderer | null = null;
const envCache = new Map<EnvStyle, THREE.Texture>();

function getOffscreenRenderer(): THREE.WebGLRenderer {
  if (!offscreenRenderer) {
    offscreenRenderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    offscreenRenderer.setPixelRatio(1);
    offscreenRenderer.setSize(144, 144, false);
    offscreenRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    offscreenRenderer.toneMappingExposure = 1.12;
  }
  return offscreenRenderer;
}

function getEnvTexture(renderer: THREE.WebGLRenderer, env: EnvStyle): THREE.Texture {
  const existing = envCache.get(env);
  if (existing) return existing;
  const tex = createLiquidChromeEnvironment(renderer, env, 0);
  envCache.set(env, tex);
  return tex;
}

function disposeGroup(group: THREE.Group) {
  group.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.geometry?.dispose();
    }
  });
}

export async function renderPresetThumbnails(
  source: { type: 'svg'; svg: string } | { type: 'image'; url: string },
  invertMask: boolean,
  presets: PresetDefinition[],
  isCancelled: () => boolean,
  onBatch: (updates: Record<string, string>) => void
): Promise<void> {
  const renderer = getOffscreenRenderer();
  const scene = new THREE.Scene();

  const ambient = new THREE.AmbientLight('#ffffff', 0.1);
  scene.add(ambient);
  const key = new THREE.DirectionalLight('#ffffff', 0.8);
  key.position.set(4, 6, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight('#bae6fd', 0.45);
  rim.position.set(-5, 3, -4);
  scene.add(rim);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(2.2, 1.4, 5.8);
  camera.lookAt(0, 0, 0);

  const placeholderMat = new THREE.MeshBasicMaterial();
  const group = await buildChrome3DIcon(source, {
    depth: 0.36,
    bevel: 0.12,
    invertMask,
    material: placeholderMat,
  });
  placeholderMat.dispose();

  if (isCancelled()) {
    disposeGroup(group);
    return;
  }

  scene.add(group);

  const BATCH_SIZE = 6;
  for (let i = 0; i < presets.length; i += BATCH_SIZE) {
    if (isCancelled()) break;

    const batch = presets.slice(i, i + BATCH_SIZE);
    const updates: Record<string, string> = {};

    for (const preset of batch) {
      if (isCancelled()) break;
      const mat = createLiquidChromeMaterial(preset.id);
      scene.environment = getEnvTexture(renderer, preset.env);

      group.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.material = mat;
        }
      });

      renderer.render(scene, camera);
      updates[preset.id] = renderer.domElement.toDataURL('image/png');
      mat.dispose();
    }

    if (!isCancelled() && Object.keys(updates).length > 0) {
      onBatch(updates);
    }

    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  }

  scene.remove(group);
  disposeGroup(group);
}

const iconGridCache: Record<string, string> = {};

export async function renderCopperGridThumbnails(
  icons: { id: string; svg: string }[],
  isCancelled: () => boolean,
  onBatch: (updates: Record<string, string>) => void
): Promise<void> {
  if (Object.keys(iconGridCache).length === icons.length) {
    onBatch({ ...iconGridCache });
    return;
  }

  const renderer = getOffscreenRenderer();
  const scene = new THREE.Scene();

  const ambient = new THREE.AmbientLight('#ffffff', 0.08);
  scene.add(ambient);
  const key = new THREE.DirectionalLight('#ffffff', 0.75);
  key.position.set(4, 6, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight('#bae6fd', 0.45);
  rim.position.set(-5, 3, -4);
  scene.add(rim);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(2.5, 1.65, 6.4);
  camera.lookAt(0, 0, 0);

  const mat = createLiquidChromeMaterial('copper');
  scene.environment = createLiquidChromeEnvironment(
    renderer,
    'warm-amber',
    (45 * Math.PI) / 180
  );

  for (let i = 0; i < icons.length; i += 3) {
    if (isCancelled()) break;
    const batch = icons.slice(i, i + 3);
    const updates: Record<string, string> = {};

    for (const item of batch) {
      if (isCancelled()) break;
      if (iconGridCache[item.id]) {
        updates[item.id] = iconGridCache[item.id];
        continue;
      }
      const group = await buildChrome3DIcon(
        { type: 'svg', svg: item.svg },
        { depth: 0.16, bevel: 0.1, invertMask: false, material: mat }
      );
      scene.add(group);
      renderer.render(scene, camera);
      const url = renderer.domElement.toDataURL('image/png');
      iconGridCache[item.id] = url;
      updates[item.id] = url;
      scene.remove(group);
      disposeGroup(group);
    }

    if (!isCancelled() && Object.keys(updates).length > 0) {
      onBatch(updates);
    }
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  }

  mat.dispose();
  scene.environment.dispose();
}

// --- Live 3D Orbit Grid Renderer (Single shared WebGL context + IntersectionObserver) ---
let gridOrbitRenderer: THREE.WebGLRenderer | null = null;
let gridOrbitScene: THREE.Scene | null = null;
let gridOrbitCamera: THREE.PerspectiveCamera | null = null;
let gridOrbitMat: THREE.MeshPhysicalMaterial | null = null;
const gridMeshCache = new Map<string, THREE.Group>();
const gridBuilding = new Set<string>();

interface OrbitEntry {
  canvas: HTMLCanvasElement;
  svg: string;
  index: number;
  visible: boolean;
}

const orbitEntries = new Map<string, OrbitEntry>();
let orbitObserver: IntersectionObserver | null = null;
let orbitRafId = 0;

function ensureOrbitSetup() {
  if (!gridOrbitRenderer) {
    gridOrbitRenderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: false,
    });
    gridOrbitRenderer.setPixelRatio(1);
    gridOrbitRenderer.setSize(400, 400, false);
    gridOrbitRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    gridOrbitRenderer.toneMappingExposure = 1.12;
  }
  if (!gridOrbitScene) {
    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight('#ffffff', 0.08));
    const key = new THREE.DirectionalLight('#ffffff', 0.75);
    key.position.set(4, 6, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#bae6fd', 0.45);
    rim.position.set(-5, 3, -4);
    scene.add(rim);
    scene.environment = createLiquidChromeEnvironment(
      gridOrbitRenderer,
      'warm-amber',
      (45 * Math.PI) / 180
    );
    gridOrbitScene = scene;
  }
  if (!gridOrbitCamera) {
    const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    cam.position.set(2.15, 1.45, 6.0);
    cam.lookAt(0, 0, 0);
    gridOrbitCamera = cam;
  }
  if (!gridOrbitMat) {
    gridOrbitMat = createLiquidChromeMaterial('copper');
  }
  if (!orbitObserver && typeof IntersectionObserver !== 'undefined') {
    orbitObserver = new IntersectionObserver(
      (items) => {
        for (const item of items) {
          const id = (item.target as HTMLElement).dataset.orbitId;
          if (!id) continue;
          const entry = orbitEntries.get(id);
          if (entry && entry.canvas === item.target) {
            entry.visible = item.isIntersecting;
          }
        }
      },
      { threshold: 0.02 }
    );
  }
}

function renderOrbitFrameForEntry(id: string, entry: OrbitEntry, t: number) {
  if (!gridOrbitRenderer || !gridOrbitScene || !gridOrbitCamera) return;
  const group = gridMeshCache.get(id);
  if (!group) return;

  const phase = t + entry.index * 0.18;
  group.position.y = Math.sin(phase * 1.4) * 0.11;
  group.rotation.x = Math.cos(phase * 0.7) * 0.14;
  group.rotation.y = Math.sin(phase * 0.85) * 0.45;

  gridOrbitScene.add(group);
  gridOrbitRenderer.render(gridOrbitScene, gridOrbitCamera);
  gridOrbitScene.remove(group);

  const ctx = entry.canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, entry.canvas.width, entry.canvas.height);
    ctx.drawImage(gridOrbitRenderer.domElement, 0, 0, entry.canvas.width, entry.canvas.height);
  }
}

function startOrbitLoop() {
  if (orbitRafId) return;
  const tick = () => {
    if (orbitEntries.size === 0) {
      orbitRafId = 0;
      return;
    }
    const t = performance.now() * 0.001;
    for (const [id, entry] of orbitEntries) {
      if (entry.visible) {
        renderOrbitFrameForEntry(id, entry, t);
      }
    }
    orbitRafId = requestAnimationFrame(tick);
  };
  orbitRafId = requestAnimationFrame(tick);
}

export function registerCopperOrbitCanvas(
  id: string,
  canvas: HTMLCanvasElement,
  svg: string,
  index: number
) {
  ensureOrbitSetup();
  canvas.dataset.orbitId = id;
  const entry: OrbitEntry = { canvas, svg, index, visible: true };
  orbitEntries.set(id, entry);
  orbitObserver?.observe(canvas);

  if (gridMeshCache.has(id)) {
    renderOrbitFrameForEntry(id, entry, performance.now() * 0.001);
  } else if (!gridBuilding.has(id) && gridOrbitMat) {
    gridBuilding.add(id);
    buildChrome3DIcon(
      { type: 'svg', svg },
      { depth: 0.16, bevel: 0.1, invertMask: false, material: gridOrbitMat }
    )
      .then((group) => {
        gridMeshCache.set(id, group);
        const current = orbitEntries.get(id);
        if (current && current.visible) {
          renderOrbitFrameForEntry(id, current, performance.now() * 0.001);
        }
      })
      .finally(() => {
        gridBuilding.delete(id);
      });
  }

  startOrbitLoop();
}

export function unregisterCopperOrbitCanvas(id: string, canvas: HTMLCanvasElement) {
  orbitObserver?.unobserve(canvas);
  const current = orbitEntries.get(id);
  if (current && current.canvas === canvas) {
    orbitEntries.delete(id);
  }
  if (orbitEntries.size === 0 && orbitRafId) {
    cancelAnimationFrame(orbitRafId);
    orbitRafId = 0;
  }
}

const effectSnapshotCache = new Map<string, string>();

/**
 * Renders a crisp, static 3D PNG snapshot of an icon with a specific material preset
 * and environment so Effect SEO landing pages display fast static <img> elements.
 */
export async function renderEffectSnapshot(
  svg: string,
  presetId: string,
  envMode: EnvStyle,
  shine: number
): Promise<string> {
  const key = `${presetId}:${envMode}:${shine}`;
  const cached = effectSnapshotCache.get(key);
  if (cached) return cached;

  const renderer = getOffscreenRenderer();
  const prevSize = new THREE.Vector2();
  renderer.getSize(prevSize);
  renderer.setSize(480, 360, false);

  const scene = new THREE.Scene();
  scene.add(new THREE.AmbientLight('#ffffff', 0.14));
  const keyLight = new THREE.DirectionalLight('#ffffff', 0.85);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);
  const rim = new THREE.DirectionalLight('#bae6fd', 0.5);
  rim.position.set(-5, 3, -4);
  scene.add(rim);

  const camera = new THREE.PerspectiveCamera(32, 480 / 360, 0.1, 100);
  camera.position.set(2.35, 1.5, 5.9);
  camera.lookAt(0, 0, 0);

  const envTex = getEnvTexture(renderer, envMode);
  scene.environment = envTex;

  const mat = createLiquidChromeMaterial(presetId as any);
  if (shine > 0.45 && mat.emissiveIntensity > 0) {
    mat.emissiveIntensity = mat.emissiveIntensity * (1 + shine * 0.4);
  }

  const group = await buildChrome3DIcon(
    { type: 'svg', svg },
    { depth: 0.2, bevel: 0.1, invertMask: false, material: mat }
  );
  scene.add(group);
  renderer.render(scene, camera);

  const dataUrl = renderer.domElement.toDataURL('image/png');
  effectSnapshotCache.set(key, dataUrl);

  scene.remove(group);
  disposeGroup(group);
  mat.dispose();
  renderer.setSize(prevSize.x || 144, prevSize.y || 144, false);

  return dataUrl;
}
