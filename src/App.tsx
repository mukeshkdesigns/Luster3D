import React, { useEffect, useMemo, useRef, useState } from 'react';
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
} from 'lucide-react';
import {
  ChromeViewport,
  ChromeViewportHandle,
  CameraPreset,
  StudioConfig,
  MotionMode,
  Export3DFormat,
} from './components/ChromeViewport';
import { SAMPLE_ICONS, SampleIcon, getIconBySlug } from './engine/sampleIcons';
import { updateIconSeo, updateDirectorySeo } from './engine/seo';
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

const BG_SWATCHES = [
  '#ffffff',
  '#f4f4f5',
  '#212121',
  '#07080b',
  '#0f172a',
  '#1e1b4b',
  '#3b0764',
  '#042f2e',
  '#2b020c',
];

const DEFAULT_CONFIG: StudioConfig = {
  sourceType: 'svg',
  svgContent: SAMPLE_ICONS[0].svg,
  imageUrl: '',
  colorPreset: 'copper',
  envMode: 'auto',
  depth: 0.16,
  bevel: 0.1,
  envRotation: (45 * Math.PI) / 180,
  shine: 0.34,
  invertMask: false,
  bgMode: 'dark',
  bgColor: '#212121',
  autoRotate: false,
  motionMode: 'orbit',
  motionSpeed: 1.0,
  motionPlaying: true,
};

const MOTION_PRESETS: { id: MotionMode; label: string }[] = [
  { id: 'orbit', label: 'Orbit' },
  { id: 'spin', label: 'Spin' },
  { id: 'tumble', label: 'Tumble' },
  { id: 'reveal', label: 'Reveal' },
  { id: 'pulse', label: 'Pulse' },
];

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
  const iconMatch = path.match(/^\/icon\/([^/]+)\/?$/);
  if (iconMatch) {
    const found = getIconBySlug(iconMatch[1]);
    if (found) return { nav: 'studio' as const, icon: found };
  }
  if (path === '/icons' || path === '/icons/') {
    return { nav: 'icons' as const, icon: SAMPLE_ICONS[0] };
  }
  return { nav: 'studio' as const, icon: SAMPLE_ICONS[0] };
}

