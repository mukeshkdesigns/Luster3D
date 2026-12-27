import { MotionMode } from '../components/ChromeViewport';
import { SceneEnvironment } from './studioEnv';

export interface UseCasePageData {
  slug: 'app-icon' | 'spinning-logo' | 'svg-to-3d';
  keyword: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  heroSubtitle: string;
  preset: {
    svgContent: string;
    colorPreset: string;
    envMode: SceneEnvironment;
    bgColor: string;
    bgMode: 'dark' | 'white';
    depth: number;
    bevel: number;
    shine: number;
    motionMode: MotionMode;
    motionPlaying: boolean;
    ctaLabel: string;
  };
  overviewHeading: string;
  overviewParagraphs: string[];
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
}

const SQUIRCLE_APP_SVG = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#111"/></svg>`;
const SPINNING_MARK_SVG = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" fill="#111"/></svg>`;
const VECTOR_LOGO_SVG = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.6 8 12 11.7 5.4 8 12 4.3zM5 9.6l6 3.4v6.4l-6-3.4V9.6zm8 9.8V13l6-3.4v6.4l-6 3.4z" fill="#111"/></svg>`;

export const USE_CASE_PAGES: UseCasePageData[] = [
  {
    slug: 'app-icon',
    keyword: '3d app icon',
    navLabel: '3D App Icon',
    title: '3D App Icon Maker — Free Online Squircle & Badge Creator | Luster3D',
    description:
      'Design a 3D app icon online from any SVG or PNG. Apply glossy glass, clay, or metallic finishes with beveled edges and export transparent PNGs free.',
    h1: 'Create a 3D App Icon Online',
    heroSubtitle:
      'Turn flat app badges, squircles, and mobile icons into tactile 3D renders with beveled edges and studio lighting—ready for iOS, macOS, and landing pages.',
    preset: {
      svgContent: SQUIRCLE_APP_SVG,
      colorPreset: 'sky-clay',
      envMode: 'auto',
      bgColor: '#0f172a',
      bgMode: 'dark',
      depth: 0.22,
      bevel: 0.14,
      shine: 0.42,
      motionMode: 'orbit',
      motionPlaying: false,
      ctaLabel: 'Customize App Icon in Studio',
    },
    overviewHeading: 'Why Build Your 3D App Icon in Luster3D',
    overviewParagraphs: [
      'A 3D app icon adds depth, specular highlights, and physical presence to product launches, App Store previews, macOS dock replacements, and SaaS feature grids. Instead of setting up lighting rigs in Blender, you can drop your existing SVG mark or PNG glyph into Luster3D and preview tactile finishes in seconds.',
      'Dial in extrusion depth and bevel radius to get rounded, pillowy squircle edges or crisp metallic chamfers. Export 512px and 1024px PNGs with transparent backgrounds for free, or switch to .glb if you want to embed the 3D icon in a web scene.',
    ],
    steps: [
      {
        title: 'Upload Your App Glyph or Pick Squircle',
        body: 'Drop an SVG or PNG app icon, or start with the built-in Squircle shape in the Studio sidebar.',
      },
      {
        title: 'Choose Glass, Clay, or Enamel',
        body: 'Test Glossy Jelly, Soft Clay, Liquid Glass, or Anodized Metal presets and adjust bevel smoothness.',
      },
      {
        title: 'Export Transparent PNG',
        body: 'Download a clean 1024px transparent PNG (or 4K with Pro) ready for Figma, Framer, or Xcode assets.',
      },
    ],
    faqs: [
      {
        q: 'Can I upload a PNG app icon instead of an SVG?',
        a: 'Yes. Luster3D accepts both SVG vector files and PNG images, converting the silhouette into a beveled 3D app icon in your browser.',
      },
      {
        q: 'What resolution can I export my 3D app icon at?',
        a: 'Free exports support 512px and 1024px PNGs with transparent or solid backgrounds and no watermark. Pro mode unlocks 2K (2048px) and 4K (4096px) PNGs.',
      },
      {
        q: 'How do I get rounded macOS-style squircle edges?',
        a: 'Select the Squircle shape or upload a rounded-square SVG, then increase the Bevel slider in the Geometry panel to soften the front and back edges.',
      },
    ],
  },
  {
    slug: 'spinning-logo',
    keyword: '3d spinning logo',
    navLabel: '3D Spinning Logo',
    title: '3D Spinning Logo Maker — Animate & Export WebM Loops | Luster3D',
    description:
      'Turn any flat logo into a 3D spinning logo online. Adjust rotation speed, metallic or glass shaders, and export looping WebM videos in your browser.',
    h1: 'Make a 3D Spinning Logo in Seconds',
    heroSubtitle:
      'Convert your SVG or PNG brand mark into a smooth 3D spinning logo with Orbit, Spin, Tumble, Reveal, or Pulse animation and export as a WebM video loop.',
    preset: {
      svgContent: SPINNING_MARK_SVG,
      colorPreset: 'chrome-liquid',
      envMode: 'auto',
      bgColor: '#18181b',
      bgMode: 'dark',
      depth: 0.18,
      bevel: 0.1,
      shine: 0.5,
      motionMode: 'spin',
      motionPlaying: false,
      ctaLabel: 'Open Spinning Logo in Studio',
    },
    overviewHeading: 'Animate Your Logo Without Keyframes',
    overviewParagraphs: [
      'A 3D spinning logo brings motion to hero headers, loading states, pitch decks, and social media reels. Luster3D includes five built-in animation modes—Spin, Orbit, Tumble, Reveal, and Pulse—so you can preview smooth 360-degree rotation without timeline keyframing.',
      'Pair the Spin preset with Liquid Chrome, Solar Gold, or Copper studio lighting to catch realistic reflections as your mark rotates. When you are ready, record a 3s, 4s, 6s, or 8s WebM (VP9) loop directly in the browser.',
    ],
    steps: [
      {
        title: 'Import Your Brand Mark',
        body: 'Upload your company SVG or PNG logo, or paste raw SVG code straight from Figma or Illustrator.',
      },
      {
        title: 'Enable Spin & Tune Speed',
        body: 'Select the Spin motion preset, adjust playback speed, and pick a reflective metal or glossy finish.',
      },
      {
        title: 'Record WebM Video Loop',
        body: 'Open Export > Video to render a 720p 30fps WebM loop for free (or 1080p 60fps watermark-free in Pro).',
      },
    ],
    faqs: [
      {
        q: 'What video format does the 3D spinning logo export?',
        a: 'Luster3D records live WebGL frames into WebM (VP9) video in 3s, 4s, 6s, or 8s durations.',
      },
      {
        q: 'Is there a watermark on spinning logo videos?',
        a: 'Free mode adds a small watermark to 720p 30fps WebM exports on non-brand icons. Pro mode unlocks watermark-free 1080p 60fps WebM exports.',
      },
      {
        q: 'Can I control how fast the logo spins?',
        a: 'Yes. Use the Motion Speed slider in the Studio right inspector to slow down or speed up the Spin, Orbit, Tumble, Reveal, or Pulse animation.',
      },
    ],
  },
  {
    slug: 'svg-to-3d',
    keyword: 'logo to 3d model',
    navLabel: 'SVG to 3D Model',
    title: 'SVG Logo to 3D Model Converter — Export GLB Online | Luster3D',
    description:
      'Convert any SVG logo to a 3D model online for free. Extrude vector paths with custom depth, bevel, and PBR materials, then export .glb for Blender or web.',
    h1: 'Convert an SVG Logo to a 3D Model',
    heroSubtitle:
      'Extrude clean vector SVG paths into a beveled 3D mesh with PBR materials and export directly as .glb for Three.js, React Three Fiber, or Blender.',
    preset: {
      svgContent: VECTOR_LOGO_SVG,
      colorPreset: 'copper',
      envMode: 'auto',
      bgColor: '#212121',
      bgMode: 'dark',
      depth: 0.2,
      bevel: 0.08,
      shine: 0.36,
      motionMode: 'orbit',
      motionPlaying: false,
      ctaLabel: 'Convert SVG to 3D in Studio',
    },
    overviewHeading: 'Clean Vector-to-Mesh Extrusion in Your Browser',
    overviewParagraphs: [
      'Turning a flat logo into a 3D model usually means importing paths into desktop CAD or 3D software, fixing normals, and setting up materials. Luster3D parses your SVG paths directly in the browser, extrudes them into a clean 3D mesh, and applies physically based shaders immediately.',
      'Once your geometry looks right, open Export > 3D to download a binary glTF (.glb) file with PBR material properties included for free, or choose .obj and .stl in Pro mode for universal 3D workflows and 3D printing.',
    ],
    steps: [
      {
        title: 'Drop or Paste Your SVG',
        body: 'Upload an .svg file or paste SVG markup copied from Figma, Illustrator, or Sketch.',
      },
      {
        title: 'Set Extrusion Depth & Bevel',
        body: 'Adjust thickness, bevel edges, and PBR material presets like Copper, Titanium, or Carbon Fibre.',
      },
      {
        title: 'Download .GLB 3D Model',
        body: 'Export a .glb file for free to use in Three.js, Webflow, Spline, or Blender, or export .obj/.stl in Pro.',
      },
    ],
    faqs: [
      {
        q: 'Which 3D model formats can I export from an SVG?',
        a: 'Binary glTF (.glb) with PBR materials is free to export. Wavefront (.obj) and 3D-print-ready (.stl) formats are available in Pro mode.',
      },
      {
        q: 'Does Luster3D keep my SVG sharp when converting to 3D?',
        a: 'Yes. Vector paths are tessellated directly from your SVG geometry rather than rasterized, keeping edges crisp at any zoom level.',
      },
      {
        q: 'Can I open the exported .glb in Blender or Three.js?',
        a: 'Yes. Standard .glb files import directly into Blender, Three.js, React Three Fiber, and most modern web 3D viewers.',
      },
    ],
  },
];

export function getUseCaseBySlug(slug: string): UseCasePageData | undefined {
  return USE_CASE_PAGES.find((p) => p.slug === slug);
}
