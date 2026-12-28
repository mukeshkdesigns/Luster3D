import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { OBJExporter } from 'three/examples/jsm/exporters/OBJExporter.js';
import { STLExporter } from 'three/examples/jsm/exporters/STLExporter.js';
import { ColorPreset, SceneEnvironment, createLiquidChromeEnvironment } from '../engine/studioEnv';
import { getPresetById } from '../engine/presets';
import { createLiquidChromeMaterial } from '../engine/materials';
import { buildChrome3DIcon } from '../engine/iconTo3D';

export type CameraPreset = 'hero' | 'heroLeft' | 'tilt' | 'iso' | 'front';
export type BgMode = 'white' | 'dark' | 'transparent';
import { computeMotionTransform, MotionMode } from '../engine/motionPresets';

export type { MotionMode };
export type TransformMode = 'move' | 'rotate' | 'scale';

export interface StudioConfig {
  sourceType: 'svg' | 'image';
  svgContent: string;
  imageUrl: string;
  colorPreset: ColorPreset;
  envMode: SceneEnvironment;
  depth: number;
  bevel: number;
  inflate?: number;
  envRotation: number;
  shine: number;
  invertMask: boolean;
  bgMode: BgMode;
  bgColor: string;
  autoRotate: boolean;
  motionMode: MotionMode;
  motionSpeed: number;
  motionPlaying: boolean;
  materialColor: string | null;
  roughness: number | null;
  metalness: number | null;
  envIntensity: number;
  lightColor: string;
  lightStrength: number;
  contactShadow: boolean;
  shadowOpacity: number;
  shadowSoftness: number;
  transformMode?: TransformMode;
  appIconBadge?: boolean;
  appIconTileColor?: string;
  appIconTileFinish?: 'glossy' | 'matte' | 'glass';
  appIconTileRadius?: number;
  appIconTileDepth?: number;
  appIconTileBevel?: number;
  appIconLogoGap?: number;
}

export type Export3DFormat = 'glb' | 'obj' | 'stl';

export interface ChromeViewportHandle {
  setCameraPreset: (preset: CameraPreset) => void;
  exportPng: (size: number, transparent?: boolean) => Promise<string>;
  recordVideo: (
    durationSec: number,
    size: number,
    fps: number,
    watermark: boolean,
    onProgress: (pct: number) => void
  ) => Promise<Blob>;
  export3D: (format: Export3DFormat) => Promise<Blob>;
  getCanvas: () => HTMLCanvasElement | null;
}

interface Props {
  config: StudioConfig;
}

const CAMERA_POSITIONS: Record<CameraPreset, [number, number, number]> = {
  hero: [2.5, 1.65, 6.4],
  heroLeft: [-2.5, 1.65, 6.4],
  tilt: [1.5, 0.85, 6.8],
  iso: [3.6, 2.8, 5.6],
  front: [0, 0, 7.2],
};

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.04,
    size / 2,
    size / 2,
    size * 0.48
  );
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
  grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.35)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildMaterialFromValues(
  preset: ColorPreset,
  color: string | null,
  roughness: number | null,
  metalness: number | null,
  envIntensity: number
): THREE.MeshPhysicalMaterial {
  const mat = createLiquidChromeMaterial(preset);
  if (color) mat.color.set(color);
  if (roughness !== null) mat.roughness = roughness;
  if (metalness !== null) mat.metalness = metalness;
  mat.envMapIntensity = (mat.envMapIntensity ?? 1.2) * envIntensity;
  return mat;
}

function buildConfiguredMaterial(cfg: StudioConfig): THREE.MeshPhysicalMaterial {
  return buildMaterialFromValues(
    cfg.colorPreset,
    cfg.materialColor,
    cfg.roughness,
    cfg.metalness,
    cfg.envIntensity
  );
}

