import * as THREE from 'three';
import { EnvStyle } from './presets';

export type { ColorPreset } from './presets';

export type SceneEnvironment =
  | 'auto'
  | 'studio'
  | 'softbox'
  | 'contrast'
  | 'ring-light'
  | 'top-light'
  | 'daylight'
  | 'sunset'
  | 'dawn'
  | 'night'
  | 'shop'
  | 'woods'
  | 'loft'
  | 'city';

export const SCENE_ENVIRONMENTS: {
  id: SceneEnvironment;
  label: string;
  group: 'studio' | 'color';
  swatch: string;
}[] = [
  { id: 'auto', label: 'Auto', group: 'studio', swatch: 'linear-gradient(135deg,#e4e4e7,#71717a,#18181b)' },
  { id: 'studio', label: 'Studio', group: 'studio', swatch: 'linear-gradient(180deg,#ffffff,#3f3f46,#09090b)' },
  { id: 'softbox', label: 'Softbox', group: 'studio', swatch: 'linear-gradient(180deg,#f8fafc,#94a3b8,#334155)' },
  { id: 'contrast', label: 'Contrast', group: 'studio', swatch: 'linear-gradient(180deg,#ffffff,#09090b,#000000)' },
  { id: 'ring-light', label: 'Ring light', group: 'studio', swatch: 'radial-gradient(circle,#09090b 32%,#ffffff 44%,#09090b 58%)' },
  { id: 'top-light', label: 'Top light', group: 'studio', swatch: 'linear-gradient(180deg,#ffffff 0%,#27272a 38%,#09090b 100%)' },
  { id: 'daylight', label: 'Daylight', group: 'studio', swatch: 'linear-gradient(180deg,#f0f9ff,#bae6fd,#64748b)' },
  { id: 'shop', label: 'Shop', group: 'studio', swatch: 'linear-gradient(180deg,#ffffff,#cbd5e1,#475569)' },
  { id: 'loft', label: 'Loft', group: 'studio', swatch: 'linear-gradient(180deg,#fde68a,#78716c,#1c1917)' },
  { id: 'sunset', label: 'Sunset', group: 'color', swatch: 'linear-gradient(180deg,#fb923c,#1e293b,#38bdf8)' },
  { id: 'dawn', label: 'Dawn', group: 'color', swatch: 'linear-gradient(180deg,#fbcfe8,#818cf8,#1e1b4b)' },
  { id: 'night', label: 'Night', group: 'color', swatch: 'linear-gradient(180deg,#1e3a8a,#020617,#38bdf8)' },
  { id: 'woods', label: 'Woods', group: 'color', swatch: 'linear-gradient(180deg,#bef264,#15803d,#052e16)' },
  { id: 'city', label: 'City', group: 'color', swatch: 'linear-gradient(180deg,#22d3ee,#0f172a,#ec4899)' },
];

export type AnyEnvKey = EnvStyle | Exclude<SceneEnvironment, 'auto'>;

interface SoftboxRect {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  angle?: number;
}

interface EnvPalette {
  stops: [number, string][];
  softboxes: SoftboxRect[];
  lights: { x: number; y: number; rx: number; ry: number; color: string }[];
}

