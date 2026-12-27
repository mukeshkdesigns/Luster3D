import { MotionMode } from '../components/ChromeViewport';
import { SceneEnvironment } from './studioEnv';

export interface UseCasePageData {
  slug: '3d-app-icon-maker' | 'spinning-logo' | 'svg-to-3d';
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
    slug: '3d-app-icon-maker',
    keyword: '3d app icon',
    navLabel: '3D App Icon',
    title: 'Free 3D App Icon Maker Online (SVG & PNG) | Luster3D',
    description:
      'Make a 3D app icon online from any SVG or PNG. Pick a glossy, matte or glass tile, style materials and lighting, then export. Try Luster3D.',
    h1: 'Free 3D App Icon Maker Online',
    heroSubtitle:
      'Turn a flat logo or icon into a 3D app icon in your browser. Drop in an SVG or PNG, place it on a 3D app icon tile, then style the material, lighting and background. Luster3D is a 3D app icon generator for developers, designers and founders who want depth without learning 3D modeling software.',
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
      ctaLabel: 'Open the 3D App Icon Studio',
    },
    overviewHeading: 'Edit a 3D icon online',
    overviewParagraphs: [
      'Fine-tune every part of your 3D app icon in the browser and see changes in the preview before you export. There is no modeling software to install.',
    ],
    steps: [
      {
        title: 'Add your artwork',
        body: 'Drop an SVG or PNG into the Import tab, or start from the Icons, Shapes or Text tabs.',
      },
      {
        title: 'Set up the tile',
        body: 'Choose a tile color and a Glossy, Matte or Glass finish. Adjust Tile Roundness, Tile Thickness, Tile Edge and Logo Distance.',
      },
      {
        title: 'Style the icon',
        body: 'Pick a material such as Frosted Rainbow, then tune the lighting and background.',
      },
      {
        title: 'Export',
        body: 'Choose the 1:1 aspect ratio and click Export.',
      },
    ],
    faqs: [
      {
        q: 'How do I make a 3D app icon online?',
        a: 'Import an SVG or PNG into Luster3D, set up the app icon tile, choose a material and lighting, then click Export.',
      },
      {
        q: 'Do I need Blender or 3D design skills?',
        a: 'No. You control the tile, material, lighting and depth with presets and sliders in your browser.',
      },
      {
        q: 'Can I turn a PNG into a 3D icon?',
        a: 'Yes. Luster3D accepts PNG and SVG files, and your imported file stays in your browser. A clean silhouette on a transparent background usually gives the best result.',
      },
      {
        q: 'Is SVG or PNG better for a 3D icon?',
        a: 'SVG is usually better because vector edges stay sharp. Use a large, clean PNG if you do not have a vector file.',
      },
      {
        q: 'What size should an app icon be?',
        a: 'Prepare a 1024 × 1024 px image for the Apple App Store and a 512 × 512 px image for the Google Play listing.',
      },
      {
        q: 'Should an iOS app icon have rounded corners?',
        a: 'No. App Store artwork should be a full square with a solid background, because Apple applies the rounded shape. A rounded 3D tile works well for websites and mockups. For the App Store, crop your export so no transparent area or rounded tile edge remains.',
      },
      {
        q: 'Can I make a 3D icon with a transparent background?',
        a: 'Yes. In the Background panel, choose Transparent before you export. Use it for websites, presentations and mockups, not for your App Store icon.',
      },
      {
        q: 'Can I use a 3D icon as my Android app icon?',
        a: 'You can use it for the Google Play listing. Android launcher icons also need separate foreground and background layers, which you can set up in Android Studio.',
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
