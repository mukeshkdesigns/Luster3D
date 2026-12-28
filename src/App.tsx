import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  Upload,
  Download,
  Copy,
  Check,
  RotateCcw,
  Code2,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
  ChevronRight,
  Sun,
  Moon,
  Layers,
  X,
  Lock,
  Crown,
  Shapes,
  Cloud,
  Play,
  Compass,
  LayoutGrid,
  Shield,
  MousePointerClick,
  Pause,
  Rotate3d,
} from 'lucide-react';
import { CraftworkColorPicker } from './components/CraftworkColorPicker';
import type {
  ChromeViewportHandle,
  CameraPreset,
  StudioConfig,
  TransformMode,
  Export3DFormat,
} from './components/ChromeViewport';
import {
  MOTION_CATEGORIES,
  MOTION_PRESETS,
  MotionCategory,
} from './engine/motionPresets';
import { CustomSelect } from './components/CustomSelect';

const LazyChromeViewport = lazy(() =>
  import('./components/ChromeViewport').then((m) => ({ default: m.ChromeViewport }))
);
import { SAMPLE_ICONS, SampleIcon, getIconBySlug } from './engine/sampleIcons';
import { EffectSeoPage, EFFECT_SEO_PAGES, getEffectBySlug } from './engine/effectsSeo';
import { EffectLandingPage } from './components/EffectLandingPage';
import { HomePage } from './components/HomePage';
import { HomeV2Sections } from './components/HomeV2Sections';
import { UseCasePageData, getUseCaseBySlug } from './engine/useCasePages';
import { UseCaseSections } from './components/UseCaseSections';
import { TypePairFooter } from './components/TypePairFooter';
import {
  updateHomeSeo,
  updateIconSeo,
  updateDirectorySeo,
  updateEffectSeo,
  updateUseCaseSeo,
  updateNotFoundSeo,
} from './engine/seo';
import {
  MATERIAL_PRESETS,
  PRESET_CATEGORIES,
  PresetCategory,
  getPresetById,
} from './engine/presets';
import { SCENE_ENVIRONMENTS } from './engine/studioEnv';
import { renderPresetThumbnails } from './engine/thumbnailRenderer';
import { CopperOrbitIcon } from './components/CopperOrbitIcon';

interface TactileSliderProps {
  label: string;
  valueDisplay: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (val: number) => void;
}

