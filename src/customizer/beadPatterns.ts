import { BEAD_COLORS, BEAD_PRESETS, BeadColor, BeadPreset } from '../data/masanaaData';

export type CustomizerPieceId =
  | 'shanga'
  | 'loop'
  | 'loop-mini'
  | 'shield'
  | 'shield-mini'
  | 'watchstraps-beaded'
  | 'boxbox';

export type LeatherToneId = 'Chestnut' | 'Espresso' | 'Obsidian' | 'Natural Tan';

export type WristToneId = 'loom' | 'deep' | 'warm' | 'medium' | 'light';

export interface PaletteColor extends BeadColor {
  highlightHex: string;
}

export const BEAD_PALETTE: PaletteColor[] = [
  ...BEAD_COLORS.map((c) => ({
    ...c,
    highlightHex: c.id === 2 ? '#FFFFFF' : 'rgba(255,255,255,0.48)',
  })),
  {
    id: 6,
    name: 'Turquoise',
    hex: '#1FA3B1',
    ringHex: '#126D78',
    highlightHex: 'rgba(255,255,255,0.52)',
    meaning: 'Clear desert springs and celebratory harmony.',
  },
  {
    id: 7,
    name: 'Sun Gold',
    hex: '#E5A922',
    ringHex: '#9E6E08',
    highlightHex: 'rgba(255,250,220,0.65)',
    meaning: 'Warmth, craft prestige, and golden celebration.',
  },
  {
    id: 8,
    name: 'Terracotta',
    hex: '#DF5A3A',
    ringHex: '#9E381F',
    highlightHex: 'rgba(255,255,255,0.45)',
    meaning: 'Kenyan red earth and lively creative rhythm.',
  },
  {
    id: 9,
    name: 'Sky Cobalt',
    hex: '#5D87FF',
    ringHex: '#3559C4',
    highlightHex: 'rgba(255,255,255,0.5)',
    meaning: 'Youthful energy and bold modern contrast.',
  },
];

export const LEATHER_SWATCHES: Record<
  LeatherToneId,
  { fill: string; border: string; stitch: string; lining: string }
> = {
  Chestnut: { fill: '#7D4120', border: '#4E240D', stitch: '#E8CFA6', lining: '#381B0C' },
  Espresso: { fill: '#3D2216', border: '#211009', stitch: '#D7B98E', lining: '#24130B' },
  Obsidian: { fill: '#221E1D', border: '#0D0B0B', stitch: '#D4A843', lining: '#141110' },
  'Natural Tan': { fill: '#A96B37', border: '#75441B', stitch: '#F5E7CE', lining: '#5A3415' },
};

export const WRIST_TONE_OPTIONS: Array<{ id: WristToneId; label: string; skinHex?: string; shadowHex?: string }> = [
  { id: 'loom', label: 'Flat Loom' },
  { id: 'deep', label: 'Deep Tone', skinHex: '#4E3122', shadowHex: '#361F14' },
  { id: 'warm', label: 'Warm Umber', skinHex: '#845439', shadowHex: '#633C26' },
  { id: 'medium', label: 'Golden Tan', skinHex: '#BC8863', shadowHex: '#9A6B49' },
  { id: 'light', label: 'Ivory Fair', skinHex: '#E5BEA3', shadowHex: '#C89E82' },
];

export interface PieceSpec {
  id: CustomizerPieceId;
  productId: string;
  label: string;
  shortLabel: string;
  priceUsd: number;
  supportsDiyKit: boolean;
  diyKitPriceUsd: number;
  hasLeather: boolean;
  defaultLeather: LeatherToneId;
  leatherOptions: LeatherToneId[];
  sizes: string[];
  sizeLabel: string;
  rows: number;
  cols: number;
}