const ENV_PALETTES: Record<AnyEnvKey, EnvPalette> = {
  // 8 3dlogo.io Environments
  studio: {
    stops: [
      [0.0, '#ffffff'],
      [0.18, '#e5e9f0'],
      [0.36, '#2a2f3a'],
      [0.48, '#090b10'],
      [0.54, '#0d1017'],
      [0.64, '#d8dee9'],
      [0.82, '#3b4252'],
      [1.0, '#f8fafc'],
    ],
    softboxes: [
      { x: 0.28, y: 0.22, w: 0.34, h: 0.14, color: 'rgba(255,255,255,0.98)', angle: -0.15 },
      { x: 0.72, y: 0.26, w: 0.22, h: 0.1, color: 'rgba(255,255,255,0.92)', angle: 0.12 },
      { x: 0.5, y: 0.62, w: 0.55, h: 0.08, color: 'rgba(241,245,249,0.88)' },
      { x: 0.14, y: 0.5, w: 0.08, h: 0.34, color: 'rgba(255,255,255,0.85)' },
    ],
    lights: [
      { x: 0.35, y: 0.25, rx: 190, ry: 110, color: 'rgba(255,255,255,0.8)' },
      { x: 0.78, y: 0.42, rx: 140, ry: 150, color: 'rgba(226,232,240,0.65)' },
    ],
  },
  softbox: {
    stops: [
      [0.0, '#ffffff'],
      [0.25, '#e2e8f0'],
      [0.5, '#475569'],
      [0.75, '#cbd5e1'],
      [1.0, '#f8fafc'],
    ],
    softboxes: [
      { x: 0.32, y: 0.24, w: 0.48, h: 0.24, color: 'rgba(255,255,255,0.96)', angle: -0.08 },
      { x: 0.72, y: 0.32, w: 0.38, h: 0.22, color: 'rgba(241,245,249,0.9)', angle: 0.08 },
      { x: 0.5, y: 0.7, w: 0.7, h: 0.14, color: 'rgba(255,255,255,0.72)' },
    ],
    lights: [
      { x: 0.35, y: 0.28, rx: 280, ry: 180, color: 'rgba(255,255,255,0.85)' },
      { x: 0.72, y: 0.48, rx: 240, ry: 180, color: 'rgba(226,232,240,0.75)' },
    ],
  },
  contrast: {
    stops: [
      [0.0, '#09090b'],
      [0.28, '#020203'],
      [0.5, '#000000'],
      [0.74, '#09090b'],
      [1.0, '#18181b'],
    ],
    softboxes: [
      { x: 0.26, y: 0.18, w: 0.28, h: 0.05, color: 'rgba(255,255,255,1.0)', angle: -0.18 },
      { x: 0.76, y: 0.26, w: 0.2, h: 0.04, color: 'rgba(255,255,255,0.95)', angle: 0.16 },
      { x: 0.5, y: 0.78, w: 0.45, h: 0.03, color: 'rgba(244,244,245,0.85)' },
    ],
    lights: [
      { x: 0.26, y: 0.2, rx: 120, ry: 50, color: 'rgba(255,255,255,0.95)' },
    ],
  },
  'ring-light': {
    stops: [
      [0.0, '#09090b'],
      [0.35, '#111113'],
      [0.55, '#050507'],
      [1.0, '#18181b'],
    ],
    softboxes: [
      { x: 0.5, y: 0.3, w: 0.36, h: 0.06, color: 'rgba(255,255,255,1.0)' },
      { x: 0.5, y: 0.62, w: 0.36, h: 0.06, color: 'rgba(255,255,255,0.95)' },
      { x: 0.3, y: 0.46, w: 0.06, h: 0.28, color: 'rgba(255,255,255,0.95)' },
      { x: 0.7, y: 0.46, w: 0.06, h: 0.28, color: 'rgba(255,255,255,0.95)' },
    ],
    lights: [
      { x: 0.5, y: 0.46, rx: 210, ry: 210, color: 'rgba(255,255,255,0.65)' },
    ],
  },
  'top-light': {
    stops: [
      [0.0, '#ffffff'],
      [0.2, '#e4e4e7'],
      [0.42, '#18181b'],
      [0.65, '#09090b'],
      [1.0, '#09090b'],
    ],
    softboxes: [
      { x: 0.5, y: 0.14, w: 0.68, h: 0.16, color: 'rgba(255,255,255,1.0)' },
      { x: 0.5, y: 0.28, w: 0.42, h: 0.06, color: 'rgba(244,244,245,0.85)' },
    ],
    lights: [
      { x: 0.5, y: 0.16, rx: 280, ry: 120, color: 'rgba(255,255,255,0.92)' },
    ],
  },
  daylight: {
    stops: [
      [0.0, '#ffffff'],
      [0.22, '#e0f2fe'],
      [0.46, '#bae6fd'],
      [0.62, '#64748b'],
      [0.82, '#cbd5e1'],
      [1.0, '#f8fafc'],
    ],
    softboxes: [
      { x: 0.36, y: 0.2, w: 0.52, h: 0.2, color: 'rgba(255,255,255,0.96)', angle: -0.06 },
      { x: 0.72, y: 0.34, w: 0.32, h: 0.16, color: 'rgba(224,242,254,0.88)', angle: 0.1 },
      { x: 0.5, y: 0.72, w: 0.75, h: 0.12, color: 'rgba(241,245,249,0.72)' },
    ],
    lights: [
      { x: 0.4, y: 0.24, rx: 280, ry: 160, color: 'rgba(255,255,255,0.85)' },
      { x: 0.76, y: 0.46, rx: 200, ry: 150, color: 'rgba(186,230,253,0.72)' },
    ],
  },
  sunset: {
    stops: [
      [0.0, '#fff7ed'],
      [0.18, '#fb923c'],
      [0.36, '#9a3412'],
      [0.48, '#0f172a'],
      [0.56, '#1e293b'],
      [0.68, '#f59e0b'],
      [0.84, '#38bdf8'],
      [1.0, '#ffedd5'],
    ],
    softboxes: [
      { x: 0.3, y: 0.2, w: 0.38, h: 0.15, color: 'rgba(255,237,213,0.98)', angle: -0.12 },
      { x: 0.74, y: 0.28, w: 0.24, h: 0.11, color: 'rgba(125,211,252,0.95)', angle: 0.15 },
      { x: 0.48, y: 0.64, w: 0.52, h: 0.09, color: 'rgba(251,146,60,0.92)' },
    ],
    lights: [
      { x: 0.32, y: 0.24, rx: 210, ry: 130, color: 'rgba(253,186,116,0.9)' },
      { x: 0.78, y: 0.46, rx: 170, ry: 150, color: 'rgba(56,189,248,0.8)' },
    ],
  },
  dawn: {
    stops: [
      [0.0, '#fdf2f8'],
      [0.2, '#fbcfe8'],
      [0.38, '#818cf8'],
      [0.5, '#1e1b4b'],
      [0.64, '#c084fc'],
      [0.82, '#fed7aa'],
      [1.0, '#fff1f2'],
    ],
    softboxes: [
      { x: 0.3, y: 0.22, w: 0.36, h: 0.14, color: 'rgba(255,241,242,0.96)', angle: -0.12 },
      { x: 0.72, y: 0.28, w: 0.24, h: 0.12, color: 'rgba(199,210,254,0.9)', angle: 0.12 },
      { x: 0.5, y: 0.64, w: 0.52, h: 0.09, color: 'rgba(253,186,116,0.85)' },
    ],
    lights: [
      { x: 0.32, y: 0.26, rx: 210, ry: 130, color: 'rgba(251,207,232,0.85)' },
      { x: 0.78, y: 0.48, rx: 170, ry: 150, color: 'rgba(165,180,252,0.8)' },
    ],
  },
  night: {
    stops: [
      [0.0, '#bae6fd'],
      [0.14, '#1e3a8a'],
      [0.34, '#090d1f'],
      [0.5, '#02040a'],
      [0.68, '#0f172a'],
      [0.86, '#1d4ed8'],
      [1.0, '#090d1f'],
    ],
    softboxes: [
      { x: 0.28, y: 0.2, w: 0.26, h: 0.1, color: 'rgba(224,242,254,0.95)', angle: -0.14 },
      { x: 0.76, y: 0.28, w: 0.18, h: 0.08, color: 'rgba(56,189,248,0.88)', angle: 0.12 },
      { x: 0.14, y: 0.48, w: 0.07, h: 0.28, color: 'rgba(147,197,253,0.82)' },
    ],
    lights: [
      { x: 0.3, y: 0.24, rx: 160, ry: 100, color: 'rgba(125,211,252,0.7)' },
      { x: 0.78, y: 0.45, rx: 140, ry: 140, color: 'rgba(59,130,246,0.6)' },
    ],
  },
  shop: {
    stops: [
      [0.0, '#ffffff'],
      [0.22, '#f1f5f9'],
      [0.4, '#64748b'],
      [0.5, '#1e293b'],
      [0.62, '#cbd5e1'],
      [0.82, '#94a3b8'],
      [1.0, '#ffffff'],
    ],
    softboxes: [
      { x: 0.2, y: 0.18, w: 0.24, h: 0.07, color: 'rgba(255,255,255,0.98)' },
      { x: 0.5, y: 0.18, w: 0.24, h: 0.07, color: 'rgba(255,255,255,0.98)' },
      { x: 0.8, y: 0.18, w: 0.24, h: 0.07, color: 'rgba(255,255,255,0.98)' },
      { x: 0.5, y: 0.66, w: 0.65, h: 0.1, color: 'rgba(248,250,252,0.9)' },
    ],
    lights: [
      { x: 0.35, y: 0.26, rx: 240, ry: 140, color: 'rgba(255,255,255,0.85)' },
      { x: 0.75, y: 0.48, rx: 200, ry: 150, color: 'rgba(226,232,240,0.75)' },
    ],
  },
  woods: {
    stops: [
      [0.0, '#ecfccb'],
      [0.2, '#84cc16'],
      [0.4, '#15803d'],
      [0.52, '#052e16'],
      [0.68, '#166534'],
      [0.86, '#a3e635'],
      [1.0, '#fef9c3'],
    ],
    softboxes: [
      { x: 0.3, y: 0.22, w: 0.32, h: 0.13, color: 'rgba(254,249,195,0.94)', angle: -0.15 },
      { x: 0.72, y: 0.28, w: 0.22, h: 0.11, color: 'rgba(190,242,100,0.88)', angle: 0.12 },
      { x: 0.5, y: 0.64, w: 0.5, h: 0.08, color: 'rgba(74,222,128,0.82)' },
    ],
    lights: [
      { x: 0.32, y: 0.26, rx: 190, ry: 120, color: 'rgba(217,249,157,0.8)' },
      { x: 0.76, y: 0.46, rx: 160, ry: 150, color: 'rgba(34,197,94,0.7)' },
    ],
  },
  loft: {
    stops: [
      [0.0, '#fef3c7'],
      [0.2, '#e7e5e4'],
      [0.4, '#57534e'],
      [0.52, '#1c1917'],
      [0.66, '#a8a29e'],
      [0.84, '#fdba74'],
      [1.0, '#f5f5f4'],
    ],
    softboxes: [
      { x: 0.26, y: 0.28, w: 0.28, h: 0.28, color: 'rgba(241,245,249,0.95)' },
      { x: 0.74, y: 0.24, w: 0.18, h: 0.12, color: 'rgba(253,186,116,0.95)' },
      { x: 0.5, y: 0.66, w: 0.52, h: 0.08, color: 'rgba(214,211,209,0.82)' },
    ],
    lights: [
      { x: 0.28, y: 0.28, rx: 200, ry: 140, color: 'rgba(248,250,252,0.8)' },
      { x: 0.76, y: 0.38, rx: 160, ry: 130, color: 'rgba(251,146,60,0.78)' },
    ],
  },
  city: {
    stops: [
      [0.0, '#ecfeff'],
      [0.18, '#22d3ee'],
      [0.36, '#1e1b4b'],
      [0.5, '#050711'],
      [0.66, '#db2777'],
      [0.84, '#f59e0b'],
      [1.0, '#0f172a'],
    ],
    softboxes: [
      { x: 0.26, y: 0.22, w: 0.22, h: 0.12, color: 'rgba(34,211,238,0.98)', angle: -0.1 },
      { x: 0.74, y: 0.26, w: 0.24, h: 0.12, color: 'rgba(236,72,153,0.98)', angle: 0.12 },
      { x: 0.5, y: 0.64, w: 0.5, h: 0.08, color: 'rgba(251,191,36,0.9)' },
      { x: 0.14, y: 0.48, w: 0.08, h: 0.3, color: 'rgba(255,255,255,0.92)' },
    ],
    lights: [
      { x: 0.28, y: 0.25, rx: 180, ry: 120, color: 'rgba(34,211,238,0.85)' },
      { x: 0.76, y: 0.48, rx: 180, ry: 150, color: 'rgba(236,72,153,0.85)' },
    ],
  },

  // Material-specific aliases
  'studio-chrome': {
    stops: [
      [0.0, '#ffffff'],
      [0.18, '#e5e9f0'],
      [0.36, '#2a2f3a'],
      [0.48, '#090b10'],
      [0.54, '#0d1017'],
      [0.64, '#d8dee9'],
      [0.82, '#3b4252'],
      [1.0, '#f8fafc'],
    ],
    softboxes: [
      { x: 0.28, y: 0.22, w: 0.34, h: 0.14, color: 'rgba(255,255,255,0.98)', angle: -0.15 },
      { x: 0.72, y: 0.26, w: 0.22, h: 0.1, color: 'rgba(255,255,255,0.92)', angle: 0.12 },
      { x: 0.5, y: 0.62, w: 0.55, h: 0.08, color: 'rgba(241,245,249,0.88)' },
      { x: 0.14, y: 0.5, w: 0.08, h: 0.34, color: 'rgba(255,255,255,0.85)' },
    ],
    lights: [
      { x: 0.35, y: 0.25, rx: 190, ry: 110, color: 'rgba(255,255,255,0.8)' },
      { x: 0.78, y: 0.42, rx: 140, ry: 150, color: 'rgba(226,232,240,0.65)' },
    ],
  },
  'solar-gold': {
    stops: [
      [0.0, '#fff7ed'],
      [0.18, '#fbbf24'],
      [0.36, '#7c2d12'],
      [0.48, '#0f172a'],
      [0.56, '#1e293b'],
      [0.66, '#f59e0b'],
      [0.82, '#38bdf8'],
      [1.0, '#fef3c7'],
    ],
    softboxes: [
      { x: 0.3, y: 0.2, w: 0.36, h: 0.14, color: 'rgba(255,247,214,0.98)', angle: -0.12 },
      { x: 0.74, y: 0.28, w: 0.24, h: 0.11, color: 'rgba(125,211,252,0.95)', angle: 0.15 },
      { x: 0.48, y: 0.64, w: 0.52, h: 0.09, color: 'rgba(251,191,36,0.9)' },
      { x: 0.15, y: 0.48, w: 0.09, h: 0.32, color: 'rgba(255,255,255,0.88)' },
    ],
    lights: [
      { x: 0.32, y: 0.24, rx: 200, ry: 120, color: 'rgba(253,224,71,0.85)' },
      { x: 0.78, y: 0.45, rx: 160, ry: 150, color: 'rgba(56,189,248,0.75)' },
    ],
  },
  'crimson-studio': {
    stops: [
      [0.0, '#ffe4e6'],
      [0.2, '#f43f5e'],
      [0.38, '#4c0519'],
      [0.5, '#090205'],
      [0.64, '#be123c'],
      [0.8, '#fb7185'],
      [1.0, '#fff1f2'],
    ],
    softboxes: [
      { x: 0.28, y: 0.22, w: 0.34, h: 0.13, color: 'rgba(255,255,255,0.98)', angle: -0.14 },
      { x: 0.74, y: 0.28, w: 0.2, h: 0.12, color: 'rgba(56,189,248,0.85)', angle: 0.1 },
      { x: 0.5, y: 0.64, w: 0.52, h: 0.08, color: 'rgba(251,113,133,0.9)' },
      { x: 0.16, y: 0.5, w: 0.08, h: 0.3, color: 'rgba(254,205,211,0.9)' },
    ],
    lights: [
      { x: 0.3, y: 0.26, rx: 180, ry: 120, color: 'rgba(251,113,133,0.8)' },
      { x: 0.76, y: 0.42, rx: 150, ry: 160, color: 'rgba(34,211,238,0.65)' },
    ],
  },
  'obsidian-plum': {
    stops: [
      [0.0, '#fae8ff'],
      [0.2, '#a855f7'],
      [0.38, '#1e0b36'],
      [0.5, '#05020a'],
      [0.64, '#3b0764'],
      [0.82, '#e879f9'],
      [1.0, '#fdf4ff'],
    ],
    softboxes: [
      { x: 0.28, y: 0.2, w: 0.32, h: 0.13, color: 'rgba(255,255,255,0.98)', angle: -0.15 },
      { x: 0.74, y: 0.28, w: 0.22, h: 0.11, color: 'rgba(244,114,182,0.95)', angle: 0.12 },
      { x: 0.5, y: 0.64, w: 0.5, h: 0.08, color: 'rgba(192,132,252,0.9)' },
      { x: 0.15, y: 0.48, w: 0.08, h: 0.32, color: 'rgba(250,232,255,0.9)' },
    ],
    lights: [
      { x: 0.3, y: 0.26, rx: 180, ry: 120, color: 'rgba(244,114,182,0.8)' },
      { x: 0.78, y: 0.42, rx: 150, ry: 160, color: 'rgba(192,132,252,0.8)' },
    ],
  },
  'cobalt-studio': {
    stops: [
      [0.0, '#ffffff'],
      [0.18, '#60a5fa'],
      [0.36, '#1e3a8a'],
      [0.5, '#060c1f'],
      [0.64, '#2563eb'],
      [0.82, '#93c5fd'],
      [1.0, '#eff6ff'],
    ],
    softboxes: [
      { x: 0.28, y: 0.22, w: 0.35, h: 0.14, color: 'rgba(255,255,255,0.98)', angle: -0.14 },
      { x: 0.74, y: 0.26, w: 0.22, h: 0.11, color: 'rgba(125,211,252,0.95)', angle: 0.12 },
      { x: 0.5, y: 0.63, w: 0.54, h: 0.08, color: 'rgba(96,165,250,0.9)' },
      { x: 0.14, y: 0.5, w: 0.08, h: 0.34, color: 'rgba(224,242,254,0.9)' },
    ],
    lights: [
      { x: 0.32, y: 0.25, rx: 190, ry: 120, color: 'rgba(147,197,253,0.8)' },
      { x: 0.8, y: 0.42, rx: 150, ry: 160, color: 'rgba(56,189,248,0.75)' },
    ],
  },
  'holo-prism': {
    stops: [
      [0.0, '#ffffff'],
      [0.16, '#22d3ee'],
      [0.32, '#a855f7'],
      [0.48, '#09090b'],
      [0.62, '#ec4899'],
      [0.78, '#facc15'],
      [0.9, '#34d399'],
      [1.0, '#ffffff'],
    ],
    softboxes: [
      { x: 0.28, y: 0.2, w: 0.34, h: 0.13, color: 'rgba(255,255,255,0.98)', angle: -0.15 },
      { x: 0.74, y: 0.28, w: 0.24, h: 0.12, color: 'rgba(34,211,238,0.98)', angle: 0.14 },
      { x: 0.5, y: 0.64, w: 0.54, h: 0.08, color: 'rgba(236,72,153,0.92)' },
      { x: 0.14, y: 0.48, w: 0.08, h: 0.32, color: 'rgba(250,204,21,0.92)' },
    ],
    lights: [
      { x: 0.3, y: 0.24, rx: 190, ry: 120, color: 'rgba(34,211,238,0.85)' },
      { x: 0.78, y: 0.5, rx: 170, ry: 160, color: 'rgba(236,72,153,0.85)' },
    ],
  },
  'neon-dark': {
    stops: [
      [0.0, '#ecfeff'],
      [0.18, '#22d3ee'],
      [0.36, '#1e1b4b'],
      [0.5, '#040612'],
      [0.64, '#c026d3'],
      [0.82, '#22d3ee'],
      [1.0, '#ffffff'],
    ],
    softboxes: [
      { x: 0.28, y: 0.2, w: 0.34, h: 0.13, color: 'rgba(34,211,238,0.98)', angle: -0.15 },
      { x: 0.74, y: 0.28, w: 0.24, h: 0.12, color: 'rgba(236,72,153,0.98)', angle: 0.14 },
      { x: 0.5, y: 0.64, w: 0.54, h: 0.08, color: 'rgba(56,189,248,0.92)' },
      { x: 0.14, y: 0.48, w: 0.08, h: 0.32, color: 'rgba(255,255,255,0.95)' },
    ],
    lights: [
      { x: 0.3, y: 0.24, rx: 190, ry: 120, color: 'rgba(34,211,238,0.85)' },
      { x: 0.78, y: 0.5, rx: 170, ry: 160, color: 'rgba(236,72,153,0.85)' },
    ],
  },
  'soft-daylight': {
    stops: [
      [0.0, '#ffffff'],
      [0.25, '#f4f4f5'],
      [0.5, '#d4d4d8'],
      [0.75, '#e4e4e7'],
      [1.0, '#ffffff'],
    ],
    softboxes: [
      { x: 0.3, y: 0.22, w: 0.42, h: 0.18, color: 'rgba(255,255,255,0.95)', angle: -0.1 },
      { x: 0.72, y: 0.3, w: 0.28, h: 0.14, color: 'rgba(255,255,255,0.85)', angle: 0.1 },
      { x: 0.5, y: 0.66, w: 0.6, h: 0.12, color: 'rgba(244,244,245,0.85)' },
    ],
    lights: [
      { x: 0.35, y: 0.28, rx: 240, ry: 150, color: 'rgba(255,255,255,0.8)' },
      { x: 0.75, y: 0.5, rx: 200, ry: 160, color: 'rgba(228,228,231,0.7)' },
    ],
  },
  'warm-amber': {
    stops: [
      [0.0, '#fff7ed'],
      [0.2, '#fed7aa'],
      [0.42, '#431407'],
      [0.55, '#1c0a00'],
      [0.72, '#9a3412'],
      [0.88, '#fb923c'],
      [1.0, '#ffedd5'],
    ],
    softboxes: [
      { x: 0.3, y: 0.22, w: 0.35, h: 0.14, color: 'rgba(255,247,237,0.95)', angle: -0.12 },
      { x: 0.74, y: 0.28, w: 0.22, h: 0.12, color: 'rgba(253,186,116,0.9)', angle: 0.12 },
      { x: 0.5, y: 0.64, w: 0.5, h: 0.09, color: 'rgba(251,146,60,0.85)' },
    ],
    lights: [
      { x: 0.32, y: 0.26, rx: 200, ry: 120, color: 'rgba(254,215,170,0.8)' },
      { x: 0.78, y: 0.45, rx: 160, ry: 150, color: 'rgba(251,146,60,0.7)' },
    ],
  },
};