function TactileSlider({
  label,
  valueDisplay,
  value,
  min,
  max,
  step,
  onChange,
}: TactileSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const raw = min + ratio * (max - min);
    const snapped = Math.round(raw / step) * step;
    const clamped = Math.max(min, Math.min(max, Number(snapped.toFixed(6))));
    onChange(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    let next = value;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = value + step;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = value - step;
    else if (e.key === 'Home') next = min;
    else if (e.key === 'End') next = max;
    else return;
    e.preventDefault();
    onChange(Math.max(min, Math.min(max, Number(next.toFixed(6)))));
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      className={`scrub-slider ${dragging ? 'is-active' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
    >
      <div className="scrub-fill" style={{ width: `${pct}%` }} />
      <div className="scrub-ticks" aria-hidden="true">
        {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((t) => (
          <span key={t} className="scrub-tick" style={{ left: `${t}%` }} />
        ))}
      </div>
      <div
        className="scrub-handle"
        style={{ left: `clamp(6px, ${pct}%, calc(100% - 6px))` }}
      />
      <span className="scrub-label">{label}</span>
      <span className="scrub-value tabular">{valueDisplay}</span>
    </div>
  );
}

const STUDIO_SHAPES: { id: string; name: string; svg: string }[] = [
  {
    id: 'shape-circle',
    name: 'Sphere Disc',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="9.5" fill="#111"/></svg>`,
  },
  {
    id: 'shape-squircle',
    name: 'Squircle',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="#111"/></svg>`,
  },
  {
    id: 'shape-hex',
    name: 'Hexagon',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z" fill="#111"/></svg>`,
  },
  {
    id: 'shape-tri',
    name: 'Triangle',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 3l9.5 17H2.5L12 3z" fill="#111"/></svg>`,
  },
  {
    id: 'shape-diamond',
    name: 'Diamond',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2l9.5 10L12 22 2.5 12 12 2z" fill="#111"/></svg>`,
  },
  {
    id: 'shape-ring',
    name: 'Torus Ring',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" fill="#111"/></svg>`,
  },
  {
    id: 'shape-burst',
    name: 'Starburst',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 1.5l2.4 5.8 6.1-.8-3.8 4.9 4.5 4.3-6.1.6L12 22.5l-3.1-6.2-6.1-.6 4.5-4.3-3.8-4.9 6.1.8L12 1.5z" fill="#111"/></svg>`,
  },
  {
    id: 'shape-plus',
    name: 'Cross',
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z" fill="#111"/></svg>`,
  },
];

const DEFAULT_CONFIG: StudioConfig = {
  sourceType: 'svg',
  svgContent: SAMPLE_ICONS[0].svg,
  imageUrl: '',
  colorPreset: 'copper',
  envMode: 'auto',
  depth: 0.16,
  bevel: 0.1,
  inflate: 0,
  envRotation: (45 * Math.PI) / 180,
  shine: 0.34,
  invertMask: false,
  bgMode: 'dark',
  bgColor: '#212121',
  autoRotate: false,
  motionMode: 'spin',
  motionSpeed: 1.0,
  motionPlaying: false,
  materialColor: null,
  roughness: null,
  metalness: null,
  envIntensity: 1.0,
  lightColor: '#FFFFFF',
  lightStrength: 0.75,
  contactShadow: false,
  shadowOpacity: 0.45,
  shadowSoftness: 0.5,
  appIconBadge: false,
  appIconTileColor: '#ef4444',
  appIconTileFinish: 'glossy',
  appIconTileRadius: 5.5,
  appIconTileDepth: 0.22,
  appIconTileBevel: 0.14,
  appIconLogoGap: 0,
};

const PRO_CATEGORIES = new Set<PresetCategory>([
  'Holo Iridescent',
  'Crystal Glass',
  'Neon Glow',
]);

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');
const assetUrl = (file: string) => `${BASE_PATH}/${file.replace(/^\/+/, '')}`;

function getInitialRoute() {
  let path = window.location.pathname;
  if (BASE_PATH && path.startsWith(BASE_PATH)) {
    path = path.slice(BASE_PATH.length) || '/';
  }
  const effectMatch = path.match(/^\/effect\/([^/]+)\/?$/);
  if (effectMatch) {
    const foundEffect = getEffectBySlug(effectMatch[1]);
    if (foundEffect) {
      return { nav: 'effects' as const, icon: SAMPLE_ICONS[0], effect: foundEffect, useCase: null };
    }
    return { nav: 'not-found' as const, icon: SAMPLE_ICONS[0], effect: null, useCase: null };
  }
  const iconMatch = path.match(/^\/icon\/([^/]+)\/?$/);
  if (iconMatch) {
    const found = getIconBySlug(iconMatch[1]);
    if (found) return { nav: 'studio' as const, icon: found, effect: null, useCase: null };
    return { nav: 'not-found' as const, icon: SAMPLE_ICONS[0], effect: null, useCase: null };
  }
  const useCaseSlug = path.replace(/^\/+|\/+$/g, '');
  const foundUseCase = getUseCaseBySlug(useCaseSlug);
  if (foundUseCase) {
    return { nav: 'use-case' as const, icon: SAMPLE_ICONS[0], effect: null, useCase: foundUseCase };
  }
  if (path === '/icons' || path === '/icons/') {
    return { nav: 'icons' as const, icon: SAMPLE_ICONS[0], effect: null, useCase: null };
  }
  if (path === '/home2' || path === '/home2/') {
    return { nav: 'home2' as const, icon: SAMPLE_ICONS[0], effect: null, useCase: null };
  }
  if (path === '/studio' || path === '/studio/') {
    return { nav: 'studio' as const, icon: SAMPLE_ICONS[0], effect: null, useCase: null };
  }
  if (path === '/' || path === '') {
    return { nav: 'home2' as const, icon: SAMPLE_ICONS[0], effect: null, useCase: null };
  }
  return { nav: 'not-found' as const, icon: SAMPLE_ICONS[0], effect: null, useCase: null };
}

export function App() {
  const initialRoute = useMemo(() => getInitialRoute(), []);
  const viewportRef = useRef<ChromeViewportHandle>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoPreviewRef = useRef<HTMLCanvasElement>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<PresetCategory>(
    () =>
      initialRoute.effect
        ? getPresetById(initialRoute.effect.presetId).category
        : 'Trending Effects'
  );
  const [motionCategory, setMotionCategory] = useState<MotionCategory>('Classic 3D');
  const [activeEffect, setActiveEffect] = useState<EffectSeoPage | null>(
    initialRoute.effect
  );
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const catMenuRef = useRef<HTMLDivElement>(null);
  const [canvasAspect, setCanvasAspect] = useState<'16:9' | '4:3' | '1:1' | '9:16'>(() =>
    initialRoute.useCase?.slug === 'spinning-logo' ? '1:1' : '4:3'
  );
  const [transformMode, setTransformMode] = useState<TransformMode>('rotate');
  const [leftTab, setLeftTab] = useState<'icons' | 'shapes' | 'text' | 'import'>(() =>
    initialRoute.useCase?.slug === '3d-app-icon-maker' ||
    initialRoute.useCase?.slug === 'spinning-logo'
      ? 'import'
      : 'icons'
  );
  const [appIconNeedsUpload, setAppIconNeedsUpload] = useState<boolean>(
    () => initialRoute.useCase?.slug === '3d-app-icon-maker'
  );
  const [uploadNotice, setUploadNotice] = useState(false);
  const uploadNoticeTimerRef = useRef<number | null>(null);
  const [textDraft, setTextDraft] = useState('3D');
  const [textFont, setTextFont] = useState<'sans' | 'serif' | 'mono'>('sans');
  const [iconFilter, setIconFilter] = useState<'All' | 'Brand' | 'UI'>('All');
  const [iconSubFilter, setIconSubFilter] = useState<string>('all');
  const [iconSort, setIconSort] = useState<'default' | 'az'>('default');
  const [gridCols, setGridCols] = useState<2 | 3 | 4>(4);
  const [activeNav, setActiveNav] = useState<'home' | 'home2' | 'studio' | 'icons' | 'effects' | 'use-case' | 'not-found'>(initialRoute.nav);
  const [activeUseCase, setActiveUseCase] = useState<UseCasePageData | null>(initialRoute.useCase);

  const isAppIconLocked =
    activeNav === 'use-case' && activeUseCase?.slug === '3d-app-icon-maker' && appIconNeedsUpload;

  const promptUploadFirst = (e: React.SyntheticEvent) => {
    if (!isAppIconLocked) return;
    e.preventDefault();
    e.stopPropagation();
    setUploadNotice(true);
    if (uploadNoticeTimerRef.current) {
      window.clearTimeout(uploadNoticeTimerRef.current);
    }
    uploadNoticeTimerRef.current = window.setTimeout(() => {
      setUploadNotice(false);
    }, 2600);
  };
  const [isPro, setIsPro] = useState(false);
  const [proModalOpen, setProModalOpen] = useState(false);

  const [openSections, setOpenSections] = useState({
    presets: true,
    background: true,
    angle: true,
    motion: true,
    geometry: true,
    lighting: true,
  });

  const [activePreset, setActivePreset] = useState<CameraPreset>('hero');
  const [activeSampleId, setActiveSampleId] = useState<string>(initialRoute.icon.id);
  const [svgModalOpen, setSvgModalOpen] = useState(false);
  const [svgDraft, setSvgDraft] = useState('');
  const [copied, setCopied] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [presetThumbs, setPresetThumbs] = useState<Record<string, string>>({});
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [exportTab, setExportTab] = useState<'image' | 'video' | '3d'>('image');
  const [exportSize, setExportSize] = useState<number>(1024);
  const [exportTransparent, setExportTransparent] = useState<boolean>(false);
  const [exportPreview, setExportPreview] = useState<string>('');
  const [videoDuration, setVideoDuration] = useState<number>(4);
  const [videoRes, setVideoRes] = useState<number>(720);
  const [videoFps, setVideoFps] = useState<number>(30);
  const [recordingPct, setRecordingPct] = useState<number | null>(null);
  const [export3dFormat, setExport3dFormat] = useState<Export3DFormat>('glb');

  const [config, setConfig] = useState<StudioConfig>(() => ({
    ...DEFAULT_CONFIG,
    svgContent: initialRoute.icon.svg,
    ...(initialRoute.effect
      ? {
          colorPreset: initialRoute.effect.presetId,
          envMode: initialRoute.effect.envMode,
          bgColor: initialRoute.effect.bgColor,
          bgMode:
            initialRoute.effect.bgColor === '#FFFFFF' ||
            initialRoute.effect.bgColor === '#F8FAFC' ||
            initialRoute.effect.bgColor === '#F4F4F5' ||
            initialRoute.effect.bgColor === '#FAFAFA'
              ? 'white'
              : 'dark',
          shine: initialRoute.effect.shine,
        }
      : initialRoute.useCase
      ? {
          sourceType: 'svg',
          svgContent: initialRoute.useCase.preset.svgContent,
          colorPreset: initialRoute.useCase.preset.colorPreset,
          envMode: initialRoute.useCase.preset.envMode,
          bgColor: initialRoute.useCase.preset.bgColor,
          bgMode: initialRoute.useCase.preset.bgMode,
          depth: initialRoute.useCase.preset.depth,
          bevel: initialRoute.useCase.preset.bevel,
          shine: initialRoute.useCase.preset.shine,
          motionMode: initialRoute.useCase.preset.motionMode,
          motionPlaying: initialRoute.useCase.preset.motionPlaying,
          appIconBadge: initialRoute.useCase.slug === '3d-app-icon-maker',
        }
      : {}),
  }));

  // Sync theme attribute on root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Render live 3D thumbnails of the active icon for all material presets
  useEffect(() => {
    let cancelled = false;
    setPresetThumbs({});

    const source =
      config.sourceType === 'svg'
        ? { type: 'svg' as const, svg: config.svgContent }
        : { type: 'image' as const, url: config.imageUrl };

    renderPresetThumbnails(
      source,
      config.invertMask,
      MATERIAL_PRESETS,
      () => cancelled,
      (updates) => {
        if (!cancelled) {
          setPresetThumbs((prev) => ({ ...prev, ...updates }));
        }
      }
    ).catch((err) => {
      console.error('Thumbnail render failed:', err);
    });

    return () => {
      cancelled = true;
    };
  }, [config.sourceType, config.svgContent, config.imageUrl, config.invertMask]);

  // Ctrl+B shortcut to toggle left catalog rail (TypePair convention)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setLeftCollapsed((prev) => !prev);
        return;
      }
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const k = e.key.toLowerCase();
      if (k === 'w') setTransformMode('move');
      else if (k === 'e') setTransformMode('rotate');
      else if (k === 'r') setTransformMode('scale');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredSamples = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = SAMPLE_ICONS.filter((s) => {
      if (q && !s.name.toLowerCase().includes(q) && !s.keywords.some((k) => k.includes(q))) {
        return false;
      }
      if (activeNav === 'icons') {
        if (iconFilter !== 'All' && s.category !== iconFilter) return false;
        if (iconSubFilter === 'interface' && !['cursor', 'bolt', 'bell', 'bookmark', 'sparkles', 'rocket'].includes(s.id)) return false;
        if (iconSubFilter === 'security' && !['shield', 'lock', 'verified'].includes(s.id)) return false;
        if (iconSubFilter === 'shapes' && !['star', 'hashtag', 'heart', 'flame'].includes(s.id)) return false;
        if (iconSubFilter === 'media' && !['play', 'camera', 'cloud'].includes(s.id)) return false;
        if (iconSubFilter.startsWith('tag:')) {
          const tag = iconSubFilter.slice(4);
          if (!s.keywords.some((k) => k.includes(tag))) return false;
        }
      }
      return true;
    });
    if (activeNav === 'icons' && iconSort === 'az') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [searchQuery, activeNav, iconFilter, iconSubFilter, iconSort]);

  const filteredPresets = useMemo(
    () => MATERIAL_PRESETS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    if (!catMenuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (catMenuRef.current && !catMenuRef.current.contains(e.target as Node)) {
        setCatMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [catMenuOpen]);

  const activeSampleIcon = useMemo(
    () => SAMPLE_ICONS.find((s) => s.id === activeSampleId) ?? null,
    [activeSampleId]
  );

  const activeSampleName = activeSampleIcon?.name ?? 'Custom Icon';
  const activePresetDef = getPresetById(config.colorPreset);
  const activeColorLabel = activePresetDef.label;

  const directoryMeta = useMemo(() => {
    const count = filteredSamples.length;
    if (iconSubFilter === 'interface') {
      return {
        title: 'Interface & UI 3D Icons',
        description: `Curated ${count} 3D UI cursors, alerts, bookmarks, and action icons in Copper, Liquid Chrome, Glass, and Neon.`,
        keywords: ['3d ui icons', 'interface 3d icons', 'cursor 3d', 'bell 3d', 'luster3d'],
      };
    }
    if (iconSubFilter === 'security') {
      return {
        title: 'Security & Trust 3D Icons',
        description: `${count} 3D shields, padlocks, and verified badges for fintech, auth, and cybersecurity interfaces.`,
        keywords: ['3d security icons', '3d shield icon', '3d lock icon', 'verified 3d badge'],
      };
    }
    if (iconSubFilter === 'shapes') {
      return {
        title: 'Shapes & Symbols 3D Icons',
        description: `${count} 3D stars, hearts, flames, and geometric symbols with live PBR materials.`,
        keywords: ['3d shapes', '3d star icon', '3d heart icon', '3d flame icon'],
      };
    }
    if (iconSubFilter === 'media') {
      return {
        title: 'Media & Cloud 3D Icons',
        description: `${count} 3D play buttons, cameras, and cloud icons ready for 4K PNG, WebM, and GLB export.`,
        keywords: ['3d media icons', '3d play icon', '3d camera icon', '3d cloud icon'],
      };
    }
    if (iconSubFilter.startsWith('tag:')) {
      const tag = iconSubFilter.slice(4);
      const label = tag.charAt(0).toUpperCase() + tag.slice(1);
      return {
        title: `${label} 3D Icons`,
        description: `Explore ${count} 3D icons tagged #${tag} in Copper, Liquid Chrome, Gold, Glass, and Neon.`,
        keywords: [`${tag} 3d icons`, '3d icons', 'luster3d'],
      };
    }
    if (iconFilter === 'Brand') {
      return {
        title: 'Brand Logos in 3D',
        description: `${count} iconic tech, AI, and SaaS brand logos ready to customize and download free without watermark.`,
        keywords: ['3d brand logos', '3d app logos', 'free 3d logos', 'luster3d'],
      };
    }
    if (iconFilter === 'UI') {
      return {
        title: 'UI Essential 3D Icons',
        description: `${count} essential 3D interface icons in Copper, Liquid Chrome, Glass, and Neon materials.`,
        keywords: ['3d ui icons', '3d interface icons', 'free 3d icons', 'luster3d'],
      };
    }
    return {
      title: 'Curated 3D Icons',
      description: `Explore ${count} designer-ready 3D icons & brand logos in Copper, Liquid Chrome, Glass, and Neon.`,
      keywords: ['3d icons', '3d brand logos', 'free 3d icons', 'pbr 3d icons', 'luster3d'],
    };
  }, [iconFilter, iconSubFilter, filteredSamples.length]);

  // Update Google SEO meta tags & JSON-LD structured data per page / filter / effect
  useEffect(() => {
    if (activeNav === 'not-found') {
      updateNotFoundSeo();
    } else if (activeNav === 'use-case' && activeUseCase) {
      updateUseCaseSeo(activeUseCase);
    } else if (activeNav === 'home' || activeNav === 'home2') {
      updateHomeSeo();
    } else if (activeNav === 'icons') {
      updateDirectorySeo(directoryMeta, filteredSamples);
    } else if (activeEffect) {
      updateEffectSeo(activeEffect);
    } else {
      updateIconSeo(activeSampleIcon, activeColorLabel);
    }
  }, [activeNav, activeUseCase, directoryMeta, filteredSamples, activeEffect, activeSampleIcon, activeColorLabel]);

  // Handle browser Back/Forward navigation for /icon/<slug> and /icons
  useEffect(() => {
    const onPopState = () => {
      const r = getInitialRoute();
      setActiveNav(r.nav);
      setActiveUseCase(r.useCase);
      setLeftTab(
        r.useCase?.slug === '3d-app-icon-maker' || r.useCase?.slug === 'spinning-logo'
          ? 'import'
          : 'icons'
      );
      setAppIconNeedsUpload(r.useCase?.slug === '3d-app-icon-maker');
      if (r.useCase?.slug === 'spinning-logo') {
        setCanvasAspect('1:1');
      }
      if (r.nav === 'studio') {
        setActiveSampleId(r.icon.id);
        setConfig((c) => ({ ...c, sourceType: 'svg', svgContent: r.icon.svg }));
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const selectIconPage = (item: SampleIcon) => {
    setActiveSampleId(item.id);
    setAppIconNeedsUpload(false);
    setLeftTab('icons');
    setActiveNav('studio');
    setConfig((c) => ({
      ...c,
      appIconBadge: false,
      sourceType: 'svg',
      svgContent: item.svg,
    }));
    const targetUrl = `${BASE_PATH}/icon/${item.slug}`;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
  };

  const handleSidebarIconClick = (item: SampleIcon) => {
    if (activeNav === 'home2' || activeNav === 'use-case') {
      setActiveSampleId(item.id);
      setAppIconNeedsUpload(false);
      setConfig((c) => ({
        ...c,
        sourceType: 'svg',
        svgContent: item.svg,
      }));
      return;
    }
    selectIconPage(item);
  };

  const handleFile = (file: File) => {
    const ext = file.name.toLowerCase();
    if (ext.endsWith('.svg') || file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || '');
        setActiveSampleId('');
        setAppIconNeedsUpload(false);
        setConfig((c) => ({ ...c, sourceType: 'svg', svgContent: text }));
      };
      reader.readAsText(file);
    } else if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setActiveSampleId('');
      setAppIconNeedsUpload(false);
      setConfig((c) => ({ ...c, sourceType: 'image', imageUrl: url }));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const openExportModal = async () => {
    const isTrans = config.bgMode === 'transparent';
    setExportTransparent(isTrans);
    setExportModalOpen(true);
    if (viewportRef.current) {
      const preview = await viewportRef.current.exportPng(512, isTrans);
      setExportPreview(preview);
    }
  };

  useEffect(() => {
    if (!exportModalOpen || !viewportRef.current) return;
    if (exportTab === 'image') {
      viewportRef.current.exportPng(512, exportTransparent).then(setExportPreview);
    }
  }, [exportModalOpen, exportTransparent, exportTab]);

  // Live 60fps animated preview when Video format is selected in Export Modal
  useEffect(() => {
    if (!exportModalOpen || exportTab !== 'video') return;
    let rafId = 0;

    const drawFrame = () => {
      rafId = requestAnimationFrame(drawFrame);
      const src = viewportRef.current?.getCanvas();
      const dst = videoPreviewRef.current;
      if (!src || !dst || src.width === 0 || src.height === 0) return;

      const size = 360;
      if (dst.width !== size || dst.height !== size) {
        dst.width = size;
        dst.height = size;
      }
      const ctx = dst.getContext('2d');
      if (!ctx) return;

      const s = Math.min(src.width, src.height);
      const sx = (src.width - s) / 2;
      const sy = (src.height - s) / 2;
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(src, sx, sy, s, s, 0, 0, size, size);
    };
    drawFrame();

    return () => cancelAnimationFrame(rafId);
  }, [exportModalOpen, exportTab]);

  const handleDownload = async () => {
    if (!viewportRef.current) return;
    const dataUrl = await viewportRef.current.exportPng(exportSize, exportTransparent);
    const a = document.createElement('a');
    a.href = dataUrl;
    const slug = activeSampleName.toLowerCase().replace(/\s+/g, '-');
    a.download = `luster3d-${slug}-${exportSize}px.png`;
    a.click();
    setExportModalOpen(false);
  };

  const showVideoWatermark = !isPro && activeSampleIcon?.category !== 'Brand';

  const handleRecordVideo = async () => {
    if (!viewportRef.current || recordingPct !== null) return;
    setRecordingPct(0);
    try {
      const blob = await viewportRef.current.recordVideo(
        videoDuration,
        videoRes,
        videoFps,
        showVideoWatermark,
        (pct) => setRecordingPct(pct)
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const slug = activeSampleName.toLowerCase().replace(/\s+/g, '-');
      a.download = `luster3d-${slug}-${videoDuration}s.webm`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setRecordingPct(null);
    }
  };

  const handleDownload3D = async () => {
    if (!viewportRef.current) return;
    const blob = await viewportRef.current.export3D(export3dFormat);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const slug = activeSampleName.toLowerCase().replace(/\s+/g, '-');
    a.download = `luster3d-${slug}.${export3dFormat}`;
    a.click();
    URL.revokeObjectURL(url);
    setExportModalOpen(false);
  };

  const handleCopy = async (useModalSettings = false) => {
    if (!viewportRef.current) return;
    const sz = useModalSettings ? exportSize : 1024;
    const trans = useModalSettings ? exportTransparent : false;
    const dataUrl = await viewportRef.current.exportPng(sz, trans);
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleReset = () => {
    if (activeNav === 'use-case' && activeUseCase) {
      setActiveCategory('Trending Effects');
      if (activeUseCase.slug === 'spinning-logo') {
        setCanvasAspect('1:1');
      }
      setConfig((c) => ({
        ...DEFAULT_CONFIG,
        sourceType: c.sourceType,
        svgContent: c.svgContent,
        imageUrl: c.imageUrl,
        colorPreset: activeUseCase.preset.colorPreset,
        envMode: activeUseCase.preset.envMode,
        bgColor: activeUseCase.preset.bgColor,
        bgMode: activeUseCase.preset.bgMode,
        depth: activeUseCase.preset.depth,
        bevel: activeUseCase.preset.bevel,
        shine: activeUseCase.preset.shine,
        motionMode: activeUseCase.preset.motionMode,
        motionPlaying: activeUseCase.preset.motionPlaying,
        appIconBadge: activeUseCase.slug === '3d-app-icon-maker',
      }));
    } else {
      setConfig((c) => ({
        ...DEFAULT_CONFIG,
        sourceType: c.sourceType,
        svgContent: c.svgContent,
        imageUrl: c.imageUrl,
      }));
    }
    setActivePreset('hero');
    viewportRef.current?.setCameraPreset('hero');
  };

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isScrollableToolPage = activeNav === 'home2' || activeNav === 'use-case';
  const effectiveLeftCollapsed = !isScrollableToolPage && leftCollapsed;

  const leftRailElement = (
      <aside
        className={`left-rail ${effectiveLeftCollapsed ? 'collapsed' : ''}`}
        aria-label="Icon Catalog"
      >
          <div className="rail-top">
            {!effectiveLeftCollapsed ? (
              <>
                <div className="search-box">
                  <Search size={13} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={activeNav === 'effects' ? 'Search effects...' : 'Search icons...'}
                  />
                </div>
                {!isScrollableToolPage && (
                  <button
                    className="icon-btn"
                    onClick={() => setLeftCollapsed(true)}
                    title="Collapse (Ctrl+B)"
                  >
                    <PanelLeftClose size={15} />
                  </button>
                )}
              </>
            ) : (
              <button
                className="icon-btn"
                onClick={() => setLeftCollapsed(false)}
                title="Expand Catalog (Ctrl+B)"
              >
                <PanelLeftOpen size={15} />
              </button>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".svg,.png,image/svg+xml,image/png"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />

          <div className="rail-scroll">
            {activeNav === 'effects' && leftCollapsed ? (
              <div className="tp-archive-collapsed">
                {EFFECT_SEO_PAGES.map((eff) => {
                  const isActive = (activeEffect?.slug ?? EFFECT_SEO_PAGES[0].slug) === eff.slug;
                  return (
                    <button
                      key={eff.slug}
                      type="button"
                      className={`icon-btn ${isActive ? 'active' : ''}`}
                      title={eff.name}
                      onClick={() => {
                        setActiveEffect(eff);
                        const nextUrl = `${BASE_PATH}/effect/${eff.slug}`;
                        if (window.location.pathname !== nextUrl) {
                          window.history.pushState({}, '', nextUrl);
                        }
                        document
                          .querySelector('.effect-landing-scroll')
                          ?.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      <span
                        className="effect-rail-dot"
                        style={{ background: getPresetById(eff.presetId).swatch }}
                      />
                    </button>
                  );
                })}
              </div>
            ) : activeNav === 'effects' && !leftCollapsed ? (
              <div className="tp-archive-nav">
                {(
                  [
                    {
                      label: 'Glass & Prism',
                      slugs: [
                        'svg-to-3d-liquid-glass',
                        'svg-to-3d-prism-glass',
                        'png-to-3d-frosted-rainbow',
                        'svg-to-3d-cyber-frosted',
                      ],
                    },
                    {
                      label: 'Neon & Glow',
                      slugs: [
                        'svg-to-3d-neon-rim',
                        'svg-to-3d-purple-aura',
                        'svg-to-3d-solar-eclipse',
                        'svg-to-3d-holographic',
                      ],
                    },
                    {
                      label: 'Clay & Glossy',
                      slugs: [
                        'png-to-3d-glossy-jelly',
                        'svg-to-3d-soft-clay',
                        'svg-to-3d-matte-pastel',
                        'svg-to-3d-ceramic',
                      ],
                    },
                    {
                      label: 'Metals',
                      slugs: [
                        'png-to-3d-liquid-chrome',
                        'svg-to-3d-solar-gold',
                        'png-to-3d-copper',
                      ],
                    },
                  ] as const
                ).map((grp) => {
                  const q = searchQuery.trim().toLowerCase();
                  const items = grp.slugs
                    .map((s) => EFFECT_SEO_PAGES.find((e) => e.slug === s))
                    .filter(
                      (e): e is EffectSeoPage =>
                        Boolean(e) &&
                        (!q ||
                          e!.name.toLowerCase().includes(q) ||
                          e!.keywords.some((k) => k.includes(q)))
                    );
                  if (items.length === 0) return null;
                  return (
                    <div key={grp.label} className="tp-nav-group">
                      <div className="tp-nav-group-label">{grp.label}</div>
                      {items.map((eff) => {
                        const isActive =
                          (activeEffect?.slug ?? EFFECT_SEO_PAGES[0].slug) === eff.slug;
                        return (
                          <a
                            key={eff.slug}
                            href={`${BASE_PATH}/effect/${eff.slug}`}
                            className={`tp-nav-row ${isActive ? 'active' : ''}`}
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveEffect(eff);
                              const nextUrl = `${BASE_PATH}/effect/${eff.slug}`;
                              if (window.location.pathname !== nextUrl) {
                                window.history.pushState({}, '', nextUrl);
                              }
                              document
                                .querySelector('.effect-landing-scroll')
                                ?.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                          >
                            <span className="tp-nav-row-left">
                              <span
                                className="effect-rail-dot"
                                style={{ background: getPresetById(eff.presetId).swatch }}
                              />
                              <span>{eff.name}</span>
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            ) : activeNav === 'icons' && leftCollapsed ? (
              <div className="tp-archive-collapsed">
                <button
                  type="button"
                  className={`icon-btn ${iconFilter === 'All' && iconSubFilter === 'all' ? 'active' : ''}`}
                  title={`All icons (${SAMPLE_ICONS.length})`}
                  onClick={() => {
                    setIconFilter('All');
                    setIconSubFilter('all');
                  }}
                >
                  <Layers size={15} />
                </button>

                <div className="tp-collapsed-divider" />

                <button
                  type="button"
                  className={`icon-btn ${iconFilter === 'Brand' && iconSubFilter === 'all' ? 'active' : ''}`}
                  title={`Brand Logos (${SAMPLE_ICONS.filter((i) => i.category === 'Brand').length})`}
                  onClick={() => {
                    setIconFilter('Brand');
                    setIconSubFilter('all');
                  }}
                >
                  <Crown size={15} />
                </button>
                <button
                  type="button"
                  className={`icon-btn ${iconFilter === 'UI' && iconSubFilter === 'all' ? 'active' : ''}`}
                  title={`UI Essentials (${SAMPLE_ICONS.filter((i) => i.category === 'UI').length})`}
                  onClick={() => {
                    setIconFilter('UI');
                    setIconSubFilter('all');
                  }}
                >
                  <LayoutGrid size={15} />
                </button>

                <div className="tp-collapsed-divider" />

                {[
                  { id: 'interface', label: 'Interface & UI (6)', Icon: MousePointerClick },
                  { id: 'security', label: 'Security & Trust (3)', Icon: Shield },
                  { id: 'shapes', label: 'Shapes & Symbols (4)', Icon: Shapes },
                  { id: 'media', label: 'Media & Cloud (3)', Icon: Cloud },
                ].map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    className={`icon-btn ${iconSubFilter === id ? 'active' : ''}`}
                    title={label}
                    onClick={() => {
                      setIconFilter('All');
                      setIconSubFilter(id);
                    }}
                  >
                    <Icon size={15} />
                  </button>
                ))}

                <div className="tp-collapsed-divider" />

                {[
                  { id: 'tag:developer', label: '# Developer', Icon: Code2 },
                  { id: 'tag:design', label: '# Design', Icon: Compass },
                  { id: 'tag:ai', label: '# AI & Cloud', Icon: Cloud },
                  { id: 'tag:streaming', label: '# Streaming', Icon: Play },
                ].map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    className={`icon-btn ${iconSubFilter === id ? 'active' : ''}`}
                    title={label}
                    onClick={() => {
                      setIconFilter('All');
                      setIconSubFilter(id);
                    }}
                  >
                    <Icon size={15} />
                  </button>
                ))}
              </div>
            ) : activeNav === 'icons' && !leftCollapsed ? (
              <div className="tp-archive-nav">
                <button
                  type="button"
                  className={`tp-nav-row ${iconFilter === 'All' && iconSubFilter === 'all' ? 'active' : ''}`}
                  onClick={() => {
                    setIconFilter('All');
                    setIconSubFilter('all');
                  }}
                >
                  <span className="tp-nav-row-left">
                    <Layers size={14} />
                    <span>All icons</span>
                  </span>
                  <span className="tp-nav-count tabular">{SAMPLE_ICONS.length}</span>
                </button>

                <div className="tp-nav-group">
                  <div className="tp-nav-group-label">Curated Feeds</div>
                  <button
                    type="button"
                    className={`tp-nav-row ${iconFilter === 'Brand' && iconSubFilter === 'all' ? 'active' : ''}`}
                    onClick={() => {
                      setIconFilter('Brand');
                      setIconSubFilter('all');
                    }}
                  >
                    <span className="tp-nav-row-left">
                      <Crown size={14} />
                      <span>Brand Logos</span>
                    </span>
                    <span className="tp-nav-count tabular">
                      {SAMPLE_ICONS.filter((i) => i.category === 'Brand').length}
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`tp-nav-row ${iconFilter === 'UI' && iconSubFilter === 'all' ? 'active' : ''}`}
                    onClick={() => {
                      setIconFilter('UI');
                      setIconSubFilter('all');
                    }}
                  >
                    <span className="tp-nav-row-left">
                      <Layers size={14} />
                      <span>UI Essentials</span>
                    </span>
                    <span className="tp-nav-count tabular">
                      {SAMPLE_ICONS.filter((i) => i.category === 'UI').length}
                    </span>
                  </button>
                </div>

                <div className="tp-nav-group">
                  <div className="tp-nav-group-label">Categories</div>
                  {[
                    { id: 'interface', label: 'Interface & UI', count: 6 },
                    { id: 'security', label: 'Security & Trust', count: 3 },
                    { id: 'shapes', label: 'Shapes & Symbols', count: 4 },
                    { id: 'media', label: 'Media & Cloud', count: 3 },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`tp-nav-row ${iconSubFilter === cat.id ? 'active' : ''}`}
                      onClick={() => {
                        setIconFilter('All');
                        setIconSubFilter(cat.id);
                      }}
                    >
                      <span className="tp-nav-row-left">
                        <span className="tp-nav-dot" />
                        <span>{cat.label}</span>
                      </span>
                      <span className="tp-nav-count tabular">{cat.count}</span>
                    </button>
                  ))}
                </div>

                <div className="tp-nav-group">
                  <div className="tp-nav-group-label">Styles &amp; Tags</div>
                  {[
                    { id: 'tag:developer', label: 'Developer' },
                    { id: 'tag:design', label: 'Design' },
                    { id: 'tag:ai', label: 'AI & Cloud' },
                    { id: 'tag:streaming', label: 'Streaming' },
                  ].map((tag) => (
                    <button
                      key={tag.id}
                      type="button"
                      className={`tp-nav-row ${iconSubFilter === tag.id ? 'active' : ''}`}
                      onClick={() => {
                        setIconFilter('All');
                        setIconSubFilter(tag.id);
                      }}
                    >
                      <span className="tp-nav-row-left">
                        <span className="tp-tag-hash">#</span>
                        <span>{tag.label}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {!leftCollapsed && (
                  <div className="cw-left-tabs" role="tablist" aria-label="Add to scene">
                    {(
                      [
                        { id: 'icons', label: 'Icons' },
                        { id: 'shapes', label: 'Shapes' },
                        { id: 'text', label: 'Text' },
                        { id: 'import', label: 'Import' },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        role="tab"
                        aria-selected={leftTab === t.id}
                        className={`cw-left-tab ${leftTab === t.id ? 'active' : ''}`}
                        onClick={() => setLeftTab(t.id)}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                )}

                {leftCollapsed ? (
                  filteredSamples.map((item) => {
                    const isActive = activeSampleId === item.id;
                    return (
                      <button
                        key={item.id}
                        className={`icon-btn ${isActive ? 'active' : ''}`}
                        title={item.name}
                        onClick={() => handleSidebarIconClick(item)}
                      >
                        <span
                          className="rail-collapsed-svg"
                          dangerouslySetInnerHTML={{ __html: item.svg }}
                        />
                      </button>
                    );
                  })
                ) : leftTab === 'icons' ? (
                  <div className="sample-tile-grid">
                    {filteredSamples.map((item) => {
                      const isActive = activeSampleId === item.id;
                      return (
                        <button
                          key={item.id}
                          className={`sample-tile ${isActive ? 'active' : ''}`}
                          onClick={() => handleSidebarIconClick(item)}
                        >
                          <span
                            className="sample-tile-icon"
                            dangerouslySetInnerHTML={{ __html: item.svg }}
                          />
                          <span className="sample-tile-label">{item.name}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : leftTab === 'shapes' ? (
                  <div className="sample-tile-grid">
                    {STUDIO_SHAPES.map((shape) => {
                      const isActive = activeSampleId === shape.id;
                      return (
                        <button
                          key={shape.id}
                          className={`sample-tile ${isActive ? 'active' : ''}`}
                          onClick={() => {
                            setActiveSampleId(shape.id);
                            setConfig((c) => ({
                              ...c,
                              sourceType: 'svg',
                              svgContent: shape.svg,
                            }));
                          }}
                        >
                          <span
                            className="sample-tile-icon"
                            dangerouslySetInnerHTML={{ __html: shape.svg }}
                          />
                          <span className="sample-tile-label">{shape.name}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : leftTab === 'text' ? (
                  <div className="cw-left-panel">
                    <input
                      type="text"
                      className="cw-text-input"
                      value={textDraft}
                      maxLength={8}
                      placeholder="Type letters or word..."
                      onChange={(e) => setTextDraft(e.target.value)}
                    />
                    <div className="segmented-control" role="group" aria-label="Font style">
                      {(
                        [
                          { id: 'sans', label: 'Sans' },
                          { id: 'serif', label: 'Serif' },
                          { id: 'mono', label: 'Mono' },
                        ] as const
                      ).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          className={`segmented-opt ${textFont === f.id ? 'active' : ''}`}
                          onClick={() => setTextFont(f.id)}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="cw-import-action-btn"
                      onClick={() => {
                        const txt = textDraft.trim() || '3D';
                        const canvas = document.createElement('canvas');
                        canvas.width = 512;
                        canvas.height = 512;
                        const ctx = canvas.getContext('2d');
                        if (!ctx) return;
                        const family =
                          textFont === 'serif'
                            ? 'Georgia, "Instrument Serif", serif'
                            : textFont === 'mono'
                              ? 'ui-monospace, Menlo, monospace'
                              : 'Inter, system-ui, sans-serif';
                        const fontSize = txt.length <= 2 ? 300 : txt.length <= 4 ? 190 : 130;
                        ctx.fillStyle = '#111111';
                        ctx.font = `700 ${fontSize}px ${family}`;
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                        ctx.fillText(txt, 256, 266);
                        const dataUrl = canvas.toDataURL('image/png');
                        setActiveSampleId('custom-text');
                        setConfig((c) => ({
                          ...c,
                          sourceType: 'image',
                          imageUrl: dataUrl,
                        }));
                      }}
                    >
                      Convert Text to 3D
                    </button>
                  </div>
                ) : (
                  <div className="cw-left-panel">
                    <button
                      type="button"
                      className="cw-import-dropzone"
                      onClick={() => fileInputRef.current?.click()}
                      onDragOver={(e) => {
                        e.preventDefault();
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        const f = e.dataTransfer.files?.[0];
                        if (f) handleFile(f);
                      }}
                    >
                      <Upload size={22} />
                      <span className="cw-import-title">Drop an SVG or PNG</span>
                      <span className="cw-import-sub">
                        SVG &amp; PNG. Stays in your browser.
                      </span>
                    </button>
                    <button
                      type="button"
                      className="cw-import-action-btn"
                      onClick={() => {
                        setSvgDraft(config.svgContent);
                        setSvgModalOpen(true);
                      }}
                    >
                      SVG logo or icon to 3D
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </aside>
  );

  return (
    <div
      className="studio-root"
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
    >
      {/* Left Collapsible Catalog Sidebar (full 100vh on Studio/Icons/Effects; inside tool-stage on Home2/UseCase) */}
      {activeNav !== 'home' && activeNav !== 'not-found' && !isScrollableToolPage && leftRailElement}

      {/* Main Column: Top Header + Workspace Body (shifts smoothly with Left Sidebar) */}
      <div className="main-shell">
        <header className="top-nav">
          <div className="nav-left">
            <a
              href={`${BASE_PATH}/`}
              className="brand-link"
              onClick={(e) => {
                e.preventDefault();
                setActiveNav('home2');
                setLeftTab('icons');
                setAppIconNeedsUpload(false);
                setConfig((c) => ({ ...c, appIconBadge: false }));
                const homeUrl = `${BASE_PATH}/`;
                if (window.location.pathname !== homeUrl) {
                  window.history.pushState({}, '', homeUrl);
                }
              }}
            >
              <img
                src={
                  theme === 'dark'
                    ? assetUrl('luster3d-logo.webp')
                    : assetUrl('luster3d-logo-dark.webp')
                }
                alt="Luster3D"
                className="brand-logo"
              />
            </a>
            <nav className="nav-links" aria-label="Primary">
              <button
                className={`nav-pill ${activeNav === 'home2' || activeNav === 'home' ? 'active' : ''}`}
                onClick={() => {
                  setActiveNav('home2');
                  setLeftTab('icons');
                  setAppIconNeedsUpload(false);
                  setConfig((c) => ({ ...c, appIconBadge: false }));
                  const homeUrl = `${BASE_PATH}/`;
                  if (window.location.pathname !== homeUrl) {
                    window.history.pushState({}, '', homeUrl);
                  }
                }}
              >
                Home
              </button>
              <button
                className={`nav-pill ${activeNav === 'studio' ? 'active' : ''}`}
                onClick={() => {
                  setActiveNav('studio');
                  setLeftTab('icons');
                  setAppIconNeedsUpload(false);
                  setConfig((c) => ({ ...c, appIconBadge: false }));
                  const studioUrl = `${BASE_PATH}/studio`;
                  if (window.location.pathname !== studioUrl) {
                    window.history.pushState({}, '', studioUrl);
                  }
                }}
              >
                Studio
              </button>
              <button
                className={`nav-pill ${activeNav === 'icons' ? 'active' : ''}`}
                onClick={() => {
                  setActiveNav('icons');
                  const iconsUrl = `${BASE_PATH}/icons`;
                  if (window.location.pathname !== iconsUrl) {
                    window.history.pushState({}, '', iconsUrl);
                  }
                }}
              >
                Icons
              </button>
              <button
                className={`nav-pill ${activeNav === 'effects' ? 'active' : ''}`}
                onClick={() => {
                  const target = activeEffect ?? EFFECT_SEO_PAGES[0];
                  setActiveEffect(target);
                  setActiveNav('effects');
                  const effectUrl = `${BASE_PATH}/effect/${target.slug}`;
                  if (window.location.pathname !== effectUrl) {
                    window.history.pushState({}, '', effectUrl);
                  }
                }}
              >
                Effects
              </button>
            </nav>
          </div>

          <div className="nav-right">
            <button
              className={`cw-site-link-btn ${isPro ? 'is-pro' : ''}`}
              onClick={() => setProModalOpen(true)}
              title="Luster3D Pro"
            >
              <Crown size={14} />
              <span>{isPro ? 'Pro Active' : 'Pro'}</span>
            </button>
            <button
              className="cw-site-link-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              title="Toggle Light / Dark theme"
            >
              {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
              <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
            </button>
          </div>
        </header>

        {activeNav === 'icons' && (
          <div className="hero-strip">
            <div className="hero-info-left">
              <div className="hero-title-row">
                <h1>
                  {directoryMeta.title} for <span className="hero-serif">Luster</span> Designers
                </h1>
              </div>
              <p className="hero-sub">{directoryMeta.description}</p>
            </div>
          </div>
        )}

        {activeNav === 'home' ? (
          <HomePage
            basePath={BASE_PATH}
            onOpenStudio={() => setActiveNav('studio')}
            onOpenIcons={() => {
              setActiveNav('icons');
              const iconsUrl = `${BASE_PATH}/icons`;
              if (window.location.pathname !== iconsUrl) {
                window.history.pushState({}, '', iconsUrl);
              }
            }}
            onSelectIcon={selectIconPage}
            onSelectEffect={(eff) => {
              setActiveEffect(eff);
              setActiveNav('effects');
              const nextUrl = `${BASE_PATH}/effect/${eff.slug}`;
              if (window.location.pathname !== nextUrl) {
                window.history.pushState({}, '', nextUrl);
              }
            }}
            footer={
              <TypePairFooter
                theme={theme}
                basePath={BASE_PATH}
                assetUrl={assetUrl}
                onNavigateStudio={() => setActiveNav('studio')}
                onNavigateIcons={() => {
                  setActiveNav('icons');
                  const iconsUrl = `${BASE_PATH}/icons`;
                  if (window.location.pathname !== iconsUrl) {
                    window.history.pushState({}, '', iconsUrl);
                  }
                }}
                onSelectEffect={(eff) => {
                  setActiveEffect(eff);
                  setActiveNav('effects');
                  const nextUrl = `${BASE_PATH}/effect/${eff.slug}`;
                  if (window.location.pathname !== nextUrl) {
                    window.history.pushState({}, '', nextUrl);
                  }
                }}
              />
            }
          />
        ) : activeNav === 'effects' ? (
          <EffectLandingPage
            effect={activeEffect ?? EFFECT_SEO_PAGES[0]}
            baseConfig={config}
            basePath={BASE_PATH}
            theme={theme}
            footer={
              <TypePairFooter
                theme={theme}
                basePath={BASE_PATH}
                assetUrl={assetUrl}
                onNavigateStudio={() => setActiveNav('studio')}
                onNavigateIcons={() => {
                  setActiveNav('icons');
                  const iconsUrl = `${BASE_PATH}/icons`;
                  if (window.location.pathname !== iconsUrl) {
                    window.history.pushState({}, '', iconsUrl);
                  }
                }}
                onSelectEffect={(eff) => {
                  setActiveEffect(eff);
                  const nextUrl = `${BASE_PATH}/effect/${eff.slug}`;
                  if (window.location.pathname !== nextUrl) {
                    window.history.pushState({}, '', nextUrl);
                  }
                  document.querySelector('.effect-landing-scroll')?.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            }
            onConvertNow={(eff) => {
              setActiveCategory(getPresetById(eff.presetId).category);
              setConfig((c) => ({
                ...c,
                colorPreset: eff.presetId,
                envMode: eff.envMode,
                bgColor: eff.bgColor,
                bgMode:
                  eff.bgColor === '#FFFFFF' ||
                  eff.bgColor === '#F8FAFC' ||
                  eff.bgColor === '#F4F4F5' ||
                  eff.bgColor === '#FAFAFA'
                    ? 'white'
                    : 'dark',
                shine: eff.shine,
                materialColor: null,
                roughness: null,
                metalness: null,
              }));
              setActiveNav('studio');
            }}
            onUploadFile={(file, eff) => {
              setActiveCategory(getPresetById(eff.presetId).category);
              setConfig((c) => ({
                ...c,
                colorPreset: eff.presetId,
                envMode: eff.envMode,
                bgColor: eff.bgColor,
                bgMode:
                  eff.bgColor === '#FFFFFF' ||
                  eff.bgColor === '#F8FAFC' ||
                  eff.bgColor === '#F4F4F5' ||
                  eff.bgColor === '#FAFAFA'
                    ? 'white'
                    : 'dark',
                shine: eff.shine,
                materialColor: null,
                roughness: null,
                metalness: null,
              }));
              handleFile(file);
              setActiveNav('studio');
            }}
            onSelectEffectPage={(eff) => {
              setActiveEffect(eff);
              const nextUrl = `${BASE_PATH}/effect/${eff.slug}/`;
              if (window.location.pathname !== nextUrl) {
                window.history.pushState({}, '', nextUrl);
              }
              document.querySelector('.effect-landing-scroll')?.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : activeNav === 'not-found' ? (
          <div className="not-found-page">
            <div className="not-found-card">
              <span className="effect-kicker">404</span>
              <h1>Page Not Found</h1>
              <p>
                The page you requested does not exist on Luster3D. Jump back to the 3D Icon Maker
                or explore one of our specialized converters below.
              </p>
              <div className="effect-hero-actions">
                <button
                  type="button"
                  className="effect-cta-primary"
                  onClick={() => {
                    setActiveNav('home2');
                    window.history.pushState({}, '', `${BASE_PATH}/`);
                  }}
                >
                  Go to Luster3D Home
                </button>
                <button
                  type="button"
                  className="effect-cta-secondary"
                  onClick={() => {
                  setActiveNav('studio');
                  setConfig((c) => ({ ...c, appIconBadge: false }));
                }}
                >
                  Open 3D Studio
                </button>
              </div>
            </div>
          </div>
        ) : activeNav === 'icons' ? (
          <div className="icons-directory">
            <div className="tp-archive-bar">
              <div className="tp-archive-tabs">
                <button
                  type="button"
                  className={`tp-filter-tab ${iconSort === 'default' && iconFilter === 'All' ? 'active' : ''}`}
                  onClick={() => {
                    setIconSort('default');
                    setIconFilter('All');
                    setIconSubFilter('all');
                  }}
                >
                  Featured
                </button>
                <button
                  type="button"
                  className={`tp-filter-tab ${iconFilter === 'Brand' ? 'active' : ''}`}
                  onClick={() => {
                    setIconFilter('Brand');
                    setIconSubFilter('all');
                  }}
                >
                  Brands
                </button>
                <button
                  type="button"
                  className={`tp-filter-tab ${iconSort === 'az' ? 'active' : ''}`}
                  onClick={() => setIconSort('az')}
                >
                  A–Z
                </button>
              </div>

              <div className="tp-archive-meta">
                <span className="tabular">{filteredSamples.length} icons</span>
                <div className="export-seg" role="group" aria-label="Grid columns">
                  <button
                    type="button"
                    className={`export-seg-btn ${gridCols === 2 ? 'active' : ''}`}
                    onClick={() => setGridCols(2)}
                    title="2 columns"
                    aria-label="2 columns"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                      <rect x="1" y="1.5" width="5.2" height="4.8" rx="1" />
                      <rect x="7.8" y="1.5" width="5.2" height="4.8" rx="1" />
                      <rect x="1" y="7.7" width="5.2" height="4.8" rx="1" />
                      <rect x="7.8" y="7.7" width="5.2" height="4.8" rx="1" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className={`export-seg-btn ${gridCols === 3 ? 'active' : ''}`}
                    onClick={() => setGridCols(3)}
                    title="3 columns"
                    aria-label="3 columns"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                      <rect x="1" y="2" width="3.2" height="4.2" rx="0.8" />
                      <rect x="5.4" y="2" width="3.2" height="4.2" rx="0.8" />
                      <rect x="9.8" y="2" width="3.2" height="4.2" rx="0.8" />
                      <rect x="1" y="7.8" width="3.2" height="4.2" rx="0.8" />
                      <rect x="5.4" y="7.8" width="3.2" height="4.2" rx="0.8" />
                      <rect x="9.8" y="7.8" width="3.2" height="4.2" rx="0.8" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className={`export-seg-btn ${gridCols === 4 ? 'active' : ''}`}
                    onClick={() => setGridCols(4)}
                    title="4 columns"
                    aria-label="4 columns"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                      <rect x="1" y="2.5" width="2.2" height="3.8" rx="0.6" />
                      <rect x="4.25" y="2.5" width="2.2" height="3.8" rx="0.6" />
                      <rect x="7.5" y="2.5" width="2.2" height="3.8" rx="0.6" />
                      <rect x="10.8" y="2.5" width="2.2" height="3.8" rx="0.6" />
                      <rect x="1" y="7.7" width="2.2" height="3.8" rx="0.6" />
                      <rect x="4.25" y="7.7" width="2.2" height="3.8" rx="0.6" />
                      <rect x="7.5" y="7.7" width="2.2" height="3.8" rx="0.6" />
                      <rect x="10.8" y="7.7" width="2.2" height="3.8" rx="0.6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="tp-bento-grid" data-cols={gridCols} key={`grid-${gridCols}`}>
              {filteredSamples.map((item, idx) => (
                <a
                  key={item.id}
                  href={`/icon/${item.slug}`}
                  className={`tp-bento-cell ${activeSampleId === item.id ? 'active' : ''}`}
                  style={{ '--cell-i': Math.min(idx, 15) } as React.CSSProperties}
                  onClick={(e) => {
                    e.preventDefault();
                    selectIconPage(item);
                  }}
                >
                  <span className="tp-cell-badge">{item.category}</span>
                  <CopperOrbitIcon
                    id={item.id}
                    svg={item.svg}
                    index={idx}
                    alt={`${item.name} 3D Icon`}
                  />
                  <div className="tp-cell-pill">
                    <strong>{item.name}</strong>
                  </div>
                </a>
              ))}
            </div>
            <div className="tp-dir-footer-wrap">
              <TypePairFooter
                theme={theme}
                basePath={BASE_PATH}
                assetUrl={assetUrl}
                onNavigateStudio={() => setActiveNav('studio')}
                onNavigateIcons={() => setActiveNav('icons')}
                onSelectEffect={(eff) => {
                  setActiveEffect(eff);
                  setActiveNav('effects');
                  const nextUrl = `${BASE_PATH}/effect/${eff.slug}`;
                  if (window.location.pathname !== nextUrl) {
                    window.history.pushState({}, '', nextUrl);
                  }
                }}
              />
            </div>
          </div>
        ) : (
        <div className={activeNav === 'home2' || activeNav === 'use-case' ? 'home2-scroll' : 'studio-body'}>
          {(() => {
            const studioPanels = (
              <>
          {/* Center Workspace */}
        <main className="center-stage">

          <div className="canvas-frame-outer">
            <div
              className={`canvas-stage ${
                config.bgMode === 'transparent' ? 'bg-transparent' : ''
              }`}
              data-aspect={canvasAspect}
              data-tool={transformMode}
              style={
                config.bgMode !== 'transparent'
                  ? { backgroundColor: config.bgColor }
                  : undefined
              }
            >
              {!(
                activeNav === 'use-case' &&
                activeUseCase?.slug === '3d-app-icon-maker' &&
                appIconNeedsUpload
              ) && (
                <Suspense fallback={<div className="viewport-loading-fallback">Loading 3D Studio...</div>}>
                  <LazyChromeViewport
                    ref={viewportRef}
                    config={{
                      ...config,
                      transformMode,
                      motionPlaying: exportModalOpen
                        ? exportTab === 'video'
                        : config.motionPlaying,
                    }}
                  />
                </Suspense>
              )}
              {activeNav === 'use-case' &&
                activeUseCase?.slug === '3d-app-icon-maker' &&
                appIconNeedsUpload &&
                !dragOver && (
                  <div
                    className="canvas-upload-prompt"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <div className="canvas-upload-box" role="button" tabIndex={0}>
                      <Upload size={26} />
                      <strong>Upload your logo</strong>
                      <span>Drop an SVG or PNG file here, or click to browse</span>
                      <button
                        type="button"
                        className="canvas-upload-skip"
                        onClick={(e) => {
                          e.stopPropagation();
                          setAppIconNeedsUpload(false);
                        }}
                      >
                        Preview sample squircle
                      </button>
                    </div>
                  </div>
                )}
              {dragOver && (
                <div className="drop-overlay">
                  <Upload size={32} />
                  <span>Drop SVG or PNG icon to convert</span>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Canvas Action Bar */}
          <div
            className="canvas-action-bar"
            onPointerDownCapture={promptUploadFirst}
            onClickCapture={promptUploadFirst}
          >
            <div className="cw-dock-pill">
              <div className="cw-dock-group" role="group" aria-label="Transform tool">
                <button
                  type="button"
                  className={`cw-tool-btn ${transformMode === 'rotate' ? 'active' : ''}`}
                  onClick={() => setTransformMode('rotate')}
                  title="Rotate (E)"
                  aria-label="Rotate"
                >
                  <Rotate3d size={14} />
                </button>
              </div>

              <span className="cw-dock-sep" aria-hidden="true" />

              <button
                type="button"
                className={`cw-tool-btn ${config.motionPlaying ? 'active' : ''}`}
                onClick={() =>
                  setConfig((c) => ({ ...c, motionPlaying: !c.motionPlaying }))
                }
                title={config.motionPlaying ? 'Pause motion' : 'Play motion'}
                aria-label={config.motionPlaying ? 'Pause motion' : 'Play motion'}
              >
                {config.motionPlaying ? <Pause size={14} /> : <Play size={14} />}
              </button>

              <span className="cw-dock-sep" aria-hidden="true" />

              <div className="cw-angle-group" role="group" aria-label="Camera angle">
                {(
                  [
                    { id: 'hero', label: 'Hero 3D' },
                    { id: 'heroLeft', label: 'Left' },
                    { id: 'tilt', label: 'Tilt' },
                    { id: 'iso', label: 'Iso' },
                    { id: 'front', label: 'Front' },
                  ] as { id: CameraPreset; label: string }[]
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    title={p.label}
                    aria-label={p.label}
                    className={`cw-angle-btn ${activePreset === p.id ? 'active' : ''}`}
                    onClick={() => {
                      setActivePreset(p.id);
                      viewportRef.current?.setCameraPreset(p.id);
                    }}
                  >
                    <span
                      className={`angle-mini angle-mini-${p.id}`}
                      style={{ background: getPresetById(config.colorPreset).swatch }}
                    />
                  </button>
                ))}
              </div>

              <span className="cw-dock-sep" aria-hidden="true" />

              <div className="cw-dock-group" role="group" aria-label="Canvas aspect ratio">
                {(['16:9', '4:3', '1:1', '9:16'] as const).map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    className={`cw-aspect-btn ${canvasAspect === ratio ? 'active' : ''}`}
                    onClick={() => setCanvasAspect(ratio)}
                  >
                    {ratio}
                  </button>
                ))}
              </div>

              <span className="cw-dock-sep" aria-hidden="true" />

              <button
                type="button"
                className="cw-tool-btn"
                onClick={handleReset}
                title="Reset controls & camera"
                aria-label="Reset controls & camera"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>
        </main>

        {/* Right Inspector Panel */}
        <aside
          className="inspector-rail"
          aria-label="Material & Geometry Inspector"
          onPointerDownCapture={promptUploadFirst}
          onClickCapture={promptUploadFirst}
        >
          <div className="inspector-scroll">
            {config.appIconBadge && (
              <div className="acc-section">
                <div className="acc-trigger" style={{ cursor: 'default' }}>
                  <span className="acc-title">App Icon Tile</span>
                </div>
                <div className="acc-body">
                  <div className="cw-bg-row">
                    <span className="cw-row-label">Color</span>
                    <CraftworkColorPicker
                      value={config.appIconTileColor || '#ef4444'}
                      onChange={(hex) =>
                        setConfig((c) => ({ ...c, appIconTileColor: hex }))
                      }
                    />
                  </div>
                  <div className="cw-bg-row">
                    <span className="cw-row-label">Finish</span>
                    <div className="segmented-control" role="group" aria-label="Tile finish">
                      {(['glossy', 'matte', 'glass'] as const).map((f) => (
                        <button
                          key={f}
                          type="button"
                          className={`segmented-opt ${(config.appIconTileFinish ?? 'glossy') === f ? 'active' : ''}`}
                          onClick={() =>
                            setConfig((c) => ({ ...c, appIconTileFinish: f }))
                          }
                        >
                          {f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <TactileSlider
                    label="Tile Roundness"
                    valueDisplay={`${Math.round(((config.appIconTileRadius ?? 5.5) / 10) * 100)}%`}
                    value={config.appIconTileRadius ?? 5.5}
                    min={0}
                    max={10}
                    step={0.5}
                    onChange={(v) => setConfig((c) => ({ ...c, appIconTileRadius: v }))}
                  />
                  <TactileSlider
                    label="Tile Thickness"
                    valueDisplay={(config.appIconTileDepth ?? 0.22).toFixed(2)}
                    value={config.appIconTileDepth ?? 0.22}
                    min={0.06}
                    max={0.5}
                    step={0.02}
                    onChange={(v) => setConfig((c) => ({ ...c, appIconTileDepth: v }))}
                  />
                  <TactileSlider
                    label="Tile Edge"
                    valueDisplay={(config.appIconTileBevel ?? 0.14).toFixed(2)}
                    value={config.appIconTileBevel ?? 0.14}
                    min={0.02}
                    max={0.25}
                    step={0.01}
                    onChange={(v) => setConfig((c) => ({ ...c, appIconTileBevel: v }))}
                  />
                  <TactileSlider
                    label="Logo Distance"
                    valueDisplay={(config.appIconLogoGap ?? 0).toFixed(2)}
                    value={config.appIconLogoGap ?? 0}
                    min={0}
                    max={0.35}
                    step={0.01}
                    onChange={(v) => setConfig((c) => ({ ...c, appIconLogoGap: v }))}
                  />
                </div>
              </div>
            )}
            {/* Accordion 2: Material & Surface Finish */}
            <div className="acc-section">
              <div className="sticky-presets-head">
                <div className="cw-material-head-row">
                  <button
                    type="button"
                    className="acc-title"
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
                    onClick={() => toggleSection('presets')}
                  >
                    <span>Material</span>
                    {openSections.presets ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                  </button>
                  <div className="cw-cat-dropdown" ref={catMenuRef}>
                    <button
                      type="button"
                      className={`cw-dropdown-btn ${catMenuOpen ? 'open' : ''}`}
                      aria-haspopup="listbox"
                      aria-expanded={catMenuOpen}
                      onClick={() => {
                        if (!openSections.presets) toggleSection('presets');
                        setCatMenuOpen((o) => !o);
                      }}
                    >
                      <span className="cw-dropdown-label">
                        <span>{activeCategory}</span>
                        {!isPro && PRO_CATEGORIES.has(activeCategory) && (
                          <Lock size={11} className="lock-amber" />
                        )}
                      </span>
                      <ChevronDown size={14} />
                    </button>
                    {catMenuOpen && (
                      <div className="cw-dropdown-menu" role="listbox">
                        {PRESET_CATEGORIES.map((cat) => {
                          const lockedCat = !isPro && PRO_CATEGORIES.has(cat);
                          const isSelected = activeCategory === cat;
                          return (
                            <button
                              key={cat}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              className={`cw-dropdown-item ${isSelected ? 'active' : ''}`}
                              onClick={() => {
                                setActiveCategory(cat);
                                setCatMenuOpen(false);
                              }}
                            >
                              <span>{cat}</span>
                              {lockedCat && <Lock size={11} className="lock-amber" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              {openSections.presets && (
                <div className="acc-body" style={{ paddingTop: 12 }}>
                  <div className="preset-grid">
                    {filteredPresets.map((cp) => {
                      const isLocked = !isPro && PRO_CATEGORIES.has(cp.category);
                      return (
                        <button
                          key={cp.id}
                          className={`preset-cell ${
                            config.colorPreset === cp.id ? 'active' : ''
                          }`}
                          onClick={() => {
                            if (isLocked) {
                              setProModalOpen(true);
                              return;
                            }
                            setActiveEffect(null);
                            setConfig((c) => ({
                              ...c,
                              colorPreset: cp.id,
                              materialColor: null,
                              roughness: null,
                              metalness: null,
                              bgMode: cp.category === 'Neon Glow' ? 'dark' : c.bgMode,
                              bgColor:
                                cp.category === 'Neon Glow' && c.bgColor === '#ffffff'
                                  ? '#212121'
                                  : c.bgColor,
                            }));
                          }}
                        >
                          {isLocked && (
                            <span className="preset-lock-badge" title="Pro Material">
                              <Lock size={10} />
                            </span>
                          )}
                          {presetThumbs[cp.id] ? (
                            <img
                              src={presetThumbs[cp.id]}
                              alt={cp.label}
                              className="preset-thumb"
                            />
                          ) : (
                            <span className="swatch" style={{ background: cp.swatch }} />
                          )}
                          <span className="preset-label">{cp.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="cw-sub-block">
                    <div className="cw-sub-head">
                      <span>Surface Finish</span>
                    </div>
                    <div className="cw-bg-row">
                      <span className="cw-row-label">Tint Color</span>
                      <CraftworkColorPicker
                        value={config.materialColor ?? activePresetDef.color}
                        onChange={(hex) =>
                          setConfig((c) => ({ ...c, materialColor: hex }))
                        }
                      />
                    </div>
                    <TactileSlider
                      label="Roughness"
                      valueDisplay={(config.roughness ?? activePresetDef.roughness).toFixed(2)}
                      value={config.roughness ?? activePresetDef.roughness}
                      min={0}
                      max={1}
                      step={0.01}
                      onChange={(val) => setConfig((c) => ({ ...c, roughness: val }))}
                    />
                    <TactileSlider
                      label="Metalness"
                      valueDisplay={(config.metalness ?? activePresetDef.metalness).toFixed(2)}
                      value={config.metalness ?? activePresetDef.metalness}
                      min={0}
                      max={1}
                      step={0.01}
                      onChange={(val) => setConfig((c) => ({ ...c, metalness: val }))}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Accordion 2: Background */}
            <div className="acc-section">
              <button
                className="acc-trigger"
                onClick={() => toggleSection('background')}
              >
                <span className="acc-title">Background</span>
                <span className="acc-meta tabular">
                  <span>
                    {config.bgMode === 'transparent'
                      ? 'Transparent'
                      : config.bgColor.toUpperCase()}
                  </span>
                  {openSections.background ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </span>
              </button>
              {openSections.background && (
                <div className="acc-body">
                  <div className="cw-bg-row">
                    <span className="cw-row-label">Type</span>
                    <div className="segmented-control" role="group" aria-label="Background type">
                      <button
                        type="button"
                        className={`segmented-opt ${config.bgMode !== 'transparent' ? 'active' : ''}`}
                        onClick={() =>
                          setConfig((c) => ({
                            ...c,
                            bgMode:
                              c.bgColor.toLowerCase() === '#ffffff' ||
                              c.bgColor.toLowerCase() === '#f4f4f5'
                                ? 'white'
                                : 'dark',
                          }))
                        }
                      >
                        Color
                      </button>
                      <button
                        type="button"
                        className={`segmented-opt ${config.bgMode === 'transparent' ? 'active' : ''}`}
                        onClick={() => setConfig((c) => ({ ...c, bgMode: 'transparent' }))}
                      >
                        Transparent
                      </button>
                    </div>
                  </div>
                  {config.bgMode !== 'transparent' && (
                    <div className="cw-bg-row">
                      <span className="cw-row-label">Color</span>
                      <CraftworkColorPicker
                        value={config.bgColor}
                        onChange={(hex) =>
                          setConfig((c) => ({
                            ...c,
                            bgMode:
                              hex.toLowerCase() === '#ffffff' ||
                              hex.toLowerCase() === '#f4f4f5'
                                ? 'white'
                                : 'dark',
                            bgColor: hex,
                          }))
                        }
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Accordion 4: Lighting & Studio */}
            <div className="acc-section">
              <button
                className="acc-trigger"
                onClick={() => toggleSection('lighting')}
              >
                <span className="acc-title">Lighting &amp; Studio</span>
                <span className="acc-meta tabular">
                  <span>
                    {SCENE_ENVIRONMENTS.find((e) => e.id === config.envMode)?.label ?? 'Auto'} ·{' '}
                    {Math.round((config.envRotation * 180) / Math.PI)}°
                  </span>
                  {openSections.lighting ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </span>
              </button>
              {openSections.lighting && (
                <div className="acc-body">
                  {(['studio', 'color'] as const).map((grp) => (
                    <div key={grp} className="env-group">
                      <div className="env-group-label">
                        {grp === 'studio' ? 'Studio' : 'Color'}
                      </div>
                      <div className="env-grid">
                        {SCENE_ENVIRONMENTS.filter((e) => e.group === grp).map((env) => (
                          <button
                            key={env.id}
                            type="button"
                            aria-label={env.label}
                            className={`env-card ${config.envMode === env.id ? 'active' : ''}`}
                            onClick={() => setConfig((c) => ({ ...c, envMode: env.id }))}
                          >
                            <span className="env-orb" style={{ background: env.swatch }} />
                            <span className="env-tooltip">{env.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                  <TactileSlider
                    label="Reflection Angle"
                    valueDisplay={`${Math.round((config.envRotation * 180) / Math.PI)}°`}
                    value={config.envRotation}
                    min={0}
                    max={Math.PI * 2}
                    step={0.05}
                    onChange={(val) => setConfig((c) => ({ ...c, envRotation: val }))}
                  />
                  <div className="angle-preset-row">
                    {[
                      { deg: 0, label: '0°', desc: 'Key Front' },
                      { deg: 45, label: '45°', desc: 'Diagonal Sheen (Best)' },
                      { deg: 90, label: '90°', desc: 'Side Rim' },
                      { deg: 135, label: '135°', desc: 'Dramatic Edge' },
                      { deg: 180, label: '180°', desc: 'Backlight' },
                      { deg: 270, label: '270°', desc: 'Cool Rim' },
                    ].map((ap) => {
                      const currentDeg = Math.round((config.envRotation * 180) / Math.PI);
                      const isActive = Math.abs(currentDeg - ap.deg) <= 3;
                      return (
                        <button
                          key={ap.deg}
                          type="button"
                          title={ap.desc}
                          className={`angle-chip tabular ${isActive ? 'active' : ''}`}
                          onClick={() =>
                            setConfig((c) => ({
                              ...c,
                              envRotation: (ap.deg * Math.PI) / 180,
                            }))
                          }
                        >
                          {ap.label}
                        </button>
                      );
                    })}
                  </div>
                  <TactileSlider
                    label="Bloom &amp; Glow"
                    valueDisplay={config.shine.toFixed(2)}
                    value={config.shine}
                    min={0}
                    max={1.0}
                    step={0.02}
                    onChange={(val) => setConfig((c) => ({ ...c, shine: val }))}
                  />
                  <TactileSlider
                    label="Environment Intensity"
                    valueDisplay={config.envIntensity.toFixed(2)}
                    value={config.envIntensity}
                    min={0.2}
                    max={2.5}
                    step={0.05}
                    onChange={(val) => setConfig((c) => ({ ...c, envIntensity: val }))}
                  />

                  <div className="cw-sub-block">
                    <div className="cw-bg-row">
                      <span className="cw-row-label">Key Light</span>
                      <CraftworkColorPicker
                        value={config.lightColor}
                        onChange={(hex) =>
                          setConfig((c) => ({ ...c, lightColor: hex }))
                        }
                      />
                    </div>
                    <TactileSlider
                      label="Light Strength"
                      valueDisplay={config.lightStrength.toFixed(2)}
                      value={config.lightStrength}
                      min={0}
                      max={2.0}
                      step={0.05}
                      onChange={(val) => setConfig((c) => ({ ...c, lightStrength: val }))}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Accordion 3: Geometry & Extrusion */}
            <div className="acc-section">
              <button
                className="acc-trigger"
                onClick={() => toggleSection('geometry')}
              >
                <span className="acc-title">Geometry &amp; Bevel</span>
                <span className="acc-meta tabular">
                  <span>
                    {config.depth.toFixed(2)} · {config.bevel.toFixed(2)}
                  </span>
                  {openSections.geometry ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </span>
              </button>
              {openSections.geometry && (
                <div className="acc-body">
                  <TactileSlider
                    label="3D Thickness"
                    valueDisplay={config.depth.toFixed(2)}
                    value={config.depth}
                    min={0.1}
                    max={1.0}
                    step={0.02}
                    onChange={(val) => setConfig((c) => ({ ...c, depth: val }))}
                  />
                  <TactileSlider
                    label="Edge Roundness"
                    valueDisplay={config.bevel.toFixed(2)}
                    value={config.bevel}
                    min={0.02}
                    max={0.24}
                    step={0.01}
                    onChange={(val) => setConfig((c) => ({ ...c, bevel: val }))}
                  />
                  <TactileSlider
                    label="Inflate"
                    valueDisplay={(config.inflate ?? 0).toFixed(2)}
                    value={config.inflate ?? 0}
                    min={0}
                    max={1}
                    step={0.02}
                    onChange={(val) => setConfig((c) => ({ ...c, inflate: val }))}
                  />
                </div>
              )}
            </div>

            {/* Accordion 4: Motion (Bottom) */}
            <div className="acc-section">
              <div className="acc-trigger" style={{ cursor: 'default' }}>
                <span className="acc-title">Motion</span>
                <CustomSelect<MotionCategory>
                  ariaLabel="Motion preset category"
                  value={motionCategory}
                  options={MOTION_CATEGORIES.filter((cat) => cat !== 'All').map((cat) => ({
                    value: cat,
                    label: cat,
                  }))}
                  onChange={(val) => {
                    setMotionCategory(val);
                    setConfig((c) => ({ ...c, motionPlaying: true }));
                  }}
                />
              </div>
              {config.motionPlaying && (
                <div className="acc-body">
                  <div className="motion-grid motion-grid-scroll">
                    {MOTION_PRESETS.filter(
                      (m) => motionCategory === 'All' || m.category === motionCategory
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        title={`${m.label} (${m.category})`}
                        className={`angle-card ${
                          config.motionMode === m.id ? 'active' : ''
                        }`}
                        onClick={() =>
                          setConfig((c) => ({
                            ...c,
                            motionMode: m.id,
                            motionPlaying: true,
                          }))
                        }
                      >
                        <span
                          className={`motion-mini motion-mini-${m.preview}`}
                          style={{ background: getPresetById(config.colorPreset).swatch }}
                        />
                      </button>
                    ))}
                  </div>
                  <TactileSlider
                    label="Speed"
                    valueDisplay={`${config.motionSpeed.toFixed(1)}×`}
                    value={config.motionSpeed}
                    min={0.2}
                    max={3.0}
                    step={0.1}
                    onChange={(val) => setConfig((c) => ({ ...c, motionSpeed: val }))}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Inspector Export Footer */}
          <div className="inspector-footer">
            <div className="export-actions">
              <button className="btn-secondary" onClick={() => handleCopy(false)} title="Copy PNG">
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button className="btn-primary full" onClick={openExportModal}>
                <Download size={14} /> Export
              </button>
            </div>
          </div>
        </aside>
              </>
            );
            return activeNav === 'home2' || activeNav === 'use-case' ? (
              <div className="home2-tool-stage">
                {leftRailElement}
                <div className="studio-body">{studioPanels}</div>
              </div>
            ) : (
              studioPanels
            );
          })()}
          {activeNav === 'home2' && (
            <HomeV2Sections
              basePath={BASE_PATH}
              onOpenIcons={() => {
                setActiveNav('icons');
                const iconsUrl = `${BASE_PATH}/icons`;
                if (window.location.pathname !== iconsUrl) {
                  window.history.pushState({}, '', iconsUrl);
                }
              }}
              onSelectIcon={(item) => {
                setActiveSampleId(item.id);
                setConfig((c) => ({
                  ...c,
                  sourceType: 'svg',
                  svgContent: item.svg,
                }));
              }}
              onSelectEffect={(eff) => {
                setActiveEffect(eff);
                setActiveNav('effects');
                const nextUrl = `${BASE_PATH}/effect/${eff.slug}`;
                if (window.location.pathname !== nextUrl) {
                  window.history.pushState({}, '', nextUrl);
                }
              }}
              onScrollToTool={() => {
                document.querySelector('.home2-scroll')?.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              footer={
                <TypePairFooter
                  theme={theme}
                  basePath={BASE_PATH}
                  assetUrl={assetUrl}
                  onNavigateStudio={() => setActiveNav('studio')}
                  onNavigateIcons={() => {
                    setActiveNav('icons');
                    const iconsUrl = `${BASE_PATH}/icons`;
                    if (window.location.pathname !== iconsUrl) {
                      window.history.pushState({}, '', iconsUrl);
                    }
                  }}
                  onSelectEffect={(eff) => {
                    setActiveEffect(eff);
                    setActiveNav('effects');
                    const nextUrl = `${BASE_PATH}/effect/${eff.slug}`;
                    if (window.location.pathname !== nextUrl) {
                      window.history.pushState({}, '', nextUrl);
                    }
                  }}
                />
              }
            />
          )}
          {activeNav === 'use-case' && activeUseCase && (
            <UseCaseSections
              page={activeUseCase}
              basePath={BASE_PATH}
              onNavigateHome={() => {
                setActiveNav('home2');
                const homeUrl = `${BASE_PATH}/`;
                if (window.location.pathname !== homeUrl) {
                  window.history.pushState({}, '', homeUrl);
                }
              }}
              onSelectUseCase={(uc) => {
                setActiveUseCase(uc);
                setLeftTab(
                  uc.slug === '3d-app-icon-maker' || uc.slug === 'spinning-logo'
                    ? 'import'
                    : 'icons'
                );
                setAppIconNeedsUpload(uc.slug === '3d-app-icon-maker');
                setCanvasAspect(uc.slug === 'spinning-logo' ? '1:1' : '4:3');
                setActiveCategory(getPresetById(uc.preset.colorPreset).category);
                setConfig((c) => ({
                  ...c,
                  sourceType: 'svg',
                  svgContent: uc.preset.svgContent,
                  colorPreset: uc.preset.colorPreset,
                  envMode: uc.preset.envMode,
                  bgColor: uc.preset.bgColor,
                  bgMode: uc.preset.bgMode,
                  depth: uc.preset.depth,
                  bevel: uc.preset.bevel,
                  shine: uc.preset.shine,
                  motionMode: uc.preset.motionMode,
                  motionPlaying: uc.preset.motionPlaying,
                  appIconBadge: uc.slug === '3d-app-icon-maker',
                  materialColor: null,
                  roughness: null,
                  metalness: null,
                }));
                setActiveNav('use-case');
                const nextUrl = `${BASE_PATH}/${uc.slug}/`;
                if (window.location.pathname !== nextUrl) {
                  window.history.pushState({}, '', nextUrl);
                }
                document.querySelector('.home2-scroll')?.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              footer={
                <TypePairFooter
                  theme={theme}
                  basePath={BASE_PATH}
                  assetUrl={assetUrl}
                  onNavigateStudio={() => setActiveNav('studio')}
                  onNavigateIcons={() => {
                    setActiveNav('icons');
                    const iconsUrl = `${BASE_PATH}/icons/`;
                    if (window.location.pathname !== iconsUrl) {
                      window.history.pushState({}, '', iconsUrl);
                    }
                  }}
                  onSelectEffect={(eff) => {
                    setActiveEffect(eff);
                    setActiveNav('effects');
                    const nextUrl = `${BASE_PATH}/effect/${eff.slug}/`;
                    if (window.location.pathname !== nextUrl) {
                      window.history.pushState({}, '', nextUrl);
                    }
                  }}
                />
              }
            />
          )}
        </div>
        )}
      </div>

      {uploadNotice && isAppIconLocked && (
        <div className="upload-first-toast" role="alert">
          <Upload size={14} />
          <span>Please upload your logo or icon first</span>
          <button
            type="button"
            onClick={() => {
              setUploadNotice(false);
              fileInputRef.current?.click();
            }}
          >
            Upload
          </button>
        </div>
      )}

      {/* Export Modal (2-Column: Big Preview Left + Settings/Actions Right) */}
      {exportModalOpen && (
        <div className="modal-backdrop" onClick={() => setExportModalOpen(false)}>
          <div className="modal export-modal" onClick={(e) => e.stopPropagation()}>
            <div className="export-modal-grid">
              <div
                className={`export-preview-box ${
                  config.bgMode === 'transparent' ||
                  (exportTab === 'image' && exportTransparent)
                    ? 'bg-transparent'
                    : ''
                }`}
                style={
                  !(
                    config.bgMode === 'transparent' ||
                    (exportTab === 'image' && exportTransparent)
                  )
                    ? { backgroundColor: config.bgColor }
                    : undefined
                }
              >
                {exportTab === 'video' ? (
                  <>
                    <canvas ref={videoPreviewRef} className="export-live-canvas" />
                    {showVideoWatermark && (
                      <div className="preview-watermark">
                        <img
                          src={
                            config.bgMode !== 'transparent' &&
                            (config.bgColor.toLowerCase() === '#ffffff' ||
                              config.bgColor.toLowerCase() === '#f4f4f5')
                              ? assetUrl('luster3d-logo-dark.webp')
                              : assetUrl('luster3d-logo.webp')
                          }
                          alt="Luster3D"
                          className="preview-watermark-logo"
                        />
                      </div>
                    )}
                  </>
                ) : (
                  exportPreview && <img src={exportPreview} alt="Export preview" />
                )}
              </div>

              <div className="export-settings-col">
                <div className="modal-head">
                  <div>
                    <h3>Export 3D Icon</h3>
                    <p className="modal-sub">
                      {activeSampleName} · {activeColorLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => setExportModalOpen(false)}
                    aria-label="Close export modal"
                  >
                    <X size={15} />
                  </button>
                </div>

                <div className="export-row">
                  <span className="export-row-label">Format</span>
                  <div className="export-seg">
                    <button
                      type="button"
                      className={`export-seg-btn ${exportTab === 'image' ? 'active' : ''}`}
                      onClick={() => setExportTab('image')}
                    >
                      Image
                    </button>
                    <button
                      type="button"
                      className={`export-seg-btn ${exportTab === 'video' ? 'active' : ''}`}
                      onClick={() => setExportTab('video')}
                    >
                      Video
                    </button>
                    <button
                      type="button"
                      className={`export-seg-btn ${exportTab === '3d' ? 'active' : ''}`}
                      onClick={() => setExportTab('3d')}
                    >
                      3D
                    </button>
                  </div>
                </div>

                {exportTab === 'image' ? (
                  <>
                    <div className="export-row">
                      <span className="export-row-label">Resolution</span>
                      <div className="export-seg">
                        {[512, 1024, 2048, 4096].map((sz) => {
                          const locked = !isPro && sz >= 2048;
                          return (
                            <button
                              key={sz}
                              type="button"
                              className={`export-seg-btn tabular ${exportSize === sz ? 'active' : ''}`}
                              onClick={() => {
                                if (locked) {
                                  setProModalOpen(true);
                                  return;
                                }
                                setExportSize(sz);
                              }}
                            >
                              {locked && <Lock size={10} className="lock-amber" />}
                              <span>{sz === 2048 ? '2K' : sz === 4096 ? '4K' : `${sz}px`}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="export-row">
                      <span className="export-row-label">Background</span>
                      <div className="export-seg">
                        <button
                          type="button"
                          className={`export-seg-btn ${!exportTransparent ? 'active' : ''}`}
                          onClick={() => setExportTransparent(false)}
                        >
                          Current
                        </button>
                        <button
                          type="button"
                          className={`export-seg-btn ${exportTransparent ? 'active' : ''}`}
                          onClick={() => setExportTransparent(true)}
                        >
                          Transparent
                        </button>
                      </div>
                    </div>

                    <div className="export-meta-bar tabular">
                      {exportSize} × {exportSize} · {exportTransparent ? 'Transparent' : 'Solid'} · PNG
                    </div>

                    <div className="export-modal-actions">
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => handleCopy(true)}
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copied ? 'Copied' : 'Copy PNG'}</span>
                      </button>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={handleDownload}
                      >
                        <Download size={14} /> Download {exportSize}px PNG
                      </button>
                    </div>
                  </>
                ) : exportTab === 'video' ? (
                  <>
                    <div className="export-row">
                      <span className="export-row-label">Resolution</span>
                      <div className="export-seg">
                        {[720, 1080].map((res) => {
                          const locked = !isPro && res === 1080;
                          return (
                            <button
                              key={res}
                              type="button"
                              className={`export-seg-btn tabular ${videoRes === res ? 'active' : ''}`}
                              onClick={() => {
                                if (locked) {
                                  setProModalOpen(true);
                                  return;
                                }
                                setVideoRes(res);
                              }}
                            >
                              {locked && <Lock size={10} className="lock-amber" />}
                              <span>{res}p</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="export-row">
                      <span className="export-row-label">Frame rate</span>
                      <div className="export-seg">
                        {[30, 60].map((fps) => {
                          const locked = !isPro && fps === 60;
                          return (
                            <button
                              key={fps}
                              type="button"
                              className={`export-seg-btn tabular ${videoFps === fps ? 'active' : ''}`}
                              onClick={() => {
                                if (locked) {
                                  setProModalOpen(true);
                                  return;
                                }
                                setVideoFps(fps);
                              }}
                            >
                              {locked && <Lock size={10} className="lock-amber" />}
                              <span>{fps} fps</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="export-row">
                      <span className="export-row-label">Duration</span>
                      <div className="export-seg">
                        {[3, 4, 6, 8].map((sec) => (
                          <button
                            key={sec}
                            type="button"
                            className={`export-seg-btn tabular ${videoDuration === sec ? 'active' : ''}`}
                            onClick={() => setVideoDuration(sec)}
                          >
                            {sec}s
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="export-meta-bar tabular">
                      {videoRes} × {videoRes} · {videoDuration}.0s · {videoFps} fps · WebM VP9
                    </div>

                    <div className="export-modal-actions">
                      <button
                        type="button"
                        className="btn-primary"
                        disabled={recordingPct !== null}
                        onClick={handleRecordVideo}
                      >
                        <Download size={14} />{' '}
                        {recordingPct !== null
                          ? `Rendering... ${recordingPct}%`
                          : `Download ${videoDuration}s WebM`}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="export-row">
                      <span className="export-row-label">Mesh Format</span>
                      <div className="export-seg">
                        {(['glb', 'obj', 'stl'] as Export3DFormat[]).map((fmt) => {
                          const locked = !isPro && fmt !== 'glb';
                          return (
                            <button
                              key={fmt}
                              type="button"
                              className={`export-seg-btn ${export3dFormat === fmt ? 'active' : ''}`}
                              onClick={() => {
                                if (locked) {
                                  setProModalOpen(true);
                                  return;
                                }
                                setExport3dFormat(fmt);
                              }}
                            >
                              {locked && <Lock size={10} className="lock-amber" />}
                              <span>{fmt.toUpperCase()}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="export-meta-bar">
                      {export3dFormat === 'glb'
                        ? 'Binary glTF (.glb) · PBR Material + Textures'
                        : export3dFormat === 'obj'
                        ? 'Wavefront (.obj) · Universal 3D Geometry'
                        : 'Binary STL (.stl) · 3D Printing Ready'}
                    </div>

                    <div className="export-modal-actions">
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={handleDownload3D}
                      >
                        <Download size={14} /> Download .{export3dFormat.toUpperCase()}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pro Unlock Modal */}
      {proModalOpen && (
        <div className="modal-backdrop" onClick={() => setProModalOpen(false)}>
          <div className="modal pro-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <h3>Luster3D Pro</h3>
                <p className="modal-sub">
                  Unlock watermark-free video, 4K PNG, Holo/Glass/Neon presets &amp; OBJ/STL.
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setProModalOpen(false)}
                aria-label="Close Pro modal"
              >
                <X size={15} />
              </button>
            </div>
            <ul className="pro-perks">
              <li>Watermark-free 1080p 60fps WebM Video exports</li>
              <li>2K &amp; 4K ultra-HD PNG exports</li>
              <li>Holo Iridescent, Crystal Glass &amp; Neon Glow materials</li>
              <li>Full OBJ &amp; 3D-Print STL mesh exports</li>
            </ul>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setProModalOpen(false)}
              >
                Keep Free
              </button>
              <button
                type="button"
                className="btn-primary full"
                onClick={() => {
                  setIsPro((p) => !p);
                  setProModalOpen(false);
                }}
              >
                <Crown size={14} /> {isPro ? 'Switch to Free Mode' : 'Unlock Pro (Demo)'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SVG Paste Modal */}
      {svgModalOpen && (
        <div className="modal-backdrop" onClick={() => setSvgModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Paste SVG Code</h3>
            <textarea
              value={svgDraft}
              onChange={(e) => setSvgDraft(e.target.value)}
              placeholder="<svg viewBox='0 0 24 24'>...</svg>"
            />
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setSvgModalOpen(false)}>
                Cancel
              </button>
              <button
                className="btn-primary"
                onClick={() => {
                  setActiveSampleId('');
                  setConfig((c) => ({ ...c, sourceType: 'svg', svgContent: svgDraft }));
                  setSvgModalOpen(false);
                }}
              >
                Convert to 3D
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