export const PIECE_SPECS: Record<CustomizerPieceId, PieceSpec> = {
  shanga: {
    id: 'shanga',
    productId: 'shanga',
    label: 'Shanga Bracelet',
    shortLabel: 'Shanga',
    priceUsd: 15.5,
    supportsDiyKit: true,
    diyKitPriceUsd: 2.0,
    hasLeather: false,
    defaultLeather: 'Chestnut',
    leatherOptions: [],
    sizes: ['XS (15 cm)', 'S (16.5 cm)', 'M (18 cm)', 'L (19.5 cm)', 'XL (21 cm)'],
    sizeLabel: 'Wrist size',
    rows: 3,
    cols: 28,
  },
  loop: {
    id: 'loop',
    productId: 'loop',
    label: 'Loop Bracelet',
    shortLabel: 'Loop',
    priceUsd: 50,
    supportsDiyKit: false,
    diyKitPriceUsd: 0,
    hasLeather: true,
    defaultLeather: 'Chestnut',
    leatherOptions: ['Chestnut', 'Espresso', 'Obsidian', 'Natural Tan'],
    sizes: ['S (16.5 cm)', 'M (18 cm)', 'L (19.5 cm)', 'XL (21 cm)'],
    sizeLabel: 'Wrist size',
    rows: 5,
    cols: 22,
  },
  'loop-mini': {
    id: 'loop-mini',
    productId: 'loop-mini',
    label: 'Loop-mini Bracelet',
    shortLabel: 'Loop-mini',
    priceUsd: 40,
    supportsDiyKit: false,
    diyKitPriceUsd: 0,
    hasLeather: true,
    defaultLeather: 'Natural Tan',
    leatherOptions: ['Natural Tan', 'Chestnut', 'Obsidian'],
    sizes: ['XS (15 cm)', 'S (16.5 cm)', 'M (18 cm)', 'L (19.5 cm)'],
    sizeLabel: 'Wrist size',
    rows: 3,
    cols: 22,
  },
  shield: {
    id: 'shield',
    productId: 'shield',
    label: 'Shield Cuff',
    shortLabel: 'Shield',
    priceUsd: 80,
    supportsDiyKit: false,
    diyKitPriceUsd: 0,
    hasLeather: true,
    defaultLeather: 'Espresso',
    leatherOptions: ['Espresso', 'Chestnut', 'Obsidian'],
    sizes: ['S (16.5 cm)', 'M (18 cm)', 'L (19.5 cm)', 'XL (21 cm)'],
    sizeLabel: 'Wrist size',
    rows: 5,
    cols: 22,
  },
  'shield-mini': {
    id: 'shield-mini',
    productId: 'shield-mini',
    label: 'Shield-mini Cuff',
    shortLabel: 'Shield-mini',
    priceUsd: 60,
    supportsDiyKit: false,
    diyKitPriceUsd: 0,
    hasLeather: true,
    defaultLeather: 'Chestnut',
    leatherOptions: ['Chestnut', 'Espresso', 'Natural Tan'],
    sizes: ['XS (15 cm)', 'S (16.5 cm)', 'M (18 cm)', 'L (19.5 cm)'],
    sizeLabel: 'Wrist size',
    rows: 3,
    cols: 22,
  },
  'watchstraps-beaded': {
    id: 'watchstraps-beaded',
    productId: 'watchstraps-beaded',
    label: 'Beaded Watchstrap',
    shortLabel: 'Watchstrap',
    priceUsd: 100,
    supportsDiyKit: false,
    diyKitPriceUsd: 0,
    hasLeather: true,
    defaultLeather: 'Natural Tan',
    leatherOptions: ['Natural Tan', 'Chestnut', 'Obsidian', 'Espresso'],
    sizes: ['18 mm lug', '20 mm lug', '22 mm lug'],
    sizeLabel: 'Lug width',
    rows: 5,
    cols: 20,
  },
  boxbox: {
    id: 'boxbox',
    productId: 'boxbox',
    label: 'BoxBox Cuff',
    shortLabel: 'BoxBox',
    priceUsd: 320,
    supportsDiyKit: false,
    diyKitPriceUsd: 0,
    hasLeather: true,
    defaultLeather: 'Obsidian',
    leatherOptions: ['Obsidian', 'Espresso'],
    sizes: ['S (16.5 cm)', 'M (18 cm)', 'L (19.5 cm)'],
    sizeLabel: 'Wrist size',
    rows: 7,
    cols: 24,
  },
};

export const PIECE_ORDER: CustomizerPieceId[] = [
  'shanga',
  'loop',
  'loop-mini',
  'shield',
  'shield-mini',
  'watchstraps-beaded',
  'boxbox',
];

