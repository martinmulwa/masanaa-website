/**
 * MaSanaa Custom Studio — Interactive 2D Loom Bead Canvas
 * Author: MULWA
 */

import { forwardRef, useEffect, useRef } from 'react';
import {
  STUDIO_BEAD_COLORS,
  StudioProductId,
  StudioToolId,
} from './customizerData';

interface BeadGridCanvasProps {
  productId: StudioProductId;
  cols: number;
  rows: number;
  grid: number[];
  activeColor: number;
  tool: StudioToolId;
  mirror: boolean;
  zoom: number;
  onPushHistory: () => void;
  onGridChange: (nextGrid: number[]) => void;
  onPickColor: (colorIdx: number) => void;
}

const CELL_PX = 20;

export const BeadGridCanvas = forwardRef<HTMLCanvasElement, BeadGridCanvasProps>(
  function BeadGridCanvas(
    {
      productId,
      cols,
      rows,
      grid,
      activeColor,
      tool,
      mirror,
      zoom,
      onPushHistory,
      onGridChange,
      onPickColor,
    },
    forwardedRef
  ) {
    const internalCanvasRef = useRef<HTMLCanvasElement | null>(null);
    const isDrawingRef = useRef(false);
    const workingGridRef = useRef<number[]>(grid);
    workingGridRef.current = grid;

    const setCanvasRef = (el: HTMLCanvasElement | null) => {
      internalCanvasRef.current = el;
      if (typeof forwardedRef === 'function') {
        forwardedRef(el);
      } else if (forwardedRef) {
        forwardedRef.current = el;
      }
    };

    // Draw 2D bead grid whenever grid, dimensions, mirror guide, or product changes
    useEffect(() => {
      const canvas = internalCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = cols * CELL_PX;
      canvas.height = rows * CELL_PX;

      ctx.fillStyle = '#8d8a86';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < grid.length; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const colorHex = STUDIO_BEAD_COLORS[grid[i]]?.hex || '#141414';

        ctx.fillStyle = colorHex;
        ctx.beginPath();
        ctx.ellipse(
          (col + 0.5) * CELL_PX,
          (row + 0.5) * CELL_PX,
          9,
          8,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      if (mirror) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(canvas.width / 2 - 1, 0, 2, canvas.height);
      }

      if (productId === 'watch') {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.46)';
        const gapWidth = canvas.width * 0.12;
        ctx.fillRect(0, 0, gapWidth, canvas.height);
        ctx.fillRect(canvas.width - gapWidth, 0, gapWidth, canvas.height);
      }
    }, [cols, rows, grid, mirror, productId]);

    const getCellFromEvent = (e: React.PointerEvent<HTMLCanvasElement>): [number, number] | null => {
      const canvas = internalCanvasRef.current;
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      const col = Math.floor(((e.clientX - rect.left) / rect.width) * cols);
      const row = Math.floor(((e.clientY - rect.top) / rect.height) * rows);
      if (col < 0 || col >= cols || row < 0 || row >= rows) return null;
      return [col, row];
    };

    const paintCell = (col: number, row: number) => {
      const idx = row * cols + col;
      const mirrorCol = cols - 1 - col;
      const mirrorIdx = row * cols + mirrorCol;
      const current = workingGridRef.current;

      if (
        current[idx] === activeColor &&
        (!mirror || current[mirrorIdx] === activeColor)
      ) {
        return;
      }

      const next = [...current];
      next[idx] = activeColor;
      if (mirror) {
        next[mirrorIdx] = activeColor;
      }
      workingGridRef.current = next;
      onGridChange(next);
    };

    const floodFill = (startCol: number, startRow: number) => {
      const current = workingGridRef.current;
      const targetColor = current[startRow * cols + startCol];
      if (targetColor === activeColor) return;

      const next = [...current];
      const stack: Array<[number, number]> = [[startCol, startRow]];
      while (stack.length > 0) {
        const pair = stack.pop();
        if (!pair) break;
        const [c, r] = pair;
        if (c < 0 || c >= cols || r < 0 || r >= rows) continue;
        const idx = r * cols + c;
        if (next[idx] !== targetColor) continue;
        next[idx] = activeColor;
        stack.push([c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]);
      }
      onGridChange(next);
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (tool === 'move') return;
      const cell = getCellFromEvent(e);
      if (!cell) return;
      const [col, row] = cell;

      if (tool === 'pick') {
        onPickColor(workingGridRef.current[row * cols + col] ?? 0);
        return;
      }

      onPushHistory();

      if (tool === 'fill') {
        floodFill(col, row);
        return;
      }

      isDrawingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      paintCell(col, row);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!isDrawingRef.current || tool !== 'brush') return;
      const cell = getCellFromEvent(e);
      if (!cell) return;
      paintCell(cell[0], cell[1]);
    };

    const stopDrawing = () => {
      isDrawingRef.current = false;
    };

    return (
      <div className="overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-[#8d8a86]">
        <canvas
          ref={setCanvasRef}
          aria-label="Interactive bead pattern grid"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDrawing}
          onPointerCancel={stopDrawing}
          style={{
            width: `${zoom * 100}%`,
            touchAction: tool === 'move' ? 'pan-x' : 'none',
            cursor: tool === 'move' ? 'grab' : 'crosshair',
          }}
          className="block rounded-md select-none"
        />
      </div>
    );
  }
);
