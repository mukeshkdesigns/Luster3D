export type MotionMode =
  | 'orbit'
  | 'spin'
  | 'tumble'
  | 'reveal'
  | 'pulse'
  | 'float'
  | 'flip'
  | 'sway'
  | 'turntable'
  | 'snap'
  | 'bounce'
  | 'wobble'
  | 'pendulum'
  | 'spiral'
  | 'zoom'
  // 1. Zoom
  | 'zoom-in'
  | 'zoom-out'
  | 'zoom-in-out'
  | 'zoom-in-slightly'
  | 'zoom-out-slightly'
  | 'zoom-in-fast'
  | 'zoom-out-fast'
  | 'zoom-in-bounce'
  | 'zoom-out-bounce'
  // 2. Fade
  | 'fade-in'
  | 'fade-out'
  | 'fade-in-out'
  | 'fade-in-up'
  | 'fade-in-down'
  | 'fade-in-left'
  | 'fade-in-right'
  // 3. Slide
  | 'slide-in-left'
  | 'slide-in-right'
  | 'slide-in-up'
  | 'slide-in-down'
  | 'slide-out-left'
  | 'slide-out-right'
  | 'slide-out-up'
  | 'slide-out-down'
  // 4. Rotate
  | 'rotate-in'
  | 'rotate-out'
  | 'rotate-360'
  | 'rotate-cw'
  | 'rotate-ccw'
  | 'rotate-in-left'
  | 'rotate-in-right'
  // 5. Bounce
  | 'bounce-in'
  | 'bounce-out'
  | 'bounce-up'
  | 'bounce-down'
  | 'bounce-left'
  | 'bounce-right'
  // 6. Flip
  | 'flip-in-x'
  | 'flip-in-y'
  | 'flip-out-x'
  | 'flip-out-y'
  | 'flip-horizontal'
  | 'flip-vertical'
  // 7. Attention / Emphasis
  | 'shake'
  | 'swing'
  | 'jello'
  | 'flash'
  | 'heartbeat'
  | 'rubber-band'
  | 'tada'
  | 'head-shake'
  // 8. Special / Creative
  | 'blur-in'
  | 'blur-out'
  | 'blur-in-out'
  | 'elastic-in'
  | 'elastic-out'
  | 'skew-in'
  | 'skew-out'
  | 'swing-in'
  | 'swing-out'
  | 'light-speed-in'
  | 'light-speed-out'
  | 'glitch'
  | 'pop-in'
  | 'pop-out';

export type MotionCategory =
  | 'All'
  | 'Classic 3D'
  | 'Zoom'
  | 'Fade'
  | 'Slide'
  | 'Rotate'
  | 'Bounce'
  | 'Flip'
  | 'Attention'
  | 'Creative';

export const MOTION_CATEGORIES: MotionCategory[] = [
  'All',
  'Classic 3D',
  'Zoom',
  'Fade',
  'Slide',
  'Rotate',
  'Bounce',
  'Flip',
  'Attention',
  'Creative',
];

export interface MotionPresetItem {
  id: MotionMode;
  label: string;
  category: Exclude<MotionCategory, 'All'>;
  preview: string;
}