export function createLiquidChromeEnvironment(
  renderer: THREE.WebGLRenderer,
  envStyle: AnyEnvKey = 'studio',
  rotationY = 0
): THREE.Texture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const palette = ENV_PALETTES[envStyle] ?? ENV_PALETTES.studio;
  const vGrad = ctx.createLinearGradient(0, 0, 0, h);
  for (const [stop, color] of palette.stops) {
    vGrad.addColorStop(stop, color);
  }
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, w, h);

  const shiftX = ((rotationY / (Math.PI * 2)) % 1) * w;

  const drawSoftbox = (sb: SoftboxRect, offsetPx: number) => {
    const cx = ((sb.x * w + shiftX) % w + w) % w + offsetPx;
    const cy = sb.y * h;
    const bw = sb.w * w;
    const bh = sb.h * h;
    const r = Math.min(bw, bh) * 0.28;

    ctx.save();
    ctx.translate(cx, cy);
    if (sb.angle) ctx.rotate(sb.angle);
    ctx.shadowColor = sb.color;
    ctx.shadowBlur = 18;
    ctx.fillStyle = sb.color;
    ctx.beginPath();
    ctx.roundRect(-bw / 2, -bh / 2, bw, bh, r);
    ctx.fill();
    ctx.restore();
  };

  for (const sb of palette.softboxes) {
    drawSoftbox(sb, 0);
    drawSoftbox(sb, -w);
    drawSoftbox(sb, w);
  }

  const addSoftLight = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    inner: string,
    outer = 'rgba(255,255,255,0)'
  ) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, inner);
    g.addColorStop(0.5, inner.replace(/[\d.]+\)$/, '0.4)'));
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const wrapDraw = (x: number, y: number, rx: number, ry: number, inner: string) => {
    const px = ((x + shiftX) % w + w) % w;
    addSoftLight(px, y, rx, ry, inner);
    if (px - rx < 0) addSoftLight(px + w, y, rx, ry, inner);
    if (px + rx > w) addSoftLight(px - w, y, rx, ry, inner);
  };

  for (const l of palette.lights) {
    wrapDraw(w * l.x, h * l.y, l.rx, l.ry, l.color);
  }

  const equirectTex = new THREE.CanvasTexture(canvas);
  equirectTex.mapping = THREE.EquirectangularReflectionMapping;
  equirectTex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const rt = pmrem.fromEquirectangular(equirectTex);

  equirectTex.dispose();
  pmrem.dispose();

  return rt.texture;
}
