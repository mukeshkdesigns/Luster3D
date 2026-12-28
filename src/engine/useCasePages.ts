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
    title: '3D Spinning Logo Maker Online (SVG & PNG) | Luster3D',
    description:
      'Turn your SVG or PNG into a 3D spinning logo in your browser. Choose materials and lighting, turn on motion and preview it live.',
    h1: '3D Spinning Logo Maker',
    heroSubtitle:
      'Turn a flat logo into a 3D spinning logo in your browser. Import an SVG or PNG, pick a material and lighting, then watch it rotate in a live preview. No 3D modeling software needed.',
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
      motionPlaying: true,
      ctaLabel: 'Open the Spinning Logo Studio',
    },
    overviewHeading: 'Tips for a clean spin',
    overviewParagraphs: [
      'Use a simple logo with a clear silhouette. Thin lines and small text become hard to read when the logo turns, so use the symbol alone if your full logo is wide or detailed.',
      'Give the logo enough thickness to look solid from the side, and keep lighting and glow moderate. Check the preview through a full turn on both light and dark backgrounds.',
    ],
    steps: [
      {
        title: 'Add your logo',
        body: 'Import an SVG or PNG, or type your brand name in the Text tab.',
      },
      {
        title: 'Style it in 3D',
        body: 'Choose a material, lighting and depth.',
      },
      {
        title: 'Set it spinning',
        body: 'Turn Motion on and check the preview.',
      },
    ],
    faqs: [
      {
        q: 'How do I make my logo spin in 3D?',
        a: 'Import your SVG or PNG, style it, then turn Motion on.',
      },
      {
        q: 'Can I turn a PNG logo into a spinning logo?',
        a: 'Yes. A clean PNG with a transparent background works best. SVG gives sharper edges.',
      },
      {
        q: 'Do I need Blender or After Effects?',
        a: 'No. Materials, lighting and motion are controlled in your browser.',
      },
      {
        q: 'Can I download the animation?',
        a: 'Yes. Export it as a looping WebM video (720p 30fps free, or 1080p 60fps in Pro) for 3s to 8s durations. You can also export still PNG images or .glb 3D models.',
      },
      {
        q: 'Can the background be transparent?',
        a: 'Yes, choose Transparent in the Background panel. Only still PNG exports keep transparency; WebM video exports use a solid background.',
      },
      {
        q: 'Is the 3D spinning logo maker free?',
        a: 'Yes. Free exports include 512px and 1024px transparent PNGs, .glb 3D models, and 720p 30fps WebM videos (with a small corner watermark on non-brand icons). Pro unlocks 2K/4K PNGs, watermark-free 1080p 60fps WebM, OBJ/STL meshes, and Holographic, Glass, and Neon material categories.',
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
