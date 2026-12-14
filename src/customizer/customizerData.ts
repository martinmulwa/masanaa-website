/**
 * MaSanaa Custom Studio — Beadwork Grid, Country Flags, Patterns & Sizing Logic
 * Author: MULWA
 */

export type StudioProductId = 'shanga' | 'leather' | 'watch';
export type StudioToolId = 'brush' | 'fill' | 'pick' | 'move';
export type StudioTabId = 'paint' | 'presets' | 'text' | 'fit';
export type WristSizeCm = 15 | 16.5 | 18 | 19.5;
export type ShangaFinishKind = 'Closed Loop' | 'Open Loop' | 'DIY Kit';

export interface StudioBeadColor {
  index: number;
  name: string;
  hex: string;
}

export const STUDIO_BEAD_COLORS: StudioBeadColor[] = [
  { index: 0, name: 'Black', hex: '#141414' },
  { index: 1, name: 'White', hex: '#f5f5f0' },
  { index: 2, name: 'Red', hex: '#c4262e' },
  { index: 3, name: 'Blue', hex: '#1f4fc0' },
  { index: 4, name: 'Green', hex: '#1f8a55' },
  { index: 5, name: 'Yellow', hex: '#f0b62c' },
  { index: 6, name: 'Orange', hex: '#ef7d22' },
  { index: 7, name: 'Brown', hex: '#7a4a2a' },
];

export interface LeatherHideOption {
  name: string;
  hex: string;
}

export const LEATHER_HIDES: LeatherHideOption[] = [
  { name: 'Black', hex: '#171313' },
  { name: 'Brown', hex: '#5a321c' },
  { name: 'Tan', hex: '#b07a46' },
];

export const WRIST_SIZES_CM: WristSizeCm[] = [15, 16.5, 18, 19.5];

export interface StudioProductSpec {
  id: StudioProductId;
  tabLabel: string;
  name: string;
  rows: number[];
  styles: Record<string, number>;
  catalogImage: string;
  catalogProductId: Record<string, string>;
}

export const STUDIO_PRODUCTS: Record<StudioProductId, StudioProductSpec> = {
  shanga: {
    id: 'shanga',
    tabLabel: 'Shanga',
    name: 'Shanga bracelet',
    rows: [7, 9, 11, 13],
    styles: { Standard: 15.5 },
    catalogImage: '/assets/products/shanga-catalogue-one.webp',
    catalogProductId: { Standard: 'shanga' },
  },
  leather: {
    id: 'leather',
    tabLabel: 'Leather bracelet',
    name: 'Leather beaded bracelet',
    rows: [5, 7, 9],
    styles: {
      Loop: 50,
      'Loop-mini': 40,
      Shield: 80,
      'Shield-mini': 60,
    },
    catalogImage: '/assets/products/loop-catalogue-one.webp',
    catalogProductId: {
      Loop: 'loop',
      'Loop-mini': 'loop-mini',
      Shield: 'shield',
      'Shield-mini': 'shield-mini',
    },
  },
  watch: {
    id: 'watch',
    tabLabel: 'Watch strap',
    name: 'Beaded watch strap',
    rows: [5, 7],
    styles: { Beaded: 100 },
    catalogImage: '/assets/products/watchstraps-beaded-catalogue-one.webp',
    catalogProductId: { Beaded: 'watchstraps-beaded' },
  },
};

export interface StudioDraft {
  grid: number[];
  rows: number;
  cols: number;
  style: string;
}

export function colsForWristCm(wristCm: WristSizeCm): number {
  return Math.round(wristCm / 0.3);
}

export function createInitialGrid(productId: StudioProductId, cols: number, rows: number): number[] {
  return new Array<number>(cols * rows).fill(productId === 'shanga' ? 0 : 1);
}

export function getStudioPriceInfo(
  productId: StudioProductId,
  style: string,
  wristCm: WristSizeCm,
  rows: number
): {
  exactUsd: number | null;
  estimateUsd: number;
  note: string;
} {
  const baseUsd = STUDIO_PRODUCTS[productId].styles[style] ?? 15.5;
  if (productId === 'shanga') {
    const isStandardShanga = wristCm === 18 && rows === 13;
    return {
      exactUsd: isStandardShanga ? baseUsd : null,
      estimateUsd: baseUsd,
      note: isStandardShanga ? '' : 'Custom dimension · final quote confirmed on WhatsApp',
    };
  }
  return {
    exactUsd: baseUsd,
    estimateUsd: baseUsd,
    note: 'Catalogue price · confirm custom bead layout on WhatsApp',
  };
}

export type FlagEvaluator = (x: number, y: number) => number;