export const MOTION_PRESETS: MotionPresetItem[] = [
  // Classic 3D
  { id: 'orbit', label: 'Orbit', category: 'Classic 3D', preview: 'orbit' },
  { id: 'spin', label: 'Spin', category: 'Classic 3D', preview: 'spin' },
  { id: 'tumble', label: 'Tumble', category: 'Classic 3D', preview: 'tumble' },
  { id: 'reveal', label: 'Reveal', category: 'Classic 3D', preview: 'reveal' },
  { id: 'float', label: 'Float', category: 'Classic 3D', preview: 'float' },
  { id: 'sway', label: 'Sway', category: 'Classic 3D', preview: 'sway' },
  { id: 'turntable', label: 'Turntable', category: 'Classic 3D', preview: 'turntable' },
  { id: 'snap', label: 'Snap Spin', category: 'Classic 3D', preview: 'snap' },
  { id: 'pendulum', label: 'Pendulum', category: 'Classic 3D', preview: 'pendulum' },
  { id: 'spiral', label: 'Spiral', category: 'Classic 3D', preview: 'spiral' },

  // 1. Zoom
  { id: 'zoom', label: 'Zoom', category: 'Zoom', preview: 'zoom' },
  { id: 'zoom-in', label: 'Zoom In', category: 'Zoom', preview: 'zoom' },
  { id: 'zoom-out', label: 'Zoom Out', category: 'Zoom', preview: 'zoom' },
  { id: 'zoom-in-out', label: 'Zoom In & Out', category: 'Zoom', preview: 'zoom' },
  { id: 'zoom-in-slightly', label: 'Zoom In Slightly', category: 'Zoom', preview: 'zoom' },
  { id: 'zoom-out-slightly', label: 'Zoom Out Slightly', category: 'Zoom', preview: 'zoom' },
  { id: 'zoom-in-fast', label: 'Zoom In Fast', category: 'Zoom', preview: 'zoom' },
  { id: 'zoom-out-fast', label: 'Zoom Out Fast', category: 'Zoom', preview: 'zoom' },
  { id: 'zoom-in-bounce', label: 'Zoom In Bounce', category: 'Zoom', preview: 'bounce' },
  { id: 'zoom-out-bounce', label: 'Zoom Out Bounce', category: 'Zoom', preview: 'bounce' },

  // 2. Fade
  { id: 'fade-in', label: 'Fade In', category: 'Fade', preview: 'pulse' },
  { id: 'fade-out', label: 'Fade Out', category: 'Fade', preview: 'pulse' },
  { id: 'fade-in-out', label: 'Fade In & Out', category: 'Fade', preview: 'pulse' },
  { id: 'fade-in-up', label: 'Fade In Up', category: 'Fade', preview: 'float' },
  { id: 'fade-in-down', label: 'Fade In Down', category: 'Fade', preview: 'float' },
  { id: 'fade-in-left', label: 'Fade In Left', category: 'Fade', preview: 'sway' },
  { id: 'fade-in-right', label: 'Fade In Right', category: 'Fade', preview: 'sway' },

  // 3. Slide
  { id: 'slide-in-left', label: 'Slide In Left', category: 'Slide', preview: 'sway' },
  { id: 'slide-in-right', label: 'Slide In Right', category: 'Slide', preview: 'sway' },
  { id: 'slide-in-up', label: 'Slide In Up', category: 'Slide', preview: 'float' },
  { id: 'slide-in-down', label: 'Slide In Down', category: 'Slide', preview: 'float' },
  { id: 'slide-out-left', label: 'Slide Out Left', category: 'Slide', preview: 'sway' },
  { id: 'slide-out-right', label: 'Slide Out Right', category: 'Slide', preview: 'sway' },
  { id: 'slide-out-up', label: 'Slide Out Up', category: 'Slide', preview: 'float' },
  { id: 'slide-out-down', label: 'Slide Out Down', category: 'Slide', preview: 'float' },

  // 4. Rotate
  { id: 'rotate-in', label: 'Rotate In', category: 'Rotate', preview: 'spin' },
  { id: 'rotate-out', label: 'Rotate Out', category: 'Rotate', preview: 'spin' },
  { id: 'rotate-360', label: 'Rotate 360°', category: 'Rotate', preview: 'spin' },
  { id: 'rotate-cw', label: 'Rotate Clockwise', category: 'Rotate', preview: 'spin' },
  { id: 'rotate-ccw', label: 'Rotate Counterclockwise', category: 'Rotate', preview: 'spin' },
  { id: 'rotate-in-left', label: 'Rotate In Left', category: 'Rotate', preview: 'orbit' },
  { id: 'rotate-in-right', label: 'Rotate In Right', category: 'Rotate', preview: 'orbit' },

  // 5. Bounce
  { id: 'bounce', label: 'Bounce', category: 'Bounce', preview: 'bounce' },
  { id: 'bounce-in', label: 'Bounce In', category: 'Bounce', preview: 'bounce' },
  { id: 'bounce-out', label: 'Bounce Out', category: 'Bounce', preview: 'bounce' },
  { id: 'bounce-up', label: 'Bounce Up', category: 'Bounce', preview: 'bounce' },
  { id: 'bounce-down', label: 'Bounce Down', category: 'Bounce', preview: 'bounce' },
  { id: 'bounce-left', label: 'Bounce Left', category: 'Bounce', preview: 'sway' },
  { id: 'bounce-right', label: 'Bounce Right', category: 'Bounce', preview: 'sway' },

  // 6. Flip
  { id: 'flip', label: 'Flip', category: 'Flip', preview: 'flip' },
  { id: 'flip-in-x', label: 'Flip In X', category: 'Flip', preview: 'flip' },
  { id: 'flip-in-y', label: 'Flip In Y', category: 'Flip', preview: 'spin' },
  { id: 'flip-out-x', label: 'Flip Out X', category: 'Flip', preview: 'flip' },
  { id: 'flip-out-y', label: 'Flip Out Y', category: 'Flip', preview: 'spin' },
  { id: 'flip-horizontal', label: 'Flip Horizontal', category: 'Flip', preview: 'spin' },
  { id: 'flip-vertical', label: 'Flip Vertical', category: 'Flip', preview: 'flip' },

  // 7. Attention / Emphasis
  { id: 'pulse', label: 'Pulse', category: 'Attention', preview: 'pulse' },
  { id: 'shake', label: 'Shake', category: 'Attention', preview: 'wobble' },
  { id: 'swing', label: 'Swing', category: 'Attention', preview: 'pendulum' },
  { id: 'wobble', label: 'Wobble', category: 'Attention', preview: 'wobble' },
  { id: 'jello', label: 'Jello', category: 'Attention', preview: 'wobble' },
  { id: 'flash', label: 'Flash', category: 'Attention', preview: 'pulse' },
  { id: 'heartbeat', label: 'Heartbeat', category: 'Attention', preview: 'pulse' },
  { id: 'rubber-band', label: 'Rubber Band', category: 'Attention', preview: 'pulse' },
  { id: 'tada', label: 'Tada', category: 'Attention', preview: 'wobble' },
  { id: 'head-shake', label: 'Head Shake', category: 'Attention', preview: 'sway' },

  // 8. Special / Creative
  { id: 'blur-in', label: 'Blur In', category: 'Creative', preview: 'reveal' },
  { id: 'blur-out', label: 'Blur Out', category: 'Creative', preview: 'reveal' },
  { id: 'blur-in-out', label: 'Blur In & Out', category: 'Creative', preview: 'reveal' },
  { id: 'elastic-in', label: 'Elastic In', category: 'Creative', preview: 'bounce' },
  { id: 'elastic-out', label: 'Elastic Out', category: 'Creative', preview: 'bounce' },
  { id: 'skew-in', label: 'Skew In', category: 'Creative', preview: 'wobble' },
  { id: 'skew-out', label: 'Skew Out', category: 'Creative', preview: 'wobble' },
  { id: 'swing-in', label: 'Swing In', category: 'Creative', preview: 'pendulum' },
  { id: 'swing-out', label: 'Swing Out', category: 'Creative', preview: 'pendulum' },
  { id: 'light-speed-in', label: 'Light Speed In', category: 'Creative', preview: 'snap' },
  { id: 'light-speed-out', label: 'Light Speed Out', category: 'Creative', preview: 'snap' },
  { id: 'glitch', label: 'Glitch', category: 'Creative', preview: 'wobble' },
  { id: 'pop-in', label: 'Pop In', category: 'Creative', preview: 'zoom' },
  { id: 'pop-out', label: 'Pop Out', category: 'Creative', preview: 'zoom' },
];

