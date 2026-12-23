import { ColorPreset, SceneEnvironment } from './studioEnv';

export interface EffectFaq {
  q: string;
  a: string;
}

export interface EffectSeoPage {
  slug: string;
  name: string;
  seedKeyword: string;
  semanticKeywords: string[];
  title: string;
  description: string;
  overview: string;
  keywords: string[];
  presetId: ColorPreset;
  envMode: SceneEnvironment;
  bgColor: string;
  shine: number;
  bestFor: string;
  materialNote: string;
  faqs: EffectFaq[];
}

function buildFaqs(name: string, bestFor: string): EffectFaq[] {
  return [
    {
      q: `How do I convert an SVG or PNG into ${name} online?`,
      a: `Click "Convert Now" to open the Luster3D Studio with ${name} pre-selected, drop your flat SVG or PNG file, adjust 3D thickness and lighting if needed, and export a 4K transparent PNG, WebM video, or 3D GLB file.`,
    },
    {
      q: `Is the ${name} 3D converter free to use?`,
      a: `Yes, you can upload any SVG or PNG, preview ${name} in real time inside your browser, and download PNGs or 3D assets directly without installing Blender or Cinema 4D.`,
    },
    {
      q: `Where do ${name} 3D icons work best?`,
      a: `${name} is especially popular for ${bestFor}. You can export with a transparent background for Figma, Webflow, Framer, or React landing pages.`,
    },
    {
      q: `Does my SVG or logo get uploaded to a server?`,
      a: `No. Luster3D runs 100% client-side in WebGL inside your browser, so your SVG paths, brand logos, and PNG files never leave your device.`,
    },
  ];
}

