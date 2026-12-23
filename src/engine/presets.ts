export type EnvStyle =
  | 'studio-chrome'
  | 'solar-gold'
  | 'crimson-studio'
  | 'obsidian-plum'
  | 'cobalt-studio'
  | 'holo-prism'
  | 'neon-dark'
  | 'soft-daylight'
  | 'warm-amber';

export type TextureKind =
  | 'none'
  | 'brushed'
  | 'damaged'
  | 'corrugated'
  | 'panel'
  | 'carbon'
  | 'forged-carbon'
  | 'wood'
  | 'marble'
  | 'terrazzo'
  | 'concrete'
  | 'holo-prism'
  | 'oil-slick';

export interface PresetDefinition {
  id: string;
  label: string;
  category: PresetCategory;
  swatch: string;
  env: EnvStyle;
  color: string;
  gradientTo?: string;
  metalness: number;
  roughness: number;
  clearcoat?: number;
  clearcoatRoughness?: number;
  iridescence?: number;
  iridescenceIOR?: number;
  iridescenceThicknessRange?: [number, number];
  envMapIntensity?: number;
  emissive?: string;
  emissiveIntensity?: number;
  transmission?: number;
  ior?: number;
  thickness?: number;
  attenuationColor?: string;
  sheen?: number;
  sheenColor?: string;
  sheenRoughness?: number;
  texture?: TextureKind;
  bumpScale?: number;
}

export const PRESET_CATEGORIES = [
  'Trending Effects',
  'Forged Chrome',
  'Solar Gold',
  'Cosmic Gradient',
  'Galactic Patterns',
  'Holo Iridescent',
  'Precious Metals',
  'Anodized Metal',
  'Crystal Glass',
  'Glossy Plastic',
  'Hard Enamel',
  'Soft Clay',
  'Neon Glow',
  'Velvet',
  'Carbon',
  'Natural Wood',
  'Stone & Marble',
] as const;

export type PresetCategory = (typeof PRESET_CATEGORIES)[number];