export interface MotionTransform {
  x: number;
  y: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  opacity: number;
}

const easeOutCubic = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const easeOutBack = (x: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const p = Math.min(1, Math.max(0, x));
  return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
};
const easeOutBounce = (x: number) => {
  let n = Math.min(1, Math.max(0, x));
  const n1 = 7.5625;
  const d1 = 2.75;
  if (n < 1 / d1) return n1 * n * n;
  if (n < 2 / d1) { n -= 1.5 / d1; return n1 * n * n + 0.75; }
  if (n < 2.5 / d1) { n -= 2.25 / d1; return n1 * n * n + 0.9375; }
  n -= 2.625 / d1;
  return n1 * n * n + 0.984375;
};
const easeOutElastic = (x: number) => {
  const p = Math.min(1, Math.max(0, x));
  if (p === 0 || p === 1) return p;
  return Math.pow(2, -10 * p) * Math.sin((p * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1;
};

export function computeMotionTransform(mode: MotionMode, t: number): MotionTransform {
  let x = 0;
  let y = 0;
  let rotX = 0;
  let rotY = 0;
  let rotZ = 0;
  let scaleX = 1;
  let scaleY = 1;
  let scaleZ = 1;
  let opacity = 1;

  const cycle = (t * 0.48) % 1;
  const inP = Math.min(1, cycle * 1.45);
  const outP = Math.max(0, (cycle - 0.3) / 0.7);
  const wave = (Math.sin(t * 2.2 - Math.PI / 2) + 1) * 0.5;

  switch (mode) {
    // Classic 3D
    case 'orbit':
      y = Math.sin(t * 1.4) * 0.14;
      rotX = Math.cos(t * 0.7) * 0.14;
      rotY = Math.sin(t * 0.85) * 0.45;
      break;
    case 'spin':
      rotY = t * 1.15;
      break;
    case 'tumble':
      rotX = Math.sin(t * 0.9) * 0.6;
      rotY = t * 1.05;
      rotZ = Math.cos(t * 0.7) * 0.3;
      break;
    case 'reveal': {
      const e = easeOutCubic(inP);
      y = (1 - e) * -0.25;
      rotY = (1 - e) * -Math.PI * 0.9 + Math.sin(t * 1.1) * 0.12;
      scaleX = scaleY = scaleZ = 0.72 + e * 0.28;
      break;
    }
    case 'float':
      y = Math.sin(t * 1.6) * 0.16;
      rotZ = Math.sin(t * 0.8) * 0.08;
      rotY = Math.sin(t * 0.5) * 0.14;
      break;
    case 'sway':
      rotY = Math.sin(t * 1.5) * 0.55;
      rotZ = Math.sin(t * 1.5) * 0.12;
      break;
    case 'turntable':
      rotX = 0.28;
      rotY = t * 1.1;
      break;
    case 'snap': {
      const p = (t * 0.45) % 1;
      const e = p < 0.65 ? (1 - Math.cos((p / 0.65) * Math.PI)) * 0.5 : 1;
      rotY = (Math.floor(t * 0.45) + e) * Math.PI * 2;
      break;
    }
    case 'pendulum':
      rotZ = Math.sin(t * 1.8) * 0.34;
      y = Math.cos(t * 3.6) * 0.04;
      rotY = Math.sin(t * 1.8) * 0.22;
      break;
    case 'spiral':
      rotY = t * 1.35;
      y = Math.sin(t * 1.6) * 0.14;
      rotX = Math.sin(t * 0.8) * 0.18;
      break;

    // 1. Zoom
    case 'zoom':
      scaleX = scaleY = scaleZ = 0.84 + wave * 0.24;
      rotY = Math.sin(t * 0.8) * 0.35;
      break;
    case 'zoom-in': {
      const e = easeOutCubic(inP);
      scaleX = scaleY = scaleZ = 0.35 + e * 0.65;
      opacity = Math.min(1, inP * 1.8);
      break;
    }
    case 'zoom-out': {
      const e = easeOutCubic(outP);
      scaleX = scaleY = scaleZ = 1 - e * 0.65;
      opacity = 1 - e;
      break;
    }
    case 'zoom-in-out':
      scaleX = scaleY = scaleZ = 0.72 + wave * 0.42;
      break;
    case 'zoom-in-slightly':
      scaleX = scaleY = scaleZ = 0.94 + easeOutCubic(inP) * 0.12;
      break;
    case 'zoom-out-slightly':
      scaleX = scaleY = scaleZ = 1.08 - easeOutCubic(inP) * 0.12;
      break;
    case 'zoom-in-fast': {
      const fast = Math.min(1, ((t * 0.85) % 1) * 1.8);
      scaleX = scaleY = scaleZ = 0.25 + easeOutCubic(fast) * 0.75;
      break;
    }
    case 'zoom-out-fast': {
      const fast = Math.min(1, ((t * 0.85) % 1) * 1.8);
      scaleX = scaleY = scaleZ = 1.1 - easeOutCubic(fast) * 0.75;
      break;
    }
    case 'zoom-in-bounce': {
      const b = easeOutBounce(inP);
      scaleX = scaleY = scaleZ = 0.3 + b * 0.7;
      break;
    }
    case 'zoom-out-bounce': {
      const b = easeOutBounce(outP);
      scaleX = scaleY = scaleZ = 1 - b * 0.65;
      break;
    }

    // 2. Fade
    case 'fade-in':
      opacity = easeOutCubic(inP);
      break;
    case 'fade-out':
      opacity = 1 - easeOutCubic(outP);
      break;
    case 'fade-in-out':
      opacity = 0.15 + wave * 0.85;
      break;
    case 'fade-in-up': {
      const e = easeOutCubic(inP);
      y = (1 - e) * -0.45;
      opacity = e;
      break;
    }
    case 'fade-in-down': {
      const e = easeOutCubic(inP);
      y = (1 - e) * 0.45;
      opacity = e;
      break;
    }
    case 'fade-in-left': {
      const e = easeOutCubic(inP);
      x = (1 - e) * -0.55;
      opacity = e;
      break;
    }
    case 'fade-in-right': {
      const e = easeOutCubic(inP);
      x = (1 - e) * 0.55;
      opacity = e;
      break;
    }

    // 3. Slide
    case 'slide-in-left':
      x = (1 - easeOutCubic(inP)) * -0.9;
      break;
    case 'slide-in-right':
      x = (1 - easeOutCubic(inP)) * 0.9;
      break;
    case 'slide-in-up':
      y = (1 - easeOutCubic(inP)) * -0.75;
      break;
    case 'slide-in-down':
      y = (1 - easeOutCubic(inP)) * 0.75;
      break;
    case 'slide-out-left':
      x = easeOutCubic(outP) * -0.9;
      break;
    case 'slide-out-right':
      x = easeOutCubic(outP) * 0.9;
      break;
    case 'slide-out-up':
      y = easeOutCubic(outP) * 0.75;
      break;
    case 'slide-out-down':
      y = easeOutCubic(outP) * -0.75;
      break;

    // 4. Rotate
    case 'rotate-in': {
      const e = easeOutCubic(inP);
      rotZ = (1 - e) * Math.PI * 1.2;
      scaleX = scaleY = scaleZ = 0.5 + e * 0.5;
      opacity = e;
      break;
    }
    case 'rotate-out': {
      const e = easeOutCubic(outP);
      rotZ = -e * Math.PI * 1.2;
      scaleX = scaleY = scaleZ = 1 - e * 0.5;
      opacity = 1 - e;
      break;
    }
    case 'rotate-360':
      rotZ = ((t * 0.5) % 1) * Math.PI * 2;
      break;
    case 'rotate-cw':
      rotZ = -t * 1.35;
      break;
    case 'rotate-ccw':
      rotZ = t * 1.35;
      break;
    case 'rotate-in-left': {
      const e = easeOutCubic(inP);
      x = (1 - e) * -0.6;
      rotZ = (1 - e) * 1.1;
      opacity = e;
      break;
    }
    case 'rotate-in-right': {
      const e = easeOutCubic(inP);
      x = (1 - e) * 0.6;
      rotZ = (1 - e) * -1.1;
      opacity = e;
      break;
    }

    // 5. Bounce
    case 'bounce': {
      const b = Math.abs(Math.sin(t * 2.2));
      y = b * 0.22 - 0.06;
      scaleX = scaleY = scaleZ = 1 + (1 - b) * 0.04;
      rotY = Math.sin(t * 1.1) * 0.14;
      break;
    }
    case 'bounce-in': {
      const b = easeOutBounce(inP);
      scaleX = scaleY = scaleZ = 0.3 + b * 0.7;
      break;
    }
    case 'bounce-out': {
      const b = easeOutBounce(outP);
      scaleX = scaleY = scaleZ = 1 - b * 0.7;
      opacity = 1 - outP;
      break;
    }
    case 'bounce-up':
      y = Math.abs(Math.sin(t * 2.4)) * 0.28 - 0.04;
      break;
    case 'bounce-down':
      y = -Math.abs(Math.sin(t * 2.4)) * 0.28 + 0.04;
      break;
    case 'bounce-left':
      x = -Math.abs(Math.sin(t * 2.4)) * 0.28 + 0.04;
      break;
    case 'bounce-right':
      x = Math.abs(Math.sin(t * 2.4)) * 0.28 - 0.04;
      break;

    // 6. Flip
    case 'flip':
      rotX = t * 1.25;
      break;
    case 'flip-in-x':
      rotX = (1 - easeOutCubic(inP)) * Math.PI;
      opacity = Math.min(1, inP * 1.6);
      break;
    case 'flip-in-y':
      rotY = (1 - easeOutCubic(inP)) * Math.PI;
      opacity = Math.min(1, inP * 1.6);
      break;
    case 'flip-out-x':
      rotX = easeOutCubic(outP) * Math.PI;
      opacity = 1 - outP;
      break;
    case 'flip-out-y':
      rotY = easeOutCubic(outP) * Math.PI;
      opacity = 1 - outP;
      break;
    case 'flip-horizontal':
      rotY = Math.sin(t * 1.4) * Math.PI;
      break;
    case 'flip-vertical':
      rotX = Math.sin(t * 1.4) * Math.PI;
      break;

    // 7. Attention / Emphasis
    case 'pulse':
      scaleX = scaleY = scaleZ = 1 + Math.sin(t * 2.4) * 0.06;
      y = Math.sin(t * 2.4) * 0.05;
      rotY = Math.sin(t * 1.2) * 0.18;
      break;
    case 'shake':
      x = Math.sin(t * 14) * 0.09;
      rotZ = Math.sin(t * 14) * 0.06;
      break;
    case 'swing':
      rotZ = Math.sin(t * 2.2) * 0.36;
      break;
    case 'wobble':
      rotX = Math.sin(t * 2.3) * 0.24;
      rotZ = Math.cos(t * 2.3) * 0.24;
      rotY = Math.sin(t * 1.15) * 0.2;
      break;
    case 'jello': {
      const w = Math.sin(t * 4.5) * 0.14;
      scaleX = 1 + w;
      scaleY = 1 - w * 0.85;
      rotZ = w * 0.5;
      break;
    }
    case 'flash':
      opacity = Math.sin(t * 6.5) > -0.2 ? 1 : 0.2;
      break;
    case 'heartbeat': {
      const p = (t * 0.85) % 1;
      const beat = p < 0.15 ? 1.16 : p < 0.3 ? 1.0 : p < 0.45 ? 1.12 : 1.0;
      scaleX = scaleY = scaleZ = beat;
      break;
    }
    case 'rubber-band': {
      const s = Math.sin(t * 3.6);
      scaleX = 1 + s * 0.18;
      scaleY = 1 - s * 0.14;
      break;
    }
    case 'tada': {
      const s = Math.sin(t * 6.0);
      scaleX = scaleY = scaleZ = 1 + Math.abs(s) * 0.1;
      rotZ = s * 0.14;
      break;
    }
    case 'head-shake':
      x = Math.sin(t * 8.0) * 0.08;
      rotY = Math.sin(t * 8.0) * 0.24;
      break;

    // 8. Special / Creative
    case 'blur-in': {
      const e = easeOutCubic(inP);
      scaleX = scaleY = scaleZ = 1.25 - e * 0.25;
      opacity = e;
      break;
    }
    case 'blur-out': {
      const e = easeOutCubic(outP);
      scaleX = scaleY = scaleZ = 1 + e * 0.25;
      opacity = 1 - e;
      break;
    }
    case 'blur-in-out':
      scaleX = scaleY = scaleZ = 0.9 + (1 - wave) * 0.22;
      opacity = 0.2 + wave * 0.8;
      break;
    case 'elastic-in': {
      const e = easeOutElastic(inP);
      scaleX = scaleY = scaleZ = 0.35 + e * 0.65;
      break;
    }
    case 'elastic-out': {
      const e = easeOutElastic(outP);
      scaleX = scaleY = scaleZ = 1 - e * 0.65;
      opacity = 1 - outP;
      break;
    }
    case 'skew-in': {
      const e = easeOutCubic(inP);
      x = (1 - e) * -0.5;
      rotZ = (1 - e) * 0.45;
      scaleX = 1 + (1 - e) * 0.35;
      break;
    }
    case 'skew-out': {
      const e = easeOutCubic(outP);
      x = e * 0.5;
      rotZ = -e * 0.45;
      scaleX = 1 + e * 0.35;
      opacity = 1 - e;
      break;
    }
    case 'swing-in': {
      const e = easeOutCubic(inP);
      rotX = (1 - e) * -1.1;
      opacity = e;
      break;
    }
    case 'swing-out': {
      const e = easeOutCubic(outP);
      rotX = e * 1.1;
      opacity = 1 - e;
      break;
    }
    case 'light-speed-in': {
      const e = easeOutCubic(inP);
      x = (1 - e) * 0.95;
      rotZ = (1 - e) * -0.35;
      opacity = e;
      break;
    }
    case 'light-speed-out': {
      const e = easeOutCubic(outP);
      x = e * 0.95;
      rotZ = e * 0.35;
      opacity = 1 - e;
      break;
    }
    case 'glitch': {
      const step = Math.floor(t * 14);
      const jitter = ((step * 37) % 11) / 11 - 0.5;
      x = Math.abs(jitter) > 0.28 ? jitter * 0.14 : 0;
      y = Math.abs(jitter) > 0.34 ? -jitter * 0.08 : 0;
      rotZ = Math.abs(jitter) > 0.32 ? jitter * 0.14 : 0;
      break;
    }
    case 'pop-in': {
      const e = easeOutBack(inP);
      scaleX = scaleY = scaleZ = 0.2 + e * 0.8;
      break;
    }
    case 'pop-out': {
      const e = easeOutBack(outP);
      scaleX = scaleY = scaleZ = Math.max(0.05, 1 - e * 0.85);
      opacity = 1 - outP;
      break;
    }
  }

  return { x, y, rotX, rotY, rotZ, scaleX, scaleY, scaleZ, opacity };
}
