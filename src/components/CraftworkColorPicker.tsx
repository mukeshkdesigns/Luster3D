import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pipette } from 'lucide-react';

interface CraftworkColorPickerProps {
  value: string;
  onChange: (hex: string) => void;
}

const PRESET_SWATCHES = [
  '#111111',
  '#6B7280',
  '#FFFFFF',
  '#EF4444',
  '#F97316',
  '#EAB308',
  '#22C55E',
  '#14B8A6',
  '#0EA5E9',
  '#6366F1',
  '#A855F7',
  '#EC4899',
];

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [33, 33, 33];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : d / max;
  return [h, s, max];
}

function hsvToHex(h: number, s: number, v: number): string {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  const toHex = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export const CraftworkColorPicker: React.FC<CraftworkColorPickerProps> = ({
  value,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const [hsv, setHsv] = useState<[number, number, number]>(() =>
    rgbToHsv(...hexToRgb(value))
  );
  const [hexDraft, setHexDraft] = useState(value.toUpperCase());

  const wrapRef = useRef<HTMLDivElement>(null);
  const svRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const clean = value.toUpperCase();
    setHexDraft(clean);
    setHsv((prev) => {
      const next = rgbToHsv(...hexToRgb(clean));
      // Preserve hue when saturation or value is 0
      return [next[1] === 0 ? prev[0] : next[0], next[1], next[2]];
    });
  }, [value]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const updateFromSv = useCallback(
    (clientX: number, clientY: number) => {
      const rect = svRef.current?.getBoundingClientRect();
      if (!rect) return;
      const s = clamp((clientX - rect.left) / rect.width, 0, 1);
      const v = clamp(1 - (clientY - rect.top) / rect.height, 0, 1);
      setHsv((prev) => {
        const next: [number, number, number] = [prev[0], s, v];
        onChange(hsvToHex(...next));
        return next;
      });
    },
    [onChange]
  );

  const updateFromHue = useCallback(
    (clientX: number) => {
      const rect = hueRef.current?.getBoundingClientRect();
      if (!rect) return;
      const h = clamp(((clientX - rect.left) / rect.width) * 360, 0, 359.9);
      setHsv((prev) => {
        const next: [number, number, number] = [h, prev[1], prev[2]];
        onChange(hsvToHex(...next));
        return next;
      });
    },
    [onChange]
  );

  const startDrag = (
    e: React.PointerEvent,
    updater: (x: number, y: number) => void
  ) => {
    e.preventDefault();
    updater(e.clientX, e.clientY);
    const onMove = (ev: PointerEvent) => updater(ev.clientX, ev.clientY);
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleEyedropper = async () => {
    const EyeDropperCtor = (
      window as unknown as {
        EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> };
      }
    ).EyeDropper;
    if (!EyeDropperCtor) return;
    try {
      const result = await new EyeDropperCtor().open();
      if (result?.sRGBHex) {
        onChange(result.sRGBHex.toUpperCase());
      }
    } catch {
      // User cancelled eyedropper
    }
  };

  const hueColor = hsvToHex(hsv[0], 1, 1);

  return (
    <div className="cw-color-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`cw-color-trigger ${open ? 'open' : ''}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span
          className="cw-color-swatch"
          style={{ backgroundColor: value }}
        />
        <span className="cw-color-hex tabular">{value.toUpperCase()}</span>
      </button>

      {open && (
        <div className="cw-color-popover" role="dialog" aria-label="Color picker">
          <div
            ref={svRef}
            className="cw-hsv-area"
            style={{ backgroundColor: hueColor }}
            onPointerDown={(e) => startDrag(e, updateFromSv)}
          >
            <div className="cw-hsv-white" />
            <div className="cw-hsv-black" />
            <span
              className="cw-picker-thumb"
              style={{
                left: `${hsv[1] * 100}%`,
                top: `${(1 - hsv[2]) * 100}%`,
                backgroundColor: value,
              }}
            />
          </div>

          <div
            ref={hueRef}
            className="cw-hue-bar"
            onPointerDown={(e) => startDrag(e, (x) => updateFromHue(x))}
          >
            <span
              className="cw-picker-thumb"
              style={{
                left: `${(hsv[0] / 360) * 100}%`,
                top: '50%',
                backgroundColor: hueColor,
              }}
            />
          </div>

          <div className="cw-swatch-grid">
            {PRESET_SWATCHES.map((hex) => (
              <button
                key={hex}
                type="button"
                title={hex}
                className={`cw-swatch-btn ${
                  value.toUpperCase() === hex ? 'active' : ''
                }`}
                style={{ backgroundColor: hex }}
                onClick={() => onChange(hex)}
              />
            ))}
          </div>

          <div className="cw-hex-row">
            <input
              type="text"
              className="cw-hex-input"
              value={hexDraft}
              maxLength={7}
              spellCheck={false}
              onChange={(e) => {
                const raw = e.target.value.toUpperCase();
                setHexDraft(raw);
                if (/^#[0-9A-F]{6}$/.test(raw)) {
                  onChange(raw);
                }
              }}
              onBlur={() => setHexDraft(value.toUpperCase())}
            />
            {'EyeDropper' in window && (
              <button
                type="button"
                className="cw-eyedropper-btn"
                title="Pick a color from the screen"
                aria-label="Pick a color from the screen"
                onClick={handleEyedropper}
              >
                <Pipette size={14} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
