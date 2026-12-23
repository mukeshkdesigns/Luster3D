import React, { useEffect, useRef } from 'react';
import {
  registerCopperOrbitCanvas,
  unregisterCopperOrbitCanvas,
} from '../engine/thumbnailRenderer';

interface CopperOrbitIconProps {
  id: string;
  svg: string;
  index: number;
  alt: string;
}

/**
 * Renders a live 3D Copper icon with autoplaying Orbit motion onto a lightweight
 * 2D canvas driven by the shared offscreen WebGL grid renderer.
 */
export const CopperOrbitIcon: React.FC<CopperOrbitIconProps> = ({
  id,
  svg,
  index,
  alt,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    registerCopperOrbitCanvas(id, canvas, svg, index);
    return () => unregisterCopperOrbitCanvas(id, canvas);
  }, [id, svg, index]);

  return (
    <canvas
      ref={canvasRef}
      width={400}
      height={400}
      aria-label={alt}
      className="tp-cell-3d-img"
    />
  );
};
