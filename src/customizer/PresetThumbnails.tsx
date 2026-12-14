/**
 * MaSanaa Custom Studio — Live Flag & Pattern Canvas Thumbnails
 * Author: MULWA
 */

import { useEffect, useRef } from 'react';
import {
  COUNTRY_FLAGS,
  STUDIO_BEAD_COLORS,
  StudioPatternPreset,
} from './customizerData';

export function FlagThumbnail({ flagName }: { flagName: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const evalFlag = COUNTRY_FLAGS[flagName];
    if (!canvas || !evalFlag) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 48;
    canvas.height = 30;
    for (let r = 0; r < 20; r++) {
      for (let c = 0; c < 24; c++) {
        const colorIdx = evalFlag((c + 0.5) / 24, (r + 0.5) / 20);
        ctx.fillStyle = STUDIO_BEAD_COLORS[colorIdx]?.hex || '#141414';
        ctx.fillRect(c * 2, r * 1.5, 2, 1.5);
      }
    }
  }, [flagName]);

  return (
    <canvas
      ref={canvasRef}
      width={48}
      height={30}
      aria-hidden="true"
      className="w-full rounded-[4px] border border-black/10 dark:border-white/10 block"
    />
  );
}

export function PatternThumbnail({
  preset,
  activeColor,
}: {
  preset: StudioPatternPreset;
  activeColor: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 72;
    canvas.height = 36;
    ctx.clearRect(0, 0, 72, 36);
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 12; c++) {
        const colorIdx = preset.compute(r, c, 6, activeColor);
        ctx.fillStyle = STUDIO_BEAD_COLORS[colorIdx]?.hex || '#141414';
        ctx.fillRect(c * 6, r * 6, 5, 5);
      }
    }
  }, [preset, activeColor]);

  return (
    <canvas
      ref={canvasRef}
      width={72}
      height={36}
      aria-hidden="true"
      className="w-full rounded-[4px] block"
    />
  );
}