export const EFFECT_SEO_PAGES: EffectSeoPage[] = [
  {
    slug: 'svg-to-3d-liquid-glass',
    name: '3D Liquid Glass',
    seedKeyword: 'convert svg to 3d liquid glass',
    semanticKeywords: ['glassmorphism 3d icon', 'ios liquid glass generator', 'transparent 3d glass png', 'svg refraction 3d', 'clearcoat glass logo maker', '3d glass glb export'],
    title: 'Convert SVG & PNG to 3D Liquid Glass Icon Online',
    description:
      'Turn any flat SVG logo or PNG icon into a crystal-clear 3D Liquid Glass icon with realistic refraction and specular highlights. Free PNG, WebM & GLB export.',
    overview:
      'The 3D Liquid Glass effect transforms flat 2D vector SVGs and transparent PNGs into refractive, crystal-clear 3D icons inspired by modern Apple macOS and iOS glassmorphism. Using physically-based transmission (0.92), 1.48 index of refraction (IOR), and studio clearcoat highlights, your brand marks gain realistic light bending without needing Blender or Cinema 4D.',
    keywords: ['convert svg to 3d glass', 'png to 3d liquid glass', '3d liquid glass icon generator', 'ios liquid glass icon maker'],
    presetId: 'liquid-glass',
    envMode: 'studio',
    bgColor: '#0F172A',
    shine: 0.28,
    bestFor: 'iOS/macOS-style app icons, SaaS hero badges, and glassmorphism UI cards',
    materialNote: 'Physically-based transmission (0.92), IOR 1.48 refraction, and mirror-smooth clearcoat.',
    faqs: buildFaqs('3D Liquid Glass', 'iOS/macOS-style app icons, SaaS hero badges, and glassmorphism UI cards'),
  },
  {
    slug: 'svg-to-3d-prism-glass',
    name: '3D Prism Glass',
    seedKeyword: 'convert svg to 3d prism glass',
    semanticKeywords: ['chromatic aberration 3d icon', 'dark glass 3d logo', 'iridescent edge refraction', 'ai startup 3d icon', 'prism bevel 3d svg', 'cyber glass png generator'],
    title: 'Convert SVG & PNG to 3D Prism Edge Glass Icon',
    description:
      'Convert SVG and PNG logos into dark 3D Prism Glass icons with chromatic cyan, orange, and magenta edge refraction.',
    overview:
      '3D Prism Glass combines a deep obsidian refractive core with high-IOR (1.85) chromatic dispersion along beveled edges. When flat SVG icons or SaaS logos are extruded in Luster3D, light splits into vibrant cyan, amber, and magenta edge highlights—ideal for dark-mode hero sections and AI product launches.',
    keywords: ['3d prism glass icon', 'chromatic glass 3d logo', 'svg to 3d prism', 'png to 3d glass glow'],
    presetId: 'prism-edge',
    envMode: 'night',
    bgColor: '#09090B',
    shine: 0.55,
    bestFor: 'dark-mode AI startups, developer tools, and futuristic app icons',
    materialNote: 'High-IOR (1.85) dark glass paired with thin-film iridescence and bloom rim highlights.',
    faqs: buildFaqs('3D Prism Glass', 'dark-mode AI startups, developer tools, and futuristic app icons'),
  },
  {
    slug: 'png-to-3d-frosted-rainbow',
    name: '3D Frosted Rainbow',
    seedKeyword: 'convert png to 3d frosted rainbow glass',
    semanticKeywords: ['dichroic glass 3d icon', 'frosted iridescent svg', 'rainbow acrylic 3d logo', 'translucent pastel 3d png', 'light mode 3d icon'],
    title: 'Convert PNG & SVG to 3D Frosted Rainbow Glass',
    description:
      'Create frosted dichroic rainbow 3D icons from any SVG or PNG in seconds. Export 4K transparent PNG, WebM video, or GLB.',
    overview:
      '3D Frosted Rainbow emulates physical dichroic acrylic and frosted prism glass. A soft 0.24 surface roughness scatters light across the face while thin-film iridescence paints subtle rainbow gradients along the 3D bevels, making icons stand out cleanly on light and white backgrounds.',
    keywords: ['3d frosted rainbow icon', 'dichroic glass 3d generator', 'png to 3d frosted glass', 'svg to 3d iridescent'],
    presetId: 'frosted-rainbow',
    envMode: 'daylight',
    bgColor: '#F8FAFC',
    shine: 0.26,
    bestFor: 'light-mode product launches, creative SaaS features, and holographic badges',
    materialNote: 'Diffused frosted roughness (0.24) with dichroic rainbow iridescence along beveled edges.',
    faqs: buildFaqs('3D Frosted Rainbow', 'light-mode product launches, creative SaaS features, and holographic badges'),
  },
  {
    slug: 'svg-to-3d-neon-rim',
    name: '3D Dark Neon Rim',
    seedKeyword: 'convert svg to 3d dark neon rim',
    semanticKeywords: ['obsidian neon 3d icon', 'amber rim glow 3d logo', 'dark mode glowing svg', 'gaming 3d badge maker', 'emissive 3d edge png'],
    title: 'Convert SVG & PNG to 3D Dark Neon Rim Glow',
    description:
      'Transform flat icons into matte obsidian 3D logos with glowing orange-amber neon rim lighting.',
    overview:
      '3D Dark Neon Rim pairs a low-glare matte obsidian center with high-contrast amber-orange emissive bloom along the extruded edges. It creates dramatic silhouette lighting that pops on dark landing pages, esports badges, and media player interfaces.',
    keywords: ['svg to 3d neon rim', 'dark 3d rim glow icon', 'png to 3d neon edge', '3d glowing logo maker'],
    presetId: 'obsidian-rim',
    envMode: 'sunset',
    bgColor: '#0B090A',
    shine: 0.65,
    bestFor: 'gaming brands, dark hero sections, and glowing play/action buttons',
    materialNote: 'Matte obsidian core with emissive amber-orange rim bloom and crisp clearcoat.',
    faqs: buildFaqs('3D Dark Neon Rim', 'gaming brands, dark hero sections, and glowing play/action buttons'),
  },
  {
    slug: 'svg-to-3d-purple-aura',
    name: '3D Purple Aura',
    seedKeyword: 'convert svg to 3d purple aura',
    semanticKeywords: ['ai app icon 3d glow', 'violet neon 3d logo', 'purple halo 3d png', 'saas ai badge generator', 'bloom 3d svg converter'],
    title: 'Convert SVG & PNG to 3D Purple Aura Glow Icon',
    description:
      'Convert any SVG or PNG into a glowing 3D Purple Aura AI-style app icon with soft edge bloom.',
    overview:
      '3D Purple Aura delivers the signature glowing violet aesthetic used by leading AI apps and developer platforms. By combining deep indigo-violet PBR shading with calibrated UnrealBloomPass edge glow, any flat SVG becomes a luminous 3D centerpiece.',
    keywords: ['3d purple aura icon', 'ai 3d icon generator', 'svg to 3d purple glow', 'png to 3d neon'],
    presetId: 'purple-aura',
    envMode: 'dawn',
    bgColor: '#0F0720',
    shine: 0.68,
    bestFor: 'AI assistants, prompt tools, and modern SaaS app icons',
    materialNote: 'Deep violet base with glowing purple aura emission and soft studio rim light.',
    faqs: buildFaqs('3D Purple Aura', 'AI assistants, prompt tools, and modern SaaS app icons'),
  },
  {
    slug: 'svg-to-3d-solar-eclipse',
    name: '3D Solar Eclipse',
    seedKeyword: 'convert svg to 3d solar eclipse gradient',
    semanticKeywords: ['eclipse glow 3d icon', 'sunset aura 3d orb', 'orange violet 3d gradient', 'halo rim 3d png', 'creative 3d badge maker'],
    title: 'Convert SVG & PNG to 3D Solar Eclipse Gradient',
    description:
      'Turn any logo or shape into a warm sunset-to-violet 3D Solar Eclipse icon with glowing rim aura.',
    overview:
      '3D Solar Eclipse blends warm sunset-orange rim emission with cool sky-blue and violet iridescence over a dark core. It brings an editorial cosmic-orb aesthetic to flat SVG logos, badges, and fintech hero illustrations.',
    keywords: ['3d solar eclipse effect', 'svg to 3d aura gradient', 'png to 3d eclipse glow'],
    presetId: 'solar-eclipse',
    envMode: 'sunset',
    bgColor: '#09090B',
    shine: 0.58,
    bestFor: 'gradient orbs, fintech hero visuals, and creative portfolio marks',
    materialNote: 'Warm sunset emissive glow blended with cool sky iridescence and dark core.',
    faqs: buildFaqs('3D Solar Eclipse', 'gradient orbs, fintech hero visuals, and creative portfolio marks'),
  },
  {
    slug: 'svg-to-3d-cyber-frosted',
    name: '3D Cyber Frosted Glass',
    seedKeyword: 'convert svg to 3d cyber frosted glass',
    semanticKeywords: ['blue purple frosted 3d icon', 'translucent glass play icon', 'web3 3d icon generator', 'frosted acrylic svg', 'matte glass 3d png'],
    title: 'Convert SVG & PNG to 3D Cyber Frosted Glass',
    description:
      'Create futuristic blue-violet frosted 3D icons from flat SVGs and PNGs directly in your browser.',
    overview:
      '3D Cyber Frosted Glass delivers a cool blue-to-indigo translucent finish with soft 0.26 surface diffusion. Designed for video platforms, creator tools, and Web3 dashboards, it turns crisp SVG shapes into tactile frosted glass objects.',
    keywords: ['3d frosted glass icon', 'cyber frosted 3d logo', 'svg to 3d frosted glass'],
    presetId: 'cyber-frosted',
    envMode: 'dawn',
    bgColor: '#0F172A',
    shine: 0.34,
    bestFor: 'video/media apps, Web3 dashboards, and translucent UI icons',
    materialNote: 'Cool blue-indigo frosted glass with 0.78 transmission and soft surface scattering.',
    faqs: buildFaqs('3D Cyber Frosted Glass', 'video/media apps, Web3 dashboards, and translucent UI icons'),
  },
  {
    slug: 'png-to-3d-glossy-jelly',
    name: '3D Glossy Jelly',
    seedKeyword: 'convert png to 3d glossy jelly icon',
    semanticKeywords: ['3d candy icon maker', 'aqua glossy 3d squircle', 'high gloss clearcoat svg', 'ios app icon 3d glossy', 'shiny 3d png converter'],
    title: 'Convert PNG & SVG to 3D Glossy Jelly Icon',
    description:
      'Convert SVG and PNG icons into smooth candy-blue 3D Glossy Jelly squircles with high-gloss clearcoat.',
    overview:
      '3D Glossy Jelly combines a vibrant candy-blue translucent core with 1.0 mirror clearcoat so every bevel catches clean studio highlights. It is built for white-background SaaS cards, mobile app icons, and playful UI badges.',
    keywords: ['3d glossy jelly icon', 'png to 3d glossy icon', '3d candy icon generator', 'svg to 3d aqua'],
    presetId: 'glossy-jelly',
    envMode: 'daylight',
    bgColor: '#FFFFFF',
    shine: 0.2,
    bestFor: 'mobile app icons, playful SaaS UI, and clean white-background hero cards',
    materialNote: 'Vibrant aqua-blue translucent core with 1.0 clearcoat for a wet candy-gloss shine.',
    faqs: buildFaqs('3D Glossy Jelly', 'mobile app icons, playful SaaS UI, and clean white-background hero cards'),
  },
  {
    slug: 'svg-to-3d-soft-clay',
    name: '3D Soft Clay',
    seedKeyword: 'convert svg to 3d soft clay',
    semanticKeywords: ['3d clay icon generator', 'matte clay 3d png', 'notion style 3d icon', 'claymorphism svg converter', 'soft matte 3d logo'],
    title: 'Convert SVG & PNG to 3D Soft Clay Icon',
    description:
      'Turn any flat SVG or PNG into a smooth, matte 3D Soft Clay icon with customizable tint colors.',
    overview:
      '3D Soft Clay uses zero-metalness matte shading (0.78 roughness) and wrap-around softbox lighting to give flat SVGs a sculpted claymorphism look. Customize any tint color in one click without heavy 3D rendering software.',
    keywords: ['svg to 3d clay', 'png to 3d clay icon', '3d clay icon generator', '3d matte icon maker'],
    presetId: 'soft-clay-blue',
    envMode: 'softbox',
    bgColor: '#F4F4F5',
    shine: 0.08,
    bestFor: 'friendly onboarding screens, Notion/SaaS illustrations, and minimalist 3D icons',
    materialNote: 'Zero-metalness matte clay surface (roughness 0.78) with softbox wrap-around lighting.',
    faqs: buildFaqs('3D Soft Clay', 'friendly onboarding screens, Notion/SaaS illustrations, and minimalist 3D icons'),
  },
  {
    slug: 'png-to-3d-liquid-chrome',
    name: '3D Liquid Chrome',
    seedKeyword: 'convert png to 3d liquid chrome',
    semanticKeywords: ['svg to 3d chrome logo', 'liquid mercury 3d text', 'y2k chrome 3d generator', 'metallic mirror 3d png', 'silver chrome icon maker'],
    title: 'Convert PNG & SVG to 3D Liquid Chrome Logo',
    description:
      'Convert any SVG logo or PNG into ultra-reflective 3D Liquid Chrome with studio HDRI reflections.',
    overview:
      '3D Liquid Chrome renders 100% metalness and 0.02 roughness with high-contrast studio HDRI softboxes, producing razor-sharp liquid mercury reflections across every curve and bevel of your SVG logo or wordmark.',
    keywords: ['svg to 3d chrome', 'png to 3d liquid chrome', '3d chrome logo generator', 'metallic 3d icon maker'],
    presetId: 'chrome-liquid',
    envMode: 'contrast',
    bgColor: '#111113',
    shine: 0.34,
    bestFor: 'luxury branding, Y2K chrome typography, and high-contrast hero logos',
    materialNote: '100% metalness liquid mercury chrome (roughness 0.02) with sharp studio softbox contrast.',
    faqs: buildFaqs('3D Liquid Chrome', 'luxury branding, Y2K chrome typography, and high-contrast hero logos'),
  },
  {
    slug: 'svg-to-3d-matte-pastel',
    name: '3D Matte Pastel',
    seedKeyword: 'convert svg to 3d matte pastel',
    semanticKeywords: ['pastel 3d ui icon', 'soft touch 3d png', 'lavender matte 3d svg', 'velvet pastel 3d logo'],
    title: 'Convert SVG & PNG to 3D Matte Pastel Icon',
    description:
      'Create soft-touch 3D Matte Pastel icons from any SVG or PNG for modern SaaS and UI design.',
    overview:
      '3D Matte Pastel combines soft lavender-pastel tones with subtle velvety sheen and diffused softbox lighting, creating approachable 3D icons for onboarding flows, dashboards, and creator apps.',
    keywords: ['3d matte pastel icon', 'svg to 3d pastel', 'png to 3d soft touch icon'],
    presetId: 'matte-pastel',
    envMode: 'softbox',
    bgColor: '#FAFAFA',
    shine: 0.1,
    bestFor: 'pastel UI kits, creator tools, and soft-touch product badges',
    materialNote: 'Velvety sheen with soft pastel lavender finish and diffused studio lighting.',
    faqs: buildFaqs('3D Matte Pastel', 'pastel UI kits, creator tools, and soft-touch product badges'),
  },
  {
    slug: 'svg-to-3d-ceramic',
    name: '3D Satin Ceramic',
    seedKeyword: 'convert svg to 3d satin ceramic',
    semanticKeywords: ['porcelain 3d icon generator', 'white glossy 3d svg', 'ceramic glaze 3d png', 'minimalist 3d hardware icon'],
    title: 'Convert SVG & PNG to 3D Satin Ceramic Icon',
    description:
      'Convert flat SVG and PNG graphics into smooth porcelain Satin Ceramic 3D icons.',
    overview:
      '3D Satin Ceramic pairs a clean porcelain-white body with a smooth 0.85 clearcoat glaze, giving minimalist icons and hardware-inspired UI marks a refined sculptural presence.',
    keywords: ['3d ceramic icon', 'svg to 3d porcelain', 'png to 3d satin icon'],
    presetId: 'satin-ceramic',
    envMode: 'studio',
    bgColor: '#18181B',
    shine: 0.18,
    bestFor: 'minimalist hardware-style UI icons, white-on-dark hero showcases, and clean badges',
    materialNote: 'Porcelain-white satin base with smooth 0.85 clearcoat glaze.',
    faqs: buildFaqs('3D Satin Ceramic', 'minimalist hardware-style UI icons, white-on-dark hero showcases, and clean badges'),
  },
  {
    slug: 'svg-to-3d-solar-gold',
    name: '3D Solar Gold',
    seedKeyword: 'convert svg to 3d gold',
    semanticKeywords: ['24k gold 3d logo maker', 'metallic gold 3d png', 'luxury gold 3d svg', 'pro badge 3d gold generator'],
    title: 'Convert SVG & PNG to 3D Gold Metallic Icon',
    description:
      'Turn any SVG logo or PNG into a luxury 24K 3D Gold metallic icon with studio lighting.',
    overview:
      '3D Solar Gold transforms flat emblems, crowns, and brand logos into rich 24K metallic gold with warm studio specular reflections—ideal for Pro badges, fintech awards, and luxury branding.',
    keywords: ['svg to 3d gold', 'png to 3d gold logo', '3d gold icon generator'],
    presetId: 'solar-gold' as ColorPreset,
    envMode: 'studio',
    bgColor: '#18181B',
    shine: 0.34,
    bestFor: 'award badges, fintech/crypto logos, and premium Pro emblems',
    materialNote: 'Rich 24K metallic gold with warm studio specular reflections.',
    faqs: buildFaqs('3D Solar Gold', 'award badges, fintech/crypto logos, and premium Pro emblems'),
  },
  {
    slug: 'png-to-3d-copper',
    name: '3D Brushed Copper',
    seedKeyword: 'convert png to 3d copper',
    semanticKeywords: ['metallic copper 3d icon', 'bronze 3d svg converter', '45 degree sheen 3d logo', 'warm metal 3d png'],
    title: 'Convert PNG & SVG to 3D Copper Metallic Icon',
    description:
      'Convert any SVG or PNG into a warm metallic 3D Copper icon with crisp 45-degree specular reflections.',
    overview:
      '3D Brushed Copper renders warm metallic bronze-copper (0.97 metalness, 0.14 roughness) with crisp 45-degree diagonal studio reflections—giving flat UI icons and brand marks rich architectural depth.',
    keywords: ['png to 3d copper', 'svg to 3d copper icon', '3d metallic copper generator'],
    presetId: 'copper',
    envMode: 'auto',
    bgColor: '#212121',
    shine: 0.34,
    bestFor: 'architectural UI, warm metallic brand marks, and Luster3D signature icons',
    materialNote: 'Warm metallic copper (metalness 0.97, roughness 0.14) with 45° diagonal sheen.',
    faqs: buildFaqs('3D Brushed Copper', 'architectural UI, warm metallic brand marks, and Luster3D signature icons'),
  },
  {
    slug: 'svg-to-3d-holographic',
    name: '3D Holographic Iridescent',
    seedKeyword: 'convert svg to 3d holographic',
    semanticKeywords: ['iridescent 3d icon generator', 'oil slick 3d logo', 'holo rainbow 3d png', 'thin film 3d svg converter'],
    title: 'Convert SVG & PNG to 3D Holographic Icon',
    description:
      'Transform any SVG or PNG into a shimmering 3D Holographic Iridescent icon with thin-film rainbow reflections.',
    overview:
      '3D Holographic Iridescent uses physically-based thin-film oil-slick interference to wrap flat SVGs in shifting cyan, violet, and gold reflections as the icon rotates.',
    keywords: ['svg to 3d holographic', 'png to 3d iridescent', '3d holo icon generator'],
    presetId: 'holo-oil' as ColorPreset,
    envMode: 'studio',
    bgColor: '#111113',
    shine: 0.38,
    bestFor: 'NFT/Web3 badges, music & creative apps, and iridescent hero logos',
    materialNote: 'Thin-film oil-slick iridescence with procedural holographic spectrum reflections.',
    faqs: buildFaqs('3D Holographic Iridescent', 'NFT/Web3 badges, music & creative apps, and iridescent hero logos'),
  },
];

export function getEffectBySlug(slug: string): EffectSeoPage | undefined {
  return EFFECT_SEO_PAGES.find((e) => e.slug === slug);
}