export const MATERIAL_PRESETS: PresetDefinition[] = [
  // 0. Trending Effects (12 viral SEO-targeted 3D finishes)
  { id: 'liquid-glass', label: 'Liquid Glass', category: 'Trending Effects', swatch: 'linear-gradient(135deg,#ffffff,#e0f2fe,#93c5fd)', env: 'studio-chrome', color: '#f8fafc', metalness: 0.05, roughness: 0.04, transmission: 0.92, ior: 1.48, thickness: 1.2, clearcoat: 1.0, clearcoatRoughness: 0.02, envMapIntensity: 1.9 },
  { id: 'prism-edge', label: 'Prism Edge', category: 'Trending Effects', swatch: 'linear-gradient(135deg,#09090b,#06b6d4,#f97316,#ec4899)', env: 'neon-dark', color: '#0f172a', metalness: 0.25, roughness: 0.06, transmission: 0.35, ior: 1.85, thickness: 1.1, iridescence: 1.0, iridescenceIOR: 1.45, emissive: '#0ea5e9', emissiveIntensity: 0.32, clearcoat: 1.0, texture: 'holo-prism', bumpScale: 0.004, envMapIntensity: 2.1 },
  { id: 'frosted-rainbow', label: 'Frosted Rainbow', category: 'Trending Effects', swatch: 'linear-gradient(135deg,#fda4af,#fde047,#67e8f9,#c084fc)', env: 'holo-prism', color: '#ffffff', metalness: 0.12, roughness: 0.22, transmission: 0.32, ior: 1.52, thickness: 1.0, iridescence: 1.0, iridescenceIOR: 1.38, clearcoat: 0.85, texture: 'holo-prism', envMapIntensity: 1.85 },
  { id: 'obsidian-rim', label: 'Obsidian Rim', category: 'Trending Effects', swatch: 'linear-gradient(135deg,#18181b,#27272a,#f97316)', env: 'warm-amber', color: '#18181b', metalness: 0.45, roughness: 0.36, emissive: '#ff5a00', emissiveIntensity: 0.95, clearcoat: 0.85, envMapIntensity: 1.5 },
  { id: 'purple-aura', label: 'Purple Aura', category: 'Trending Effects', swatch: 'linear-gradient(135deg,#1e1b4b,#6d28d9,#e879f9)', env: 'neon-dark', color: '#2e1065', metalness: 0.25, roughness: 0.22, emissive: '#a855f7', emissiveIntensity: 1.1, clearcoat: 0.9, envMapIntensity: 1.6 },
  { id: 'solar-eclipse', label: 'Solar Eclipse', category: 'Trending Effects', swatch: 'linear-gradient(135deg,#fb923c,#38bdf8,#c084fc,#09090b)', env: 'warm-amber', color: '#1e1b4b', metalness: 0.35, roughness: 0.28, emissive: '#f97316', emissiveIntensity: 0.85, iridescence: 0.85, clearcoat: 0.9, envMapIntensity: 1.75 },
  { id: 'cyber-frosted', label: 'Cyber Frosted', category: 'Trending Effects', swatch: 'linear-gradient(135deg,#60a5fa,#818cf8,#c084fc)', env: 'holo-prism', color: '#93c5fd', metalness: 0.18, roughness: 0.24, transmission: 0.35, ior: 1.45, thickness: 0.95, iridescence: 0.65, clearcoat: 0.75, texture: 'cosmic-indigo' as any, envMapIntensity: 1.75 },
  { id: 'glossy-jelly', label: 'Glossy Jelly', category: 'Trending Effects', swatch: 'linear-gradient(135deg,#0284c7,#38bdf8,#e0f2fe)', env: 'studio-chrome', color: '#2563eb', metalness: 0.05, roughness: 0.08, transmission: 0.35, ior: 1.42, clearcoat: 1.0, clearcoatRoughness: 0.03, envMapIntensity: 1.6 },
  { id: 'soft-clay-blue', label: 'Soft Clay', category: 'Trending Effects', swatch: 'linear-gradient(135deg,#60a5fa,#3b82f6,#1d4ed8)', env: 'studio-chrome', color: '#3b82f6', metalness: 0.0, roughness: 0.78, clearcoat: 0.08, envMapIntensity: 0.95 },
  { id: 'matte-pastel', label: 'Matte Pastel', category: 'Trending Effects', swatch: 'linear-gradient(135deg,#fbcfe8,#ddd6fe,#bfdbfe)', env: 'studio-chrome', color: '#c4b5fd', metalness: 0.0, roughness: 0.72, sheen: 0.4, sheenColor: '#ffffff', envMapIntensity: 0.95 },
  { id: 'satin-ceramic', label: 'Satin Ceramic', category: 'Trending Effects', swatch: 'linear-gradient(135deg,#ffffff,#e2e8f0,#94a3b8)', env: 'studio-chrome', color: '#f1f5f9', metalness: 0.02, roughness: 0.22, clearcoat: 0.85, clearcoatRoughness: 0.08, envMapIntensity: 1.35 },
  { id: 'chrome-liquid', label: 'Chrome Liquid', category: 'Trending Effects', swatch: 'linear-gradient(135deg,#ffffff,#cbd5e1,#0f172a)', env: 'studio-chrome', color: '#ffffff', metalness: 1.0, roughness: 0.02, clearcoat: 0.85, clearcoatRoughness: 0.02, envMapIntensity: 1.95 },

  // 1. Forged Chrome (8)
  { id: 'chrome-clean', label: 'Chrome Clean', category: 'Forged Chrome', swatch: 'linear-gradient(135deg,#fff,#9ca3af,#111827)', env: 'studio-chrome', color: '#ffffff', metalness: 1.0, roughness: 0.05, clearcoat: 0.45, clearcoatRoughness: 0.04, envMapIntensity: 1.7 },
  { id: 'rough-chrome', label: 'Rough Chrome', category: 'Forged Chrome', swatch: 'linear-gradient(135deg,#e5e7eb,#6b7280,#374151)', env: 'studio-chrome', color: '#e5e7eb', metalness: 0.96, roughness: 0.28, envMapIntensity: 1.4 },
  { id: 'liquid-mercury', label: 'Liquid Mercury', category: 'Forged Chrome', swatch: 'linear-gradient(135deg,#f8fafc,#94a3b8,#0f172a)', env: 'studio-chrome', color: '#f8fafc', metalness: 1.0, roughness: 0.03, clearcoat: 0.7, clearcoatRoughness: 0.02, envMapIntensity: 1.85 },
  { id: 'brushed-steel', label: 'Brushed Steel', category: 'Forged Chrome', swatch: 'linear-gradient(135deg,#d1d5db,#6b7280,#1f2937)', env: 'studio-chrome', color: '#d4d8df', metalness: 0.95, roughness: 0.24, texture: 'brushed', bumpScale: 0.015, envMapIntensity: 1.45 },
  { id: 'damaged-metal', label: 'Damaged Metal', category: 'Forged Chrome', swatch: 'linear-gradient(135deg,#9ca3af,#4b5563,#111827)', env: 'studio-chrome', color: '#aeb4be', metalness: 0.92, roughness: 0.34, texture: 'damaged', bumpScale: 0.028, envMapIntensity: 1.35 },
  { id: 'corrugated-steel', label: 'Corrugated Steel', category: 'Forged Chrome', swatch: 'repeating-linear-gradient(90deg,#d1d5db 0 4px,#4b5563 4px 8px)', env: 'studio-chrome', color: '#cbd5e1', metalness: 0.95, roughness: 0.22, texture: 'corrugated', bumpScale: 0.035, envMapIntensity: 1.5 },
  { id: 'metal-plates', label: 'Metal Plates', category: 'Forged Chrome', swatch: 'linear-gradient(135deg,#cbd5e1,#64748b,#1e293b)', env: 'studio-chrome', color: '#cbd5e1', metalness: 0.94, roughness: 0.2, texture: 'panel', bumpScale: 0.025, envMapIntensity: 1.5 },
  { id: 'black-nickel', label: 'Black Nickel', category: 'Forged Chrome', swatch: 'linear-gradient(135deg,#52525b,#18181b,#09090b)', env: 'studio-chrome', color: '#27272a', metalness: 0.96, roughness: 0.14, clearcoat: 0.5, envMapIntensity: 1.65 },

  // 2. Solar Gold (5)
  { id: 'gold-clean', label: 'Gold Clean', category: 'Solar Gold', swatch: 'linear-gradient(135deg,#fef08a,#eab308,#713f12)', env: 'solar-gold', color: '#ffd166', metalness: 1.0, roughness: 0.07, clearcoat: 0.5, clearcoatRoughness: 0.05, envMapIntensity: 1.7 },
  { id: 'rough-gold', label: 'Rough Gold', category: 'Solar Gold', swatch: 'linear-gradient(135deg,#fde047,#ca8a04,#854d0e)', env: 'solar-gold', color: '#eab308', metalness: 0.96, roughness: 0.28, envMapIntensity: 1.45 },
  { id: 'damaged-gold', label: 'Damaged Gold', category: 'Solar Gold', swatch: 'linear-gradient(135deg,#facc15,#a16207,#422006)', env: 'solar-gold', color: '#d4a017', metalness: 0.94, roughness: 0.32, texture: 'damaged', bumpScale: 0.026, envMapIntensity: 1.4 },
  { id: 'brushed-gold', label: 'Brushed Gold', category: 'Solar Gold', swatch: 'linear-gradient(135deg,#fef08a,#d97706,#78350f)', env: 'solar-gold', color: '#f6c445', metalness: 0.96, roughness: 0.22, texture: 'brushed', bumpScale: 0.015, envMapIntensity: 1.5 },
  { id: 'antique-gold', label: 'Antique Gold', category: 'Solar Gold', swatch: 'linear-gradient(135deg,#d97706,#78350f,#291507)', env: 'warm-amber', color: '#b47b2b', metalness: 0.9, roughness: 0.36, texture: 'damaged', bumpScale: 0.018, envMapIntensity: 1.35 },

  // 3. Cosmic Gradient (6)
  { id: 'violet-fade', label: 'Violet Fade', category: 'Cosmic Gradient', swatch: 'linear-gradient(180deg,#09090b,#7c3aed,#ddd6fe)', env: 'obsidian-plum', color: '#7c3aed', gradientTo: '#0f0720', metalness: 0.92, roughness: 0.12, clearcoat: 0.75, envMapIntensity: 1.65 },
  { id: 'teal-fade', label: 'Teal Fade', category: 'Cosmic Gradient', swatch: 'linear-gradient(180deg,#042f2e,#14b8a6,#99f6e4)', env: 'cobalt-studio', color: '#14b8a6', gradientTo: '#042f2e', metalness: 0.9, roughness: 0.12, clearcoat: 0.75, envMapIntensity: 1.6 },
  { id: 'crimson-fade', label: 'Crimson Fade', category: 'Cosmic Gradient', swatch: 'linear-gradient(180deg,#1f0409,#e11d48,#fda4af)', env: 'crimson-studio', color: '#e11d48', gradientTo: '#24030c', metalness: 0.9, roughness: 0.12, clearcoat: 0.75, envMapIntensity: 1.6 },
  { id: 'amber-fade', label: 'Amber Fade', category: 'Cosmic Gradient', swatch: 'linear-gradient(180deg,#271102,#f59e0b,#fde68a)', env: 'solar-gold', color: '#f59e0b', gradientTo: '#291202', metalness: 0.92, roughness: 0.12, clearcoat: 0.75, envMapIntensity: 1.6 },
  { id: 'azure-fade', label: 'Azure Fade', category: 'Cosmic Gradient', swatch: 'linear-gradient(180deg,#081533,#2563eb,#93c5fd)', env: 'cobalt-studio', color: '#2563eb', gradientTo: '#071330', metalness: 0.92, roughness: 0.12, clearcoat: 0.75, envMapIntensity: 1.65 },
  { id: 'emerald-fade', label: 'Emerald Fade', category: 'Cosmic Gradient', swatch: 'linear-gradient(180deg,#022c22,#10b981,#6ee7b7)', env: 'cobalt-studio', color: '#10b981', gradientTo: '#022c22', metalness: 0.9, roughness: 0.12, clearcoat: 0.75, envMapIntensity: 1.6 },

  // 4. Galactic Patterns (5)
  { id: 'abstract-mono', label: 'Abstract Mono', category: 'Galactic Patterns', swatch: 'linear-gradient(135deg,#fff,#3f3f46,#09090b)', env: 'studio-chrome', color: '#d4d4d8', metalness: 0.94, roughness: 0.18, texture: 'forged-carbon', bumpScale: 0.02, envMapIntensity: 1.55 },
  { id: 'panel-grid', label: 'Panel Grid', category: 'Galactic Patterns', swatch: 'linear-gradient(135deg,#94a3b8,#334155,#0f172a)', env: 'studio-chrome', color: '#94a3b8', metalness: 0.92, roughness: 0.2, texture: 'panel', bumpScale: 0.03, envMapIntensity: 1.5 },
  { id: 'stainless-panel', label: 'Stainless Panel', category: 'Galactic Patterns', swatch: 'linear-gradient(135deg,#f1f5f9,#94a3b8,#475569)', env: 'studio-chrome', color: '#e2e8f0', metalness: 0.96, roughness: 0.15, texture: 'panel', bumpScale: 0.02, envMapIntensity: 1.6 },
  { id: 'sci-fi-floor', label: 'Sci-Fi Floor', category: 'Galactic Patterns', swatch: 'linear-gradient(135deg,#38bdf8,#1e293b,#020617)', env: 'cobalt-studio', color: '#334155', metalness: 0.9, roughness: 0.24, texture: 'corrugated', bumpScale: 0.032, envMapIntensity: 1.5 },
  { id: 'cast-metal', label: 'Cast Metal', category: 'Galactic Patterns', swatch: 'linear-gradient(135deg,#71717a,#27272a,#09090b)', env: 'studio-chrome', color: '#52525b', metalness: 0.88, roughness: 0.4, texture: 'concrete', bumpScale: 0.025, envMapIntensity: 1.35 },

  // 5. Holo Iridescent (4)
  { id: 'prism-holo', label: 'Prism Holo', category: 'Holo Iridescent', swatch: 'linear-gradient(135deg,#22d3ee,#a855f7,#f43f5e,#facc15)', env: 'holo-prism', color: '#e2e8f0', metalness: 0.96, roughness: 0.08, iridescence: 1.0, iridescenceIOR: 1.85, iridescenceThicknessRange: [120, 680], clearcoat: 1.0, texture: 'holo-prism', envMapIntensity: 1.8 },
  { id: 'holo-foil', label: 'Holo Foil', category: 'Holo Iridescent', swatch: 'linear-gradient(135deg,#f472b6,#60a5fa,#34d399)', env: 'holo-prism', color: '#f1f5f9', metalness: 0.98, roughness: 0.1, iridescence: 1.0, iridescenceIOR: 1.75, iridescenceThicknessRange: [160, 580], clearcoat: 0.9, envMapIntensity: 1.75 },
  { id: 'oil-slick', label: 'Oil Slick', category: 'Holo Iridescent', swatch: 'linear-gradient(135deg,#0f172a,#06b6d4,#ec4899,#22c55e)', env: 'neon-dark', color: '#1e1b4b', metalness: 0.95, roughness: 0.07, iridescence: 1.0, iridescenceIOR: 2.0, iridescenceThicknessRange: [200, 750], clearcoat: 1.0, texture: 'oil-slick', envMapIntensity: 1.85 },
  { id: 'pearl-shift', label: 'Pearl Shift', category: 'Holo Iridescent', swatch: 'linear-gradient(135deg,#fff,#fbcfe8,#bae6fd,#ddd6fe)', env: 'soft-daylight', color: '#fdf4ff', metalness: 0.55, roughness: 0.16, iridescence: 0.85, iridescenceIOR: 1.45, iridescenceThicknessRange: [180, 480], clearcoat: 0.85, envMapIntensity: 1.5 },

  // 6. Precious Metals (10)
  { id: 'sterling-silver', label: 'Sterling Silver', category: 'Precious Metals', swatch: 'linear-gradient(135deg,#fff,#d4d4d8,#52525b)', env: 'studio-chrome', color: '#f4f4f5', metalness: 1.0, roughness: 0.1, clearcoat: 0.3, envMapIntensity: 1.6 },
  { id: 'titanium', label: 'Titanium', category: 'Precious Metals', swatch: 'linear-gradient(135deg,#cbd5e1,#64748b,#334155)', env: 'studio-chrome', color: '#94a3b8', metalness: 0.96, roughness: 0.2, envMapIntensity: 1.5 },
  { id: 'gunmetal', label: 'Gunmetal', category: 'Precious Metals', swatch: 'linear-gradient(135deg,#52525b,#27272a,#09090b)', env: 'studio-chrome', color: '#3f3f46', metalness: 0.94, roughness: 0.18, clearcoat: 0.35, envMapIntensity: 1.55 },
  { id: 'rose-gold', label: 'Rose Gold', category: 'Precious Metals', swatch: 'linear-gradient(135deg,#ffe4e6,#fda4af,#9f1239)', env: 'warm-amber', color: '#f4a29e', metalness: 0.98, roughness: 0.09, clearcoat: 0.4, envMapIntensity: 1.6 },
  { id: 'copper', label: 'Copper', category: 'Precious Metals', swatch: 'linear-gradient(135deg,#fed7aa,#ea580c,#7c2d12)', env: 'warm-amber', color: '#d97746', metalness: 0.97, roughness: 0.14, envMapIntensity: 1.55 },
  { id: 'brass', label: 'Brass', category: 'Precious Metals', swatch: 'linear-gradient(135deg,#fef08a,#ca8a04,#422006)', env: 'solar-gold', color: '#d4af37', metalness: 0.96, roughness: 0.18, envMapIntensity: 1.5 },
  { id: 'platinum', label: 'Platinum', category: 'Precious Metals', swatch: 'linear-gradient(135deg,#f8fafc,#cbd5e1,#475569)', env: 'studio-chrome', color: '#e2e8f0', metalness: 1.0, roughness: 0.08, clearcoat: 0.4, envMapIntensity: 1.65 },
  { id: 'antique-silver', label: 'Antique Silver', category: 'Precious Metals', swatch: 'linear-gradient(135deg,#d4d4d8,#71717a,#27272a)', env: 'studio-chrome', color: '#a1a1aa', metalness: 0.9, roughness: 0.32, texture: 'damaged', bumpScale: 0.018, envMapIntensity: 1.35 },
  { id: 'sandblast-steel', label: 'Sandblast Steel', category: 'Precious Metals', swatch: 'linear-gradient(135deg,#e4e4e7,#a1a1aa,#52525b)', env: 'studio-chrome', color: '#cbd5e1', metalness: 0.92, roughness: 0.38, texture: 'concrete', bumpScale: 0.012, envMapIntensity: 1.35 },
  { id: 'verdigris', label: 'Verdigris', category: 'Precious Metals', swatch: 'linear-gradient(135deg,#5eead4,#0f766e,#134e4a)', env: 'cobalt-studio', color: '#2dd4bf', metalness: 0.65, roughness: 0.44, texture: 'damaged', bumpScale: 0.025, envMapIntensity: 1.25 },

  // 7. Anodized Metal (4)
  { id: 'anodized-cobalt', label: 'Anodized Cobalt', category: 'Anodized Metal', swatch: 'linear-gradient(135deg,#93c5fd,#2563eb,#1e3a8a)', env: 'cobalt-studio', color: '#2563eb', metalness: 0.9, roughness: 0.14, clearcoat: 0.8, iridescence: 0.25, envMapIntensity: 1.6 },
  { id: 'anodized-crimson', label: 'Anodized Crimson', category: 'Anodized Metal', swatch: 'linear-gradient(135deg,#fda4af,#e11d48,#881337)', env: 'crimson-studio', color: '#e11d48', metalness: 0.9, roughness: 0.14, clearcoat: 0.8, iridescence: 0.25, envMapIntensity: 1.6 },
  { id: 'anodized-violet', label: 'Anodized Violet', category: 'Anodized Metal', swatch: 'linear-gradient(135deg,#d8b4fe,#7c3aed,#4c1d95)', env: 'obsidian-plum', color: '#7c3aed', metalness: 0.9, roughness: 0.14, clearcoat: 0.8, iridescence: 0.35, envMapIntensity: 1.6 },
  { id: 'anodized-graphite', label: 'Anodized Graphite', category: 'Anodized Metal', swatch: 'linear-gradient(135deg,#71717a,#27272a,#09090b)', env: 'studio-chrome', color: '#27272a', metalness: 0.9, roughness: 0.18, clearcoat: 0.65, envMapIntensity: 1.55 },

  // 8. Crystal Glass (8)
  { id: 'clear-glass', label: 'Clear Glass', category: 'Crystal Glass', swatch: 'linear-gradient(135deg,#ffffff,#e0f2fe,#94a3b8)', env: 'studio-chrome', color: '#ffffff', metalness: 0.0, roughness: 0.04, transmission: 0.95, ior: 1.52, thickness: 1.2, clearcoat: 1.0, envMapIntensity: 1.6 },
  { id: 'diamond', label: 'Diamond', category: 'Crystal Glass', swatch: 'linear-gradient(135deg,#ffffff,#bae6fd,#f0abfc)', env: 'holo-prism', color: '#f8fafc', metalness: 0.05, roughness: 0.02, transmission: 0.96, ior: 2.41, thickness: 1.4, iridescence: 0.7, clearcoat: 1.0, envMapIntensity: 1.9 },
  { id: 'frosted-glass', label: 'Frosted Glass', category: 'Crystal Glass', swatch: 'linear-gradient(135deg,#f8fafc,#cbd5e1,#94a3b8)', env: 'soft-daylight', color: '#f1f5f9', metalness: 0.0, roughness: 0.35, transmission: 0.88, ior: 1.48, thickness: 1.0, envMapIntensity: 1.3 },
  { id: 'blue-tinted-glass', label: 'Blue Glass', category: 'Crystal Glass', swatch: 'linear-gradient(135deg,#e0f2fe,#38bdf8,#0284c7)', env: 'cobalt-studio', color: '#bae6fd', attenuationColor: '#0284c7', metalness: 0.0, roughness: 0.05, transmission: 0.92, ior: 1.52, thickness: 1.2, clearcoat: 1.0, envMapIntensity: 1.55 },
  { id: 'berry-gummy', label: 'Berry Gummy', category: 'Crystal Glass', swatch: 'linear-gradient(135deg,#fbcfe8,#ec4899,#9d174d)', env: 'crimson-studio', color: '#f472b6', attenuationColor: '#be185d', metalness: 0.0, roughness: 0.14, transmission: 0.85, ior: 1.45, thickness: 1.3, clearcoat: 0.9, envMapIntensity: 1.45 },
  { id: 'lime-gummy', label: 'Lime Gummy', category: 'Crystal Glass', swatch: 'linear-gradient(135deg,#d9f99d,#84cc16,#3f6212)', env: 'soft-daylight', color: '#bef264', attenuationColor: '#65a30d', metalness: 0.0, roughness: 0.14, transmission: 0.85, ior: 1.45, thickness: 1.3, clearcoat: 0.9, envMapIntensity: 1.45 },
  { id: 'amber-gummy', label: 'Amber Gummy', category: 'Crystal Glass', swatch: 'linear-gradient(135deg,#fde68a,#f59e0b,#b45309)', env: 'solar-gold', color: '#fcd34d', attenuationColor: '#d97706', metalness: 0.0, roughness: 0.14, transmission: 0.85, ior: 1.45, thickness: 1.3, clearcoat: 0.9, envMapIntensity: 1.45 },
  { id: 'liquid-glass', label: 'Liquid Glass', category: 'Crystal Glass', swatch: 'linear-gradient(135deg,#ffffff,#a5f3fc,#818cf8)', env: 'holo-prism', color: '#f0f9ff', metalness: 0.04, roughness: 0.02, transmission: 0.96, ior: 1.56, thickness: 1.5, iridescence: 0.4, clearcoat: 1.0, envMapIntensity: 1.8 },

  // 9. Glossy Plastic (7)
  { id: 'candy-red', label: 'Candy Red', category: 'Glossy Plastic', swatch: 'linear-gradient(135deg,#fca5a5,#ef4444,#991b1b)', env: 'crimson-studio', color: '#ef4444', metalness: 0.05, roughness: 0.1, clearcoat: 1.0, clearcoatRoughness: 0.05, envMapIntensity: 1.4 },
  { id: 'electric-blue', label: 'Electric Blue', category: 'Glossy Plastic', swatch: 'linear-gradient(135deg,#93c5fd,#3b82f6,#1d4ed8)', env: 'cobalt-studio', color: '#3b82f6', metalness: 0.05, roughness: 0.1, clearcoat: 1.0, clearcoatRoughness: 0.05, envMapIntensity: 1.4 },
  { id: 'sun-yellow', label: 'Sun Yellow', category: 'Glossy Plastic', swatch: 'linear-gradient(135deg,#fef08a,#eab308,#ca8a04)', env: 'soft-daylight', color: '#facc15', metalness: 0.04, roughness: 0.12, clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.35 },
  { id: 'glossy-white', label: 'Glossy White', category: 'Glossy Plastic', swatch: 'linear-gradient(135deg,#ffffff,#f4f4f5,#d4d4d8)', env: 'soft-daylight', color: '#fafafa', metalness: 0.02, roughness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.3 },
  { id: 'piano-black', label: 'Piano Black', category: 'Glossy Plastic', swatch: 'linear-gradient(135deg,#52525b,#18181b,#000000)', env: 'studio-chrome', color: '#09090b', metalness: 0.08, roughness: 0.06, clearcoat: 1.0, clearcoatRoughness: 0.03, envMapIntensity: 1.6 },
  { id: 'porcelain', label: 'Porcelain', category: 'Glossy Plastic', swatch: 'linear-gradient(135deg,#ffffff,#f5f5f4,#d6d3d1)', env: 'soft-daylight', color: '#f5f5f4', metalness: 0.0, roughness: 0.14, clearcoat: 0.9, clearcoatRoughness: 0.08, envMapIntensity: 1.25 },
  { id: 'soft-rubber', label: 'Soft Rubber', category: 'Glossy Plastic', swatch: 'linear-gradient(135deg,#52525b,#27272a,#18181b)', env: 'studio-chrome', color: '#27272a', metalness: 0.0, roughness: 0.62, clearcoat: 0.05, envMapIntensity: 1.0 },

  // 10. Hard Enamel (5)
  { id: 'enamel-crimson', label: 'Enamel Crimson', category: 'Hard Enamel', swatch: 'linear-gradient(135deg,#fb7185,#be123c,#881337)', env: 'crimson-studio', color: '#be123c', metalness: 0.15, roughness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.45 },
  { id: 'enamel-navy', label: 'Enamel Navy', category: 'Hard Enamel', swatch: 'linear-gradient(135deg,#60a5fa,#1e3a8a,#0f172a)', env: 'cobalt-studio', color: '#1e3a8a', metalness: 0.15, roughness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.45 },
  { id: 'enamel-ivory', label: 'Enamel Ivory', category: 'Hard Enamel', swatch: 'linear-gradient(135deg,#fefce8,#fef3c7,#d6d3d1)', env: 'soft-daylight', color: '#fef9e7', metalness: 0.08, roughness: 0.09, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.3 },
  { id: 'enamel-black', label: 'Enamel Black', category: 'Hard Enamel', swatch: 'linear-gradient(135deg,#3f3f46,#18181b,#09090b)', env: 'studio-chrome', color: '#111113', metalness: 0.15, roughness: 0.07, clearcoat: 1.0, clearcoatRoughness: 0.03, envMapIntensity: 1.55 },
  { id: 'enamel-emerald', label: 'Enamel Emerald', category: 'Hard Enamel', swatch: 'linear-gradient(135deg,#6ee7b7,#047857,#064e3b)', env: 'cobalt-studio', color: '#047857', metalness: 0.15, roughness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.45 },

  // 11. Soft Clay (5)
  { id: 'terracotta', label: 'Terracotta', category: 'Soft Clay', swatch: 'linear-gradient(135deg,#fdba74,#ea580c,#9a3412)', env: 'soft-daylight', color: '#e07a5f', metalness: 0.0, roughness: 0.78, envMapIntensity: 0.9 },
  { id: 'sky-clay', label: 'Sky Clay', category: 'Soft Clay', swatch: 'linear-gradient(135deg,#e0f2fe,#7dd3fc,#0284c7)', env: 'soft-daylight', color: '#93c5fd', metalness: 0.0, roughness: 0.78, envMapIntensity: 0.9 },
  { id: 'blush-clay', label: 'Blush Clay', category: 'Soft Clay', swatch: 'linear-gradient(135deg,#fce7f3,#f9a8d4,#db2777)', env: 'soft-daylight', color: '#f9a8d4', metalness: 0.0, roughness: 0.78, envMapIntensity: 0.9 },
  { id: 'mint-clay', label: 'Mint Clay', category: 'Soft Clay', swatch: 'linear-gradient(135deg,#d1fae5,#6ee7b7,#059669)', env: 'soft-daylight', color: '#86efac', metalness: 0.0, roughness: 0.78, envMapIntensity: 0.9 },
  { id: 'cream-clay', label: 'Cream Clay', category: 'Soft Clay', swatch: 'linear-gradient(135deg,#fefce8,#fde68a,#d6d3d1)', env: 'soft-daylight', color: '#f5ebe0', metalness: 0.0, roughness: 0.78, envMapIntensity: 0.9 },

  // 12. Neon Glow (4) — luminance-balanced so Cyan, Magenta, Lime, Orange bloom equally without washing out to white
  { id: 'neon-cyan', label: 'Neon Cyan', category: 'Neon Glow', swatch: 'radial-gradient(circle,#ecfeff,#06b6d4,#164e63)', env: 'neon-dark', color: '#06b6d4', emissive: '#00e5ff', emissiveIntensity: 1.35, metalness: 0.05, roughness: 0.25, clearcoat: 0.4, envMapIntensity: 0.85 },
  { id: 'neon-magenta', label: 'Neon Magenta', category: 'Neon Glow', swatch: 'radial-gradient(circle,#fdf2f8,#ec4899,#831843)', env: 'neon-dark', color: '#ec4899', emissive: '#ff1f8f', emissiveIntensity: 2.35, metalness: 0.05, roughness: 0.25, clearcoat: 0.4, envMapIntensity: 0.85 },
  { id: 'neon-lime', label: 'Neon Lime', category: 'Neon Glow', swatch: 'radial-gradient(circle,#f7fee7,#84cc16,#365314)', env: 'neon-dark', color: '#84cc16', emissive: '#a3e635', emissiveIntensity: 1.25, metalness: 0.05, roughness: 0.25, clearcoat: 0.4, envMapIntensity: 0.85 },
  { id: 'neon-orange', label: 'Neon Orange', category: 'Neon Glow', swatch: 'radial-gradient(circle,#fff7ed,#f97316,#7c2d12)', env: 'neon-dark', color: '#f97316', emissive: '#ff6b00', emissiveIntensity: 2.0, metalness: 0.05, roughness: 0.25, clearcoat: 0.4, envMapIntensity: 0.85 },

  // 13. Velvet (3)
  { id: 'burgundy-velvet', label: 'Burgundy Velvet', category: 'Velvet', swatch: 'linear-gradient(135deg,#9f1239,#4c0519,#1f020a)', env: 'crimson-studio', color: '#6b0f2b', metalness: 0.0, roughness: 0.85, sheen: 1.0, sheenColor: '#fda4af', sheenRoughness: 0.45, envMapIntensity: 0.85 },
  { id: 'navy-velvet', label: 'Navy Velvet', category: 'Velvet', swatch: 'linear-gradient(135deg,#1e40af,#172554,#080e26)', env: 'cobalt-studio', color: '#172554', metalness: 0.0, roughness: 0.85, sheen: 1.0, sheenColor: '#93c5fd', sheenRoughness: 0.45, envMapIntensity: 0.85 },
  { id: 'emerald-velvet', label: 'Emerald Velvet', category: 'Velvet', swatch: 'linear-gradient(135deg,#047857,#064e3b,#022c22)', env: 'cobalt-studio', color: '#064e3b', metalness: 0.0, roughness: 0.85, sheen: 1.0, sheenColor: '#6ee7b7', sheenRoughness: 0.45, envMapIntensity: 0.85 },

  // 14. Carbon (2)
  { id: 'carbon-fibre', label: 'Carbon Fibre', category: 'Carbon', swatch: 'repeating-linear-gradient(45deg,#27272a 0 4px,#09090b 4px 8px)', env: 'studio-chrome', color: '#18181b', metalness: 0.45, roughness: 0.26, clearcoat: 0.85, clearcoatRoughness: 0.08, texture: 'carbon', bumpScale: 0.018, envMapIntensity: 1.45 },
  { id: 'forged-carbon', label: 'Forged Carbon', category: 'Carbon', swatch: 'linear-gradient(135deg,#3f3f46,#18181b,#09090b)', env: 'studio-chrome', color: '#1f1f23', metalness: 0.5, roughness: 0.22, clearcoat: 0.9, clearcoatRoughness: 0.06, texture: 'forged-carbon', bumpScale: 0.022, envMapIntensity: 1.5 },

  // 15. Natural Wood (3)
  { id: 'natural-oak', label: 'Natural Oak', category: 'Natural Wood', swatch: 'linear-gradient(135deg,#e7c697,#c28e53,#7c4f24)', env: 'warm-amber', color: '#c89b62', metalness: 0.0, roughness: 0.65, texture: 'wood', bumpScale: 0.018, envMapIntensity: 1.0 },
  { id: 'walnut', label: 'Walnut', category: 'Natural Wood', swatch: 'linear-gradient(135deg,#925c37,#5c3317,#2b1507)', env: 'warm-amber', color: '#6b3e23', metalness: 0.0, roughness: 0.58, clearcoat: 0.2, texture: 'wood', bumpScale: 0.018, envMapIntensity: 1.05 },
  { id: 'dark-ebony', label: 'Dark Ebony', category: 'Natural Wood', swatch: 'linear-gradient(135deg,#44403c,#1c1917,#0c0a09)', env: 'studio-chrome', color: '#292524', metalness: 0.05, roughness: 0.5, clearcoat: 0.3, texture: 'wood', bumpScale: 0.016, envMapIntensity: 1.15 },

  // 16. Stone & Marble (5)
  { id: 'white-marble', label: 'White Marble', category: 'Stone & Marble', swatch: 'linear-gradient(135deg,#ffffff,#e5e7eb,#9ca3af)', env: 'soft-daylight', color: '#f8fafc', metalness: 0.0, roughness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.06, texture: 'marble', bumpScale: 0.008, envMapIntensity: 1.3 },
  { id: 'black-marble', label: 'Black Marble', category: 'Stone & Marble', swatch: 'linear-gradient(135deg,#3f3f46,#18181b,#09090b)', env: 'studio-chrome', color: '#18181b', metalness: 0.05, roughness: 0.12, clearcoat: 0.9, clearcoatRoughness: 0.05, texture: 'marble', bumpScale: 0.008, envMapIntensity: 1.5 },
  { id: 'terrazzo', label: 'Terrazzo', category: 'Stone & Marble', swatch: 'linear-gradient(135deg,#f5f5f4,#d6d3d1,#a8a29e)', env: 'soft-daylight', color: '#eceae6', metalness: 0.0, roughness: 0.3, clearcoat: 0.5, texture: 'terrazzo', bumpScale: 0.012, envMapIntensity: 1.15 },
  { id: 'concrete', label: 'Concrete', category: 'Stone & Marble', swatch: 'linear-gradient(135deg,#d4d4d8,#a1a1aa,#52525b)', env: 'soft-daylight', color: '#a1a1aa', metalness: 0.0, roughness: 0.86, texture: 'concrete', bumpScale: 0.03, envMapIntensity: 0.9 },
  { id: 'obsidian', label: 'Obsidian', category: 'Stone & Marble', swatch: 'linear-gradient(135deg,#3f3f46,#09090b,#000000)', env: 'studio-chrome', color: '#09090b', metalness: 0.18, roughness: 0.06, clearcoat: 1.0, clearcoatRoughness: 0.02, envMapIntensity: 1.7 },
];

export type ColorPreset = string;

export function getPresetById(id: string): PresetDefinition {
  return MATERIAL_PRESETS.find((p) => p.id === id) ?? MATERIAL_PRESETS[0];
}