export const STUDIO_PRESETS: BeadPreset[] = [
  ...BEAD_PRESETS,
  {
    name: 'Kilifi Coast',
    story: 'Turquoise, ivory white, cobalt, and sun gold',
    pattern: [6, 6, 2, 1, 7, 2],
  },
  {
    name: 'Savanna Gold',
    story: 'Obsidian, sun gold, terracotta, and white',
    pattern: [5, 7, 8, 2, 7, 5],
  },
];

const FONT_5_ROW: Record<string, string[]> = {
  A: ['010', '101', '111', '101', '101'],
  B: ['110', '101', '110', '101', '110'],
  C: ['011', '100', '100', '100', '011'],
  D: ['110', '101', '101', '101', '110'],
  E: ['111', '100', '110', '100', '111'],
  F: ['111', '100', '110', '100', '100'],
  G: ['011', '100', '101', '101', '011'],
  H: ['101', '101', '111', '101', '101'],
  I: ['111', '010', '010', '010', '111'],
  J: ['001', '001', '001', '101', '010'],
  K: ['101', '101', '110', '101', '101'],
  L: ['100', '100', '100', '100', '111'],
  M: ['10001', '11011', '10101', '10001', '10001'],
  N: ['1001', '1101', '1011', '1001', '1001'],
  O: ['010', '101', '101', '101', '010'],
  P: ['110', '101', '110', '100', '100'],
  Q: ['010', '101', '101', '111', '011'],
  R: ['110', '101', '110', '101', '101'],
  S: ['011', '100', '010', '001', '110'],
  T: ['111', '010', '010', '010', '010'],
  U: ['101', '101', '101', '101', '111'],
  V: ['101', '101', '101', '010', '010'],
  W: ['10001', '10001', '10101', '11011', '10001'],
  X: ['101', '101', '010', '101', '101'],
  Y: ['101', '101', '010', '010', '010'],
  Z: ['111', '001', '010', '100', '111'],
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['110', '001', '010', '100', '111'],
  '3': ['110', '001', '110', '001', '110'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '110', '001', '110'],
  '6': ['011', '100', '111', '101', '111'],
  '7': ['111', '001', '010', '010', '010'],
  '8': ['111', '101', '111', '101', '111'],
  '9': ['111', '101', '111', '001', '110'],
  '-': ['00', '00', '11', '00', '00'],
  '!': ['1', '1', '1', '0', '1'],
  ' ': ['00', '00', '00', '00', '00'],
};

const FONT_3_ROW: Record<string, string[]> = {
  A: ['010', '111', '101'],
  B: ['110', '111', '110'],
  C: ['111', '100', '111'],
  D: ['110', '101', '110'],
  E: ['111', '110', '111'],
  F: ['111', '110', '100'],
  G: ['111', '101', '111'],
  H: ['101', '111', '101'],
  I: ['111', '010', '111'],
  J: ['001', '101', '111'],
  K: ['101', '110', '101'],
  L: ['100', '100', '111'],
  M: ['111', '111', '101'],
  N: ['111', '101', '101'],
  O: ['111', '101', '111'],
  P: ['111', '111', '100'],
  Q: ['111', '101', '011'],
  R: ['110', '111', '101'],
  S: ['011', '010', '110'],
  T: ['111', '010', '010'],
  U: ['101', '101', '111'],
  V: ['101', '101', '010'],
  W: ['101', '111', '111'],
  X: ['101', '010', '101'],
  Y: ['101', '010', '010'],
  Z: ['110', '010', '011'],
  ' ': ['0', '0', '0'],
};

export function createDefaultBeadGrid(
  rows: number,
  cols: number,
  pattern: number[] = STUDIO_PRESETS[0].pattern
): number[] {
  const grid = new Array<number>(rows * cols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const offset = r % 2 === 0 ? c : c + 1;
      const idx = r * cols + c;
      if (rows >= 5 && (r === 0 || r === rows - 1)) {
        grid[idx] = pattern[c % 2 === 0 ? 0 : 3] ?? pattern[0];
      } else {
        grid[idx] = pattern[offset % pattern.length];
      }
    }
  }
  return grid;
}