function buildTileMaterial(cfg: StudioConfig): THREE.MeshPhysicalMaterial {
  const color = new THREE.Color(cfg.appIconTileColor || '#ef4444');
  const finish = cfg.appIconTileFinish ?? 'glossy';
  if (finish === 'matte') {
    return new THREE.MeshPhysicalMaterial({
      color,
      metalness: 0.0,
      roughness: 0.78,
      clearcoat: 0.08,
      envMapIntensity: 0.95,
    });
  }
  if (finish === 'glass') {
    return new THREE.MeshPhysicalMaterial({
      color,
      metalness: 0.05,
      roughness: 0.06,
      transmission: 0.75,
      ior: 1.48,
      thickness: 1.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.65,
    });
  }
  return new THREE.MeshPhysicalMaterial({
    color,
    metalness: 0.05,
    roughness: 0.2,
    clearcoat: 0.9,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.3,
  });
}

function disposeObject(obj: THREE.Object3D) {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.geometry?.dispose();
      if (Array.isArray(child.material)) {
        child.material.forEach((m) => m.dispose());
      } else {
        child.material?.dispose();
      }
    }
  });
}

export const ChromeViewport = forwardRef<ChromeViewportHandle, Props>(({ config }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const composerRef = useRef<EffectComposer | null>(null);
  const bloomPassRef = useRef<UnrealBloomPass | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const shadowMeshRef = useRef<THREE.Mesh | null>(null);
  const iconGroupRef = useRef<THREE.Group | null>(null);
  const envTexRef = useRef<THREE.Texture | null>(null);
  const introRef = useRef<{ active: boolean; elapsed: number; duration: number; kind: 'icon' | 'preset' }>({
    active: true,
    elapsed: 0,
    duration: 0.58,
    kind: 'icon',
  });
  const lastSourceKeyRef = useRef<string>('');
  const recordingRef = useRef<boolean>(false);
  const configRef = useRef(config);
  configRef.current = config;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Balanced studio fill so HDRI environment & dark metals retain rich contrast
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.08);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#ffffff', 0.75);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);
    keyLightRef.current = keyLight;

    const rimLight = new THREE.DirectionalLight('#bae6fd', 0.45);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(4.2, 4.2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -1.42, 0);
    shadowMesh.visible = false;
    scene.add(shadowMesh);
    shadowMeshRef.current = shadowMesh;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(...CAMERA_POSITIONS.hero);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    rendererRef.current = renderer;

    container.appendChild(renderer.domElement);

    const renderTarget = new THREE.WebGLRenderTarget(width, height, {
      type: THREE.HalfFloatType,
      samples: 4,
    });
    const composer = new EffectComposer(renderer, renderTarget);
    composer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    composer.setSize(width, height);

    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.34, // strength
      0.55, // radius
      0.72  // threshold (balanced so Magenta/Orange bloom equally with Cyan/Lime)
    );
    composer.addPass(bloomPass);
    bloomPassRef.current = bloomPass;

    const outputPass = new OutputPass();
    composer.addPass(outputPass);
    composerRef.current = composer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.screenSpacePanning = true;
    controls.minDistance = 2.5;
    controls.maxDistance = 12;
    controlsRef.current = controls;

    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current || !composerRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
      composerRef.current.setSize(w, h);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let animId = 0;
    let lastTime = performance.now();
    let motionTime = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const cfg = configRef.current;
      controls.autoRotate = cfg.autoRotate;
      controls.autoRotateSpeed = 1.6 * cfg.motionSpeed;
      controls.update();

      const group = iconGroupRef.current;
      if (group) {
        let baseX = 0;
        let baseY = 0;
        let baseRotX = 0;
        let baseRotY = 0;
        let baseRotZ = 0;
        let baseScale = 1;
        let scaleX = 1;
        let scaleY = 1;
        let scaleZ = 1;
        let motionOpacity = 1;

        if (cfg.motionPlaying || recordingRef.current) {
          motionTime += dt * cfg.motionSpeed;
          const tr = computeMotionTransform(cfg.motionMode, motionTime);
          baseX = tr.x;
          baseY = tr.y;
          baseRotX = tr.rotX;
          baseRotY = tr.rotY;
          baseRotZ = tr.rotZ;
          scaleX = tr.scaleX;
          scaleY = tr.scaleY;
          scaleZ = tr.scaleZ;
          motionOpacity = tr.opacity;
        }

        // Welcome / Apply entrance animation
        const intro = introRef.current;
        if (intro.active) {
          intro.elapsed += dt;
          const p = Math.min(1, intro.elapsed / intro.duration);
          const easeOut = 1 - Math.pow(1 - p, 3);
          if (intro.kind === 'icon') {
            baseScale *= 0.62 + 0.38 * easeOut;
            baseRotY += (1 - easeOut) * -0.85;
            baseY += (1 - easeOut) * -0.22;
          } else {
            baseScale *= 0.9 + 0.1 * easeOut;
            baseRotY += (1 - easeOut) * 0.28;
          }
          if (p >= 1) intro.active = false;
        }

        group.position.set(baseX, baseY, 0);
        group.rotation.set(baseRotX, baseRotY, baseRotZ);
        group.scale.set(baseScale * scaleX, baseScale * scaleY, baseScale * scaleZ);
        group.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            for (const m of mats) {
              if (m.userData.__baseTransparent === undefined) {
                m.userData.__baseTransparent = m.transparent;
                m.userData.__baseOpacity = m.opacity;
              }
              if (motionOpacity < 0.999) {
                m.transparent = true;
                m.opacity = m.userData.__baseOpacity * motionOpacity;
              } else {
                m.transparent = m.userData.__baseTransparent;
                m.opacity = m.userData.__baseOpacity;
              }
            }
          }
        });
      }

      if (cfg.bgMode === 'transparent') {
        renderer.render(scene, camera);
      } else {
        composer.render();
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      controls.dispose();
      composer.dispose();
      renderTarget.dispose();
      if (envTexRef.current) envTexRef.current.dispose();
      if (iconGroupRef.current) disposeObject(iconGroupRef.current);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Sync canvas left-drag mode (Move / Rotate / Scale)
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const mode = config.transformMode ?? 'rotate';
    controls.mouseButtons.LEFT =
      mode === 'move'
        ? THREE.MOUSE.PAN
        : mode === 'scale'
          ? THREE.MOUSE.DOLLY
          : THREE.MOUSE.ROTATE;
  }, [config.transformMode]);

  // Update Liquid Chrome Environment & Background
  useEffect(() => {
    const scene = sceneRef.current;
    const renderer = rendererRef.current;
    if (!scene || !renderer) return;

    if (envTexRef.current) {
      envTexRef.current.dispose();
    }
    const envStyle =
      config.envMode === 'auto'
        ? getPresetById(config.colorPreset).env
        : config.envMode;
    const envTex = createLiquidChromeEnvironment(renderer, envStyle, config.envRotation);
    scene.environment = envTex;
    envTexRef.current = envTex;

    scene.background =
      config.bgMode === 'transparent'
        ? null
        : new THREE.Color(config.bgColor || (config.bgMode === 'dark' ? '#212121' : '#ffffff'));

    if (bloomPassRef.current) {
      bloomPassRef.current.strength = config.shine;
    }
    if (keyLightRef.current) {
      keyLightRef.current.color.set(config.lightColor || '#ffffff');
      keyLightRef.current.intensity = config.lightStrength;
    }
    if (shadowMeshRef.current) {
      shadowMeshRef.current.visible = config.contactShadow;
      const mat = shadowMeshRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = config.shadowOpacity;
      const s = 0.72 + config.shadowSoftness * 0.75;
      shadowMeshRef.current.scale.set(s, s, 1);
    }
  }, [
    config.colorPreset,
    config.envMode,
    config.envRotation,
    config.shine,
    config.bgMode,
    config.bgColor,
    config.lightColor,
    config.lightStrength,
    config.contactShadow,
    config.shadowOpacity,
    config.shadowSoftness,
  ]);

  // Rebuild 3D Chrome Icon Mesh (geometry only changes on source/depth/bevel/invert)
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    let cancelled = false;

    const rebuild = async () => {
      const material = buildConfiguredMaterial(configRef.current);
      const source =
        config.sourceType === 'svg'
          ? { type: 'svg' as const, svg: config.svgContent }
          : { type: 'image' as const, url: config.imageUrl };

      let group: THREE.Group;
      if (config.appIconBadge) {
        const rx = Math.max(0, Math.min(10, config.appIconTileRadius ?? 5.5));
        const squircleSvg = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="20" height="20" rx="${rx}" fill="#111"/></svg>`;
        const tileMat = buildTileMaterial(configRef.current);

        const baseGroup = await buildChrome3DIcon(
          { type: 'svg', svg: squircleSvg },
          {
            depth: config.appIconTileDepth ?? config.depth,
            bevel: config.appIconTileBevel ?? config.bevel,
            invertMask: false,
            material: tileMat,
          }
        );
        baseGroup.traverse((c) => {
          if (c instanceof THREE.Mesh) c.userData.isAppIconTile = true;
        });

        const logoGroup = await buildChrome3DIcon(source, {
          depth: Math.max(0.08, config.depth * 0.55),
          bevel: Math.min(0.05, config.bevel * 0.6),
          inflate: (config.inflate ?? 0) * 0.65,
          invertMask: config.invertMask,
          material,
        });

        const baseBox = new THREE.Box3().setFromObject(baseGroup);
        const baseSize = new THREE.Vector3();
        baseBox.getSize(baseSize);

        const logoBox = new THREE.Box3().setFromObject(logoGroup);
        const logoSize = new THREE.Vector3();
        logoBox.getSize(logoSize);

        const maxLogoDim = Math.max(logoSize.x, logoSize.y, 0.001);
        const targetDim = Math.min(baseSize.x, baseSize.y) * 0.62;
        const s = targetDim / maxLogoDim;
        logoGroup.scale.setScalar(s);

        const scaledBox = new THREE.Box3().setFromObject(logoGroup);
        const scaledCenter = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);
        const baseCenter = new THREE.Vector3();
        baseBox.getCenter(baseCenter);

        const gap = config.appIconLogoGap ?? 0;
        logoGroup.position.x += baseCenter.x - scaledCenter.x;
        logoGroup.position.y += baseCenter.y - scaledCenter.y;
        logoGroup.position.z += baseBox.max.z - scaledBox.min.z - 0.015 + gap;

        group = new THREE.Group();
        group.add(baseGroup);
        group.add(logoGroup);
      } else {
        group = await buildChrome3DIcon(source, {
          depth: config.depth,
          bevel: config.bevel,
          inflate: config.inflate ?? 0,
          invertMask: config.invertMask,
          material,
        });
      }

      if (cancelled) {
        disposeObject(group);
        return;
      }

      if (iconGroupRef.current) {
        scene.remove(iconGroupRef.current);
        disposeObject(iconGroupRef.current);
      }

      scene.add(group);
      iconGroupRef.current = group;

      const sourceKey = `${config.sourceType}:${config.svgContent}:${config.imageUrl}`;
      if (lastSourceKeyRef.current !== sourceKey) {
        lastSourceKeyRef.current = sourceKey;
        introRef.current = { active: true, elapsed: 0, duration: 0.58, kind: 'icon' };
      }
    };

    rebuild().catch((err) => {
      console.error('Chrome 3D build failed:', err);
    });

    return () => {
      cancelled = true;
    };
  }, [
    config.sourceType,
    config.svgContent,
    config.imageUrl,
    config.depth,
    config.bevel,
    config.inflate,
    config.appIconBadge,
    config.appIconTileRadius,
    config.appIconTileDepth,
    config.appIconTileBevel,
    config.appIconLogoGap,
    config.invertMask,
  ]);

  // Swap icon & tile materials independently when presets or surface overrides change
  useEffect(() => {
    const group = iconGroupRef.current;
    if (!group) return;

    const iconMat = buildConfiguredMaterial(config);
    const tileMat = config.appIconBadge ? buildTileMaterial(config) : null;
    const oldMaterials = new Set<THREE.Material>();

    group.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => oldMaterials.add(m));
        } else if (child.material) {
          oldMaterials.add(child.material);
        }
        child.material =
          child.userData?.isAppIconTile && tileMat ? tileMat : iconMat;
      }
    });

    oldMaterials.forEach((m) => m.dispose());
  }, [
    config.colorPreset,
    config.materialColor,
    config.roughness,
    config.metalness,
    config.appIconTileColor,
    config.appIconTileFinish,
    config.appIconBadge,
    config.envIntensity,
  ]);

  useImperativeHandle(ref, () => ({
    setCameraPreset(preset: CameraPreset) {
      const cam = cameraRef.current;
      const controls = controlsRef.current;
      if (!cam || !controls) return;
      cam.position.set(...CAMERA_POSITIONS[preset]);
      controls.target.set(0, 0, 0);
      controls.update();
    },
    async exportPng(size: number, transparent = false): Promise<string> {
      const renderer = rendererRef.current;
      const composer = composerRef.current;
      const scene = sceneRef.current;
      const camera = cameraRef.current;
      const container = containerRef.current;
      if (!renderer || !scene || !camera || !container) {
        throw new Error('Renderer not ready');
      }

      const prevW = container.clientWidth;
      const prevH = container.clientHeight;
      const prevPixelRatio = renderer.getPixelRatio();
      const prevAspect = camera.aspect;
      const prevBg = scene.background;
      const useTransparent = transparent || configRef.current.bgMode === 'transparent';

      if (useTransparent) {
        scene.background = null;
      }

      renderer.setPixelRatio(1);
      renderer.setSize(size, size, false);
      composer?.setPixelRatio(1);
      composer?.setSize(size, size);
      camera.aspect = 1;
      camera.updateProjectionMatrix();
      if (useTransparent || !composer) {
        renderer.render(scene, camera);
      } else {
        composer.render();
      }

      const dataUrl = renderer.domElement.toDataURL('image/png');

      scene.background = prevBg;
      renderer.setPixelRatio(prevPixelRatio);
      renderer.setSize(prevW, prevH, false);
      composer?.setPixelRatio(prevPixelRatio);
      composer?.setSize(prevW, prevH);
      camera.aspect = prevAspect;
      camera.updateProjectionMatrix();
      if (configRef.current.bgMode === 'transparent' || !composer) {
        renderer.render(scene, camera);
      } else {
        composer.render();
      }

      return dataUrl;
    },
    async recordVideo(
      durationSec: number,
      size: number,
      fps: number,
      watermark: boolean,
      onProgress: (pct: number) => void
    ): Promise<Blob> {
      const renderer = rendererRef.current;
      const composer = composerRef.current;
      const camera = cameraRef.current;
      const container = containerRef.current;
      if (!renderer || !camera || !container) {
        throw new Error('Renderer not ready');
      }

      const prevW = container.clientWidth;
      const prevH = container.clientHeight;
      const prevPixelRatio = renderer.getPixelRatio();
      const prevAspect = camera.aspect;

      renderer.setPixelRatio(1);
      renderer.setSize(size, size, false);
      composer?.setPixelRatio(1);
      composer?.setSize(size, size);
      camera.aspect = 1;
      camera.updateProjectionMatrix();

      // Composite canvas so we can stamp the Luster3D corner watermark cleanly
      const recCanvas = document.createElement('canvas');
      recCanvas.width = size;
      recCanvas.height = size;
      const recCtx = recCanvas.getContext('2d')!;

      // Preload Luster3D logo for corner watermark (light text for dark bg, dark text for light bg)
      let wmLogo: HTMLImageElement | null = null;
      if (watermark) {
        const bgHex = (configRef.current.bgColor || '#212121').toLowerCase();
        const isLightBg =
          configRef.current.bgMode !== 'transparent' &&
          (bgHex === '#ffffff' || bgHex === '#f4f4f5');
        wmLogo = await new Promise<HTMLImageElement | null>((resolve) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = isLightBg
            ? `${import.meta.env.BASE_URL}luster3d-logo-dark.webp`
            : `${import.meta.env.BASE_URL}luster3d-logo.webp`;
        });
      }

      const drawWatermark = () => {
        if (!watermark) return;
        const pad = Math.round(size * 0.035);
        const logoH = Math.max(18, Math.round(size * 0.028));
        const aspect = wmLogo && wmLogo.naturalHeight > 0 ? wmLogo.naturalWidth / wmLogo.naturalHeight : 3.2;
        const logoW = Math.round(logoH * aspect);
        const x = size - pad - logoW;
        const y = size - pad - logoH;

        recCtx.save();
        recCtx.globalAlpha = 0.88;
        if (wmLogo) {
          recCtx.drawImage(wmLogo, x, y, logoW, logoH);
        } else {
          const fontSize = Math.max(13, logoH);
          recCtx.font = `600 ${fontSize}px Geist, sans-serif`;
          recCtx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          recCtx.textAlign = 'right';
          recCtx.textBaseline = 'bottom';
          recCtx.fillText('Luster3D', size - pad, size - pad);
        }
        recCtx.restore();
      };

      const stream = recCanvas.captureStream(fps);
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      const recorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 6_000_000,
      });

      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      const done = new Promise<Blob>((resolve) => {
        recorder.onstop = () => {
          resolve(new Blob(chunks, { type: 'video/webm' }));
        };
      });

      recordingRef.current = true;
      recorder.start(100);
      const start = performance.now();
      const totalMs = durationSec * 1000;

      await new Promise<void>((resolve) => {
        const tick = () => {
          recCtx.clearRect(0, 0, size, size);
          recCtx.drawImage(renderer.domElement, 0, 0, size, size);
          drawWatermark();

          const elapsed = performance.now() - start;
          const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
          onProgress(pct);
          if (elapsed >= totalMs) {
            resolve();
          } else {
            requestAnimationFrame(tick);
          }
        };
        requestAnimationFrame(tick);
      });

      recorder.stop();
      const blob = await done;
      recordingRef.current = false;

      renderer.setPixelRatio(prevPixelRatio);
      renderer.setSize(prevW, prevH, false);
      composer?.setPixelRatio(prevPixelRatio);
      composer?.setSize(prevW, prevH);
      camera.aspect = prevAspect;
      camera.updateProjectionMatrix();

      return blob;
    },
    async export3D(format: Export3DFormat): Promise<Blob> {
      const group = iconGroupRef.current;
      if (!group) throw new Error('3D icon not ready');

      if (format === 'obj') {
        const exporter = new OBJExporter();
        const text = exporter.parse(group);
        return new Blob([text], { type: 'text/plain' });
      }

      if (format === 'stl') {
        const exporter = new STLExporter();
        const res = exporter.parse(group, { binary: true });
        const part: BlobPart =
          res instanceof DataView
            ? new Uint8Array(res.buffer as ArrayBuffer, res.byteOffset, res.byteLength)
            : res;
        return new Blob([part], {
          type: 'application/octet-stream',
        });
      }

      const exporter = new GLTFExporter();
      return await new Promise<Blob>((resolve, reject) => {
        exporter.parse(
          group,
          (result) => {
            if (result instanceof ArrayBuffer) {
              resolve(new Blob([result], { type: 'model/gltf-binary' }));
            } else {
              resolve(
                new Blob([JSON.stringify(result)], { type: 'model/gltf+json' })
              );
            }
          },
          (err) => reject(err),
          { binary: true }
        );
      });
    },
    getCanvas() {
      return rendererRef.current?.domElement ?? null;
    },
  }));

  return (
    <div
      ref={containerRef}
      className={`viewport-canvas ${config.bgMode === 'transparent' ? 'checkerboard' : ''}`}
    />
  );
});

ChromeViewport.displayName = 'ChromeViewport';