export const COUNTRY_FLAGS: Record<string, FlagEvaluator> = {
  Kenya: (x, y) =>
    Math.abs(x - 0.5) < 0.1 && Math.abs(y - 0.5) < 0.4
      ? Math.abs(x - 0.5) < 0.03
        ? 1
        : 2
      : y < 0.3
        ? 0
        : y < 0.37
          ? 1
          : y < 0.63
            ? 2
            : y < 0.7
              ? 1
              : 4,
  Tanzania: (x, y) => {
    const d = y - (1 - x);
    return Math.abs(d) < 0.16 ? 0 : Math.abs(d) < 0.28 ? 5 : d < 0 ? 4 : 3;
  },
  Uganda: (x, y) =>
    Math.hypot((x - 0.5) * 1.6, y - 0.5) < 0.2 ? 1 : [0, 5, 2][Math.floor(y * 6) % 3],
  Ethiopia: (x, y) =>
    Math.hypot((x - 0.5) * 1.6, y - 0.5) < 0.25 ? 3 : [4, 5, 2][Math.floor(y * 3)],
  Ghana: (x, y) =>
    Math.hypot((x - 0.5) * 1.6, y - 0.5) < 0.16 ? 0 : [2, 5, 4][Math.floor(y * 3)],
  Nigeria: (x) => [4, 1, 4][Math.floor(x * 3)],
  Jamaica: (x, y) =>
    Math.abs(y - x) < 0.13 || Math.abs(y - 1 + x) < 0.13
      ? 5
      : Math.abs(x - 0.5) < Math.abs(y - 0.5)
        ? 4
        : 0,
  Germany: (_x, y) => [0, 2, 5][Math.floor(y * 3)],
  France: (x) => [3, 1, 2][Math.floor(x * 3)],
  Italy: (x) => [4, 1, 2][Math.floor(x * 3)],
  Sweden: (x, y) => ((x > 0.28 && x < 0.44) || Math.abs(y - 0.5) < 0.1 ? 5 : 3),
  Japan: (x, y) => (Math.hypot((x - 0.5) * 1.6, y - 0.5) < 0.3 ? 2 : 1),
  USA: (x, y) => (x < 0.45 && y < 0.54 ? 3 : Math.floor(y * 7) % 2 ? 1 : 2),
};

export interface StudioPatternPreset {
  name: string;
  compute: (row: number, col: number, rows: number, activeColor: number) => number;
}

export const STUDIO_PATTERNS: StudioPatternPreset[] = [
  {
    name: 'Plain',
    compute: (_r, _c, _rows, activeColor) => activeColor,
  },
  {
    name: 'Stripes',
    compute: (_r, c, _rows, activeColor) => [activeColor, activeColor, 1, 1][c % 4],
  },
  {
    name: 'Bands',
    compute: (r, _c, rows, activeColor) =>
      r < 2 || r >= rows - 2 ? activeColor : r === rows >> 1 ? 5 : 1,
  },
  {
    name: 'Diagonal',
    compute: (r, c) => [2, 5, 4, 3][Math.floor((c + r) / 3) % 4],
  },
  {
    name: 'Diamonds',
    compute: (r, c, rows, activeColor) => {
      const dist = Math.abs((c % 12) - 6) + Math.abs(r - (rows >> 1));
      return dist < 3 ? 5 : dist < 5 ? activeColor : 1;
    },
  },
  {
    name: 'Checks',
    compute: (r, c, _rows, activeColor) =>
      (Math.floor(c / 2) + Math.floor(r / 2)) % 2 ? 1 : activeColor,
  },
];

// 5-row by 3-column bitmap font glyphs
const RAW_LETTERS =
  'A25755B65656C34443D65556E74647F74644G34553H55755I72227J11152K55655L44447M57755N65555O25552P65644Q25563R65655S34216T72222U55557V55552W55775X55255Y55222Z71247';
const RAW_DIGITS = ['75557', '26227', '61247', '61216', '55711', '74616', '34757', '71222', '75757', '75716'];

export const PIXEL_FONT_5X3: Record<string, string> = {};
for (let i = 0; i < 26; i++) {
  const chunk = RAW_LETTERS.slice(i * 6, i * 6 + 6);
  PIXEL_FONT_5X3[chunk[0]] = chunk.slice(1);
}
RAW_DIGITS.forEach((glyph, idx) => {
  PIXEL_FONT_5X3[String(idx)] = glyph;
});