export function applyPresetToGrid(rows: number, cols: number, pattern: number[]): number[] {
  return createDefaultBeadGrid(rows, cols, pattern);
}

export function fillBeadGrid(rows: number, cols: number, colorIdx: number): number[] {
  return new Array<number>(rows * cols).fill(colorIdx);
}

export function stripeBeadGrid(rows: number, cols: number, colorA: number, colorB: number): number[] {
  const grid = new Array<number>(rows * cols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      grid[r * cols + c] = (c + r) % 2 === 0 ? colorA : colorB;
    }
  }
  return grid;
}

export function repeatSegmentOnGrid(grid: number[], rows: number, cols: number, unitCols = 6): number[] {
  const next = [...grid];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      next[r * cols + c] = grid[r * cols + (c % unitCols)];
    }
  }
  return next;
}

export function mirrorBeadGrid(grid: number[], rows: number, cols: number): number[] {
  const next = [...grid];
  const half = Math.floor(cols / 2);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const sourceCol = c < half ? c : cols - 1 - c;
      next[r * cols + c] = grid[r * cols + sourceCol];
    }
  }
  return next;
}

export function weaveTextOnGrid(
  rows: number,
  cols: number,
  rawText: string,
  textColorIdx: number,
  bgColorIdx: number,
  borderColorIdx: number
): number[] {
  const clean = rawText.trim().toUpperCase();
  const base = fillBeadGrid(rows, cols, bgColorIdx);

  const rowOffset = rows >= 7 ? 1 : 0;
  if (rows >= 7) {
    for (let c = 0; c < cols; c++) {
      base[c] = borderColorIdx;
      base[(rows - 1) * cols + c] = borderColorIdx;
    }
  }

  if (!clean) return base;

  const font = rows >= 5 ? FONT_5_ROW : FONT_3_ROW;
  const glyphHeight = rows >= 5 ? 5 : 3;

  const columns: number[][] = [];
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const glyph = font[ch] || font[' '];
    const glyphW = glyph[0].length;
    for (let gx = 0; gx < glyphW; gx++) {
      const colBits: number[] = [];
      for (let gy = 0; gy < glyphHeight; gy++) {
        colBits.push(glyph[gy][gx] === '1' ? 1 : 0);
      }
      columns.push(colBits);
    }
    if (i < clean.length - 1) {
      columns.push(new Array(glyphHeight).fill(0));
    }
  }

  const startCol = Math.max(0, Math.floor((cols - columns.length) / 2));
  for (let x = 0; x < columns.length; x++) {
    const targetCol = startCol + x;
    if (targetCol >= cols) break;
    for (let gy = 0; gy < glyphHeight; gy++) {
      const targetRow = rowOffset + gy;
      if (targetRow >= rows) break;
      if (columns[x][gy] === 1) {
        base[targetRow * cols + targetCol] = textColorIdx;
      }
    }
  }

  return base;
}

export function encodeDesignParam(grid: number[]): string {
  return grid.map((n) => n.toString(36)).join('');
}

export function decodeDesignParam(encoded: string, expectedLength: number): number[] | null {
  if (!encoded || encoded.length !== expectedLength) return null;
  const parsed: number[] = [];
  for (let i = 0; i < encoded.length; i++) {
    const val = parseInt(encoded[i], 36);
    if (Number.isNaN(val) || val < 0 || val >= BEAD_PALETTE.length) return null;
    parsed.push(val);
  }
  return parsed;
}

export function normalizePieceId(productIdOrSlug?: string): CustomizerPieceId {
  if (!productIdOrSlug) return 'shanga';
  const clean = productIdOrSlug.toLowerCase().replace('_bracelet', '').replace('_strap', '');
  if (clean in PIECE_SPECS) return clean as CustomizerPieceId;
  if (clean.includes('watchstrap')) return 'watchstraps-beaded';
  if (clean.includes('shield-mini')) return 'shield-mini';
  if (clean.includes('shield')) return 'shield';
  if (clean.includes('loop-mini')) return 'loop-mini';
  if (clean.includes('loop')) return 'loop';
  if (clean.includes('boxbox')) return 'boxbox';
  return 'shanga';
}