export function App() {
  const initialRoute = useMemo(() => getInitialRoute(), []);
  const viewportRef = useRef<ChromeViewportHandle>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoPreviewRef = useRef<HTMLCanvasElement>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | PresetCategory>('All');
  const [iconFilter, setIconFilter] = useState<'All' | 'Brand' | 'UI'>('All');
  const [iconSubFilter, setIconSubFilter] = useState<string>('all');
  const [iconSort, setIconSort] = useState<'default' | 'az'>('default');
  const [gridCols, setGridCols] = useState<2 | 3 | 4>(4);
  const [activeNav, setActiveNav] = useState<'studio' | 'icons'>(initialRoute.nav);
  const [isPro, setIsPro] = useState(false);
  const [proModalOpen, setProModalOpen] = useState(false);

  const [openSections, setOpenSections] = useState({
    presets: true,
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

  const [config, setConfig] = useState<StudioConfig>({
    ...DEFAULT_CONFIG,
    svgContent: initialRoute.icon.svg,
  });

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
      }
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

  const filteredPresets = useMemo(() => {
    if (activeCategory === 'All') return MATERIAL_PRESETS;
    return MATERIAL_PRESETS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeSampleIcon = useMemo(
    () => SAMPLE_ICONS.find((s) => s.id === activeSampleId) ?? null,
    [activeSampleId]
  );

  const activeSampleName = activeSampleIcon?.name ?? 'Custom Icon';
  const activeColorLabel = getPresetById(config.colorPreset).label;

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

  // Update Google SEO meta tags & JSON-LD structured data per page / filter
  useEffect(() => {
    if (activeNav === 'icons') {
      updateDirectorySeo(directoryMeta, filteredSamples);
    } else {
      updateIconSeo(activeSampleIcon, activeColorLabel);
    }
  }, [activeNav, directoryMeta, filteredSamples, activeSampleIcon, activeColorLabel]);

  // Handle browser Back/Forward navigation for /icon/<slug> and /icons
  useEffect(() => {
    const onPopState = () => {
      const r = getInitialRoute();
      setActiveNav(r.nav);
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
    setActiveNav('studio');
    setConfig((c) => ({
      ...c,
      sourceType: 'svg',
      svgContent: item.svg,
    }));
    const targetUrl = `${BASE_PATH}/icon/${item.slug}`;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
  };

  const handleFile = (file: File) => {
    const ext = file.name.toLowerCase();
    if (ext.endsWith('.svg') || file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || '');
        setActiveSampleId('');
        setConfig((c) => ({ ...c, sourceType: 'svg', svgContent: text }));
      };
      reader.readAsText(file);
    } else if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setActiveSampleId('');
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
    setConfig((c) => ({
      ...DEFAULT_CONFIG,
      sourceType: c.sourceType,
      svgContent: c.svgContent,
      imageUrl: c.imageUrl,
    }));
    setActivePreset('hero');
    viewportRef.current?.setCameraPreset('hero');
  };

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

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
      {/* Left Collapsible Catalog Sidebar (Full 100vh, shifts Header + Logo) */}
      <aside
        className={`left-rail ${leftCollapsed ? 'collapsed' : ''}`}
        aria-label="Icon Catalog"
      >
          <div className="rail-top">
            {!leftCollapsed ? (
              <>
                <div className="search-box">
                  <Search size={13} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search icons..."
                  />
                </div>
                <button
                  className="icon-btn"
                  onClick={() => setLeftCollapsed(true)}
                  title="Collapse (Ctrl+B)"
                >
                  <PanelLeftClose size={15} />
                </button>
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
            accept=".svg,.png,.jpg,.jpeg,.webp,image/*"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />

          <div className="rail-scroll">
            {activeNav === 'icons' && leftCollapsed ? (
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
                  <div className="section-kicker">
                    <span>Sample Icons</span>
                    <span className="tabular">{filteredSamples.length}</span>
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
                        onClick={() => selectIconPage(item)}
                      >
                        <span
                          className="rail-collapsed-svg"
                          dangerouslySetInnerHTML={{ __html: item.svg }}
                        />
                      </button>
                    );
                  })
                ) : (
                  <div className="sample-tile-grid">
                    {filteredSamples.map((item) => {
                      const isActive = activeSampleId === item.id;
                      return (
                        <button
                          key={item.id}
                          className={`sample-tile ${isActive ? 'active' : ''}`}
                          onClick={() => selectIconPage(item)}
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
                )}
              </>
            )}
          </div>
        </aside>

      {/* Main Column: Top Header + Workspace Body (shifts smoothly with Left Sidebar) */}
      <div className="main-shell">
        <header className="top-nav">
          <div className="nav-left">
            <a
              href="#studio"
              className="brand-link"
              onClick={(e) => {
                e.preventDefault();
                setActiveNav('studio');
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
                className={`nav-pill ${activeNav === 'studio' ? 'active' : ''}`}
                onClick={() => setActiveNav('studio')}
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

        <div className="hero-strip">
          <div className="hero-info-left">
            <div className="hero-title-row">
              <h1>
                {activeNav === 'icons'
                  ? directoryMeta.title
                  : activeSampleIcon
                    ? `${activeSampleIcon.name} 3D Icon`
                    : '3D Icon Studio'}{' '}
                for <span className="hero-serif">Luster</span> Designers
              </h1>
            </div>
            <p className="hero-sub">
              {activeNav === 'icons'
                ? directoryMeta.description
                : activeSampleIcon
                  ? activeSampleIcon.description
                  : 'Convert any flat SVG or PNG into a high-contrast metallic, anodized, or iridescent 3D mark.'}
            </p>
          </div>

          {!isPro && (
            <div className="cw-hero-ad-slot" aria-label="Advertisement">
              <div className="cw-hero-ad-dev-box">
                <span className="cw-hero-ad-title">Ad Space · 728×90 Leaderboard</span>
                <span className="cw-hero-ad-sub">
                  Standard 728×90 desktop · adaptive on smaller screens
                </span>
              </div>
            </div>
          )}
        </div>

        {activeNav === 'icons' ? (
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
          </div>
        ) : (
        <div className="studio-body">
          {/* Center Workspace */}
        <main className="center-stage">

          <div
            className={`canvas-stage ${
              config.bgMode === 'transparent' ? 'bg-transparent' : ''
            }`}
            style={
              config.bgMode !== 'transparent'
                ? { backgroundColor: config.bgColor }
                : undefined
            }
          >
            <ChromeViewport
              ref={viewportRef}
              config={{
                ...config,
                motionPlaying: exportModalOpen
                  ? exportTab === 'video'
                  : config.motionPlaying,
              }}
            />
            {dragOver && (
              <div className="drop-overlay">
                <Upload size={32} />
                <span>Drop SVG or PNG icon to convert</span>
              </div>
            )}
          </div>

          {/* Bottom Canvas Action Bar */}
          <div className="canvas-action-bar">
            <div className="action-bar-left">
              <button
                type="button"
                className="canvas-upload-btn"
                onClick={() => fileInputRef.current?.click()}
                title="Upload SVG or PNG icon"
              >
                <Upload size={13} />
                <span>Upload SVG / PNG</span>
              </button>
              <button
                type="button"
                className="canvas-upload-icon-btn"
                onClick={() => {
                  setSvgDraft(config.svgContent);
                  setSvgModalOpen(true);
                }}
                title="Paste SVG code"
              >
                <Code2 size={13} />
              </button>
              <span className="action-bar-sep" />
              <span>{activeSampleName}</span>
              <span className="action-bar-muted">· {activeColorLabel}</span>
            </div>

            <div className="action-bar-right">
              <button
                className="icon-btn"
                onClick={handleReset}
                title="Reset controls & camera"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>
        </main>

        {/* Right Inspector Panel */}
        <aside className="inspector-rail" aria-label="Material & Geometry Inspector">
          <div className="inspector-header">
            <h2>Controls</h2>
          </div>

          <div className="inspector-scroll">
            {/* Accordion 1: Color Presets */}
            <div className="acc-section">
              <div className="sticky-presets-head">
                <button
                  className="acc-trigger"
                  onClick={() => toggleSection('presets')}
                >
                  <span className="acc-title">Color Presets</span>
                  <span className="acc-meta">
                    <span>{activeColorLabel}</span>
                    {openSections.presets ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </span>
                </button>
                {openSections.presets && (
                  <div className="cat-scroll">
                    <button
                      className={`cat-chip ${activeCategory === 'All' ? 'active' : ''}`}
                      onClick={() => setActiveCategory('All')}
                    >
                      All ({MATERIAL_PRESETS.length})
                    </button>
                    {PRESET_CATEGORIES.map((cat) => {
                      const lockedCat = !isPro && PRO_CATEGORIES.has(cat);
                      return (
                        <button
                          key={cat}
                          className={`cat-chip ${activeCategory === cat ? 'active' : ''}`}
                          onClick={() => setActiveCategory(cat)}
                        >
                          <span>{cat}</span>
                          {lockedCat && <Lock size={10} className="lock-amber" />}
                        </button>
                      );
                    })}
                  </div>
                )}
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
                            setConfig((c) => ({
                              ...c,
                              colorPreset: cp.id,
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
                </div>
              )}
            </div>

            {/* Accordion 2: Subject Angle */}
            <div className="acc-section">
              <button
                className="acc-trigger"
                onClick={() => toggleSection('angle')}
              >
                <span className="acc-title">Angle</span>
                <span className="acc-meta">
                  <span>
                    {
                      (
                        {
                          hero: 'Hero 3D',
                          heroLeft: 'Left',
                          tilt: 'Tilt',
                          iso: 'Iso',
                          front: 'Front',
                        } as Record<CameraPreset, string>
                      )[activePreset]
                    }
                  </span>
                  {openSections.angle ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </span>
              </button>
              {openSections.angle && (
                <div className="acc-body">
                  <div className="camera-angle-grid">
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
                        className={`angle-card ${activePreset === p.id ? 'active' : ''}`}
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
                </div>
              )}
            </div>

            {/* Accordion 3: Environment & Lighting */}
            <div className="acc-section">
              <button
                className="acc-trigger"
                onClick={() => toggleSection('lighting')}
              >
                <span className="acc-title">Environment &amp; Lighting</span>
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
                  <div className="env-grid">
                    {SCENE_ENVIRONMENTS.map((env) => (
                      <button
                        key={env.id}
                        className={`env-pill ${config.envMode === env.id ? 'active' : ''}`}
                        onClick={() => setConfig((c) => ({ ...c, envMode: env.id }))}
                      >
                        <span className="env-dot" style={{ background: env.swatch }} />
                        <span>{env.label}</span>
                      </button>
                    ))}
                  </div>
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
                    label="Neon Glow / Shine"
                    valueDisplay={config.shine.toFixed(2)}
                    value={config.shine}
                    min={0}
                    max={1.0}
                    step={0.02}
                    onChange={(val) => setConfig((c) => ({ ...c, shine: val }))}
                  />
                  <div className="segmented-block">
                    <span className="segmented-label">Invert icon mask</span>
                    <div className="segmented-control" role="group" aria-label="Invert icon mask">
                      <button
                        type="button"
                        className={`segmented-opt ${!config.invertMask ? 'active' : ''}`}
                        onClick={() => setConfig((c) => ({ ...c, invertMask: false }))}
                      >
                        Off
                      </button>
                      <button
                        type="button"
                        className={`segmented-opt ${config.invertMask ? 'active' : ''}`}
                        onClick={() => setConfig((c) => ({ ...c, invertMask: true }))}
                      >
                        On
                      </button>
                    </div>
                  </div>
                  <div className="bg-picker-block">
                    <div className="bg-picker-head">
                      <span>Background</span>
                      <span className="tabular">
                        {config.bgMode === 'transparent'
                          ? 'Transparent'
                          : config.bgColor.toUpperCase()}
                      </span>
                    </div>
                    <div className="bg-swatch-row">
                      <button
                        type="button"
                        title="Transparent Background"
                        className={`bg-swatch-btn bg-swatch-transparent ${
                          config.bgMode === 'transparent' ? 'active' : ''
                        }`}
                        onClick={() =>
                          setConfig((c) => ({ ...c, bgMode: 'transparent' }))
                        }
                      />
                      {BG_SWATCHES.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          title={hex.toUpperCase()}
                          className={`bg-swatch-btn ${
                            config.bgMode !== 'transparent' &&
                            config.bgColor.toLowerCase() === hex
                              ? 'active'
                              : ''
                          }`}
                          style={{ background: hex }}
                          onClick={() =>
                            setConfig((c) => ({
                              ...c,
                              bgMode: hex === '#ffffff' || hex === '#f4f4f5' ? 'white' : 'dark',
                              bgColor: hex,
                            }))
                          }
                        />
                      ))}
                      <label className="bg-custom-picker" title="Custom background color">
                        <input
                          type="color"
                          value={config.bgColor}
                          onChange={(e) =>
                            setConfig((c) => ({
                              ...c,
                              bgMode: 'dark',
                              bgColor: e.target.value,
                            }))
                          }
                        />
                      </label>
                    </div>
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
                </div>
              )}
            </div>

            {/* Accordion 4: Motion (Bottom) */}
            <div className="acc-section">
              <button
                className="acc-trigger"
                onClick={() => toggleSection('motion')}
              >
                <span className="acc-title">Motion</span>
                <span className="acc-meta tabular">
                  <span>
                    {config.motionPlaying
                      ? `${MOTION_PRESETS.find((m) => m.id === config.motionMode)?.label ?? 'Orbit'} · ${config.motionSpeed.toFixed(1)}×`
                      : 'Paused'}
                  </span>
                  {openSections.motion ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </span>
              </button>
              {openSections.motion && (
                <div className="acc-body">
                  <div className="motion-grid">
                    {MOTION_PRESETS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        title={m.label}
                        className={`angle-card ${
                          config.motionMode === m.id && config.motionPlaying ? 'active' : ''
                        }`}
                        onClick={() =>
                          setConfig((c) => ({
                            ...c,
                            motionMode: m.id,
                            motionPlaying:
                              c.motionMode === m.id ? !c.motionPlaying : true,
                          }))
                        }
                      >
                        <span
                          className={`motion-mini motion-mini-${m.id}`}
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
        </div>
        )}
      </div>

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