export function stampLetteringOnGrid(
  grid: number[],
  cols: number,
  rows: number,
  rawText: string,
  colorIdx: number
): { ok: true; nextGrid: number[] } | { ok: false; reason: string } {
  const chars = [...rawText.toUpperCase()].filter((ch) => ch === ' ' || Boolean(PIXEL_FONT_5X3[ch]));
  if (chars.length === 0) {
    return { ok: false, reason: 'Type letters or numbers first' };
  }
  const totalWidth = chars.length * 4 - 1;
  if (totalWidth > cols) {
    return { ok: false, reason: 'Too long for this size. Try fewer letters.' };
  }

  const nextGrid = [...grid];
  const startCol = (cols - totalWidth) >> 1;
  const startRow = (rows - 5) >> 1;

  chars.forEach((ch, charIndex) => {
    if (ch === ' ') return;
    const glyph = PIXEL_FONT_5X3[ch];
    [...glyph].forEach((rowDigit, rowOffset) => {
      const bitMask = Number(rowDigit);
      for (let colBit = 0; colBit < 3; colBit++) {
        if (bitMask & (4 >> colBit)) {
          const targetRow = startRow + rowOffset;
          const targetCol = startCol + charIndex * 4 + colBit;
          if (targetRow >= 0 && targetRow < rows && targetCol >= 0 && targetCol < cols) {
            nextGrid[targetRow * cols + targetCol] = colorIdx;
          }
        }
      }
    });
  });

  return { ok: true, nextGrid };
}

export function applyFlagToGrid(
  cols: number,
  rows: number,
  flagName: string,
  stretchAcrossPiece: boolean
): number[] {
  const evalFlag = COUNTRY_FLAGS[flagName];
  if (!evalFlag) return new Array<number>(cols * rows).fill(0);
  const flagWidth = stretchAcrossPiece ? cols : Math.round(rows * 1.6);
  const offsetCol = Math.floor((cols - flagWidth) / 2);

  return Array.from({ length: cols * rows }, (_v, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const wrappedCol = (((col - offsetCol) % flagWidth) + flagWidth) % flagWidth;
    return evalFlag((wrappedCol + 0.5) / flagWidth, (row + 0.5) / rows);
  });
}

export function resizeBeadGrid(
  currentGrid: number[],
  oldCols: number,
  oldRows: number,
  newCols: number,
  newRows: number
): number[] {
  return Array.from({ length: newCols * newRows }, (_v, idx) => {
    const row = Math.floor(idx / newCols);
    const col = idx % newCols;
    const srcRow = row % oldRows;
    const srcCol = col % oldCols;
    return currentGrid[srcRow * oldCols + srcCol] ?? 0;
  });
}

export function summarizeBeadCounts(grid: number[]): Array<{ color: StudioBeadColor; count: number }> {
  const counts = new Map<number, number>();
  grid.forEach((idx) => {
    counts.set(idx, (counts.get(idx) || 0) + 1);
  });
  return Array.from(counts.entries()).map(([idx, count]) => ({
    color: STUDIO_BEAD_COLORS[idx] || STUDIO_BEAD_COLORS[0],
    count,
  }));
}

export function downloadDataUrl(dataUrl: string, filename: string): void {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  a.click();
}

export function exportComposite2DPng({
  gridCanvas,
  productName,
  priceText,
  wristCm,
  rows,
  cols,
  beadSummary,
}: {
  gridCanvas: HTMLCanvasElement;
  productName: string;
  priceText: string;
  wristCm: WristSizeCm;
  rows: number;
  cols: number;
  beadSummary: Array<{ color: StudioBeadColor; count: number }>;
}): void {
  const out = document.createElement('canvas');
  out.width = gridCanvas.width + 40;
  out.height = gridCanvas.height + 92;
  const ctx = out.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, out.width, out.height);

  ctx.fillStyle = '#171311';
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText(
    `MaSanaa ${productName} · ${priceText} · Wrist ${wristCm} cm · ${rows} rows × ${cols}`,
    20,
    30
  );

  ctx.fillStyle = '#4e4742';
  ctx.font = '13px sans-serif';
  ctx.fillText(
    beadSummary.map((item) => `${item.color.name} ${item.count}`).join(', '),
    20,
    54
  );

  ctx.drawImage(gridCanvas, 20, 72);
  downloadDataUrl(out.toDataURL('image/png'), 'masanaa-design-2d.png');
}

const LEGACY_BAG_BEAD_COLORS: Array<{ name: string; hex: string }> = [
  { name: 'Red', hex: '#C4262E' },
  { name: 'Blue', hex: '#1F4FD6' },
  { name: 'White', hex: '#F6F5F0' },
  { name: 'Green', hex: '#1D8A54' },
  { name: 'Orange', hex: '#F08A24' },
  { name: 'Black', hex: '#1A1615' },
  { name: 'Turquoise', hex: '#1FA3B1' },
  { name: 'Sun Gold', hex: '#E5A922' },
  { name: 'Terracotta', hex: '#DF5A3A' },
  { name: 'Sky Cobalt', hex: '#5D87FF' },
];

export function resolveBagBeadInfo(
  productId: string,
  colorIdx: number
): { name: string; hex: string } {
  if (productId.startsWith('custom-studio-')) {
    const found = STUDIO_BEAD_COLORS[colorIdx];
    return found ? { name: found.name, hex: found.hex } : { name: 'Black', hex: '#141414' };
  }
  return LEGACY_BAG_BEAD_COLORS[colorIdx] || { name: 'Red', hex: '#C4262E' };
}
