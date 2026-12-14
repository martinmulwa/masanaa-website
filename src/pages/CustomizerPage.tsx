/**
 * MaSanaa Custom Studio — Interactive 3D & 2D Beadwork Customizer Page
 * Author: MULWA
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  MoveHorizontal,
  Paintbrush,
  PaintBucket,
  Pipette,
  Redo2,
  ShoppingBag,
  Type,
  Undo2,
  X,
} from 'lucide-react';
import { formatPrice } from '../components/ProductCatalog';
import { WhatsAppIcon } from '../components/SocialAndPaymentIcons';
import { BeadGridCanvas } from '../customizer/BeadGridCanvas';
import {
  COUNTRY_FLAGS,
  LEATHER_HIDES,
  STUDIO_BEAD_COLORS,
  STUDIO_PATTERNS,
  STUDIO_PRODUCTS,
  ShangaFinishKind,
  StudioDraft,
  StudioProductId,
  StudioTabId,
  StudioToolId,
  WRIST_SIZES_CM,
  WristSizeCm,
  applyFlagToGrid,
  colsForWristCm,
  createInitialGrid,
  downloadDataUrl,
  exportComposite2DPng,
  getStudioPriceInfo,
  resizeBeadGrid,
  stampLetteringOnGrid,
  summarizeBeadCounts,
} from '../customizer/customizerData';
import { FlagThumbnail, PatternThumbnail } from '../customizer/PresetThumbnails';
import { WristPreview3D, WristPreview3DHandle } from '../customizer/WristPreview3D';
import { CartItem } from '../types/cart';
import { AppPage } from './HomePage';

export interface CustomizerInitialSelection {
  productId: StudioProductId;
  style?: string;
}

interface CustomizerPageProps {
  currency: 'USD' | 'KES';
  onChangeCurrency: (currency: 'USD' | 'KES') => void;
  initialSelection?: CustomizerInitialSelection | null;
  onAddCustomToBag: (item: Omit<CartItem, 'cartItemId' | 'quantity'>) => void;
  onNavigate: (page: AppPage) => void;
}

const FLAG_NAMES = Object.keys(COUNTRY_FLAGS);

export function CustomizerPage({
  currency,
  onChangeCurrency,
  initialSelection,
  onAddCustomToBag,
  onNavigate,
}: CustomizerPageProps) {
  const startProduct: StudioProductId = initialSelection?.productId || 'shanga';
  const startSpec = STUDIO_PRODUCTS[startProduct];
  const startStyle =
    initialSelection?.style && startSpec.styles[initialSelection.style]
      ? initialSelection.style
      : Object.keys(startSpec.styles)[0];
  const startRows = startSpec.rows[startSpec.rows.length - 1];
  const startCols = colsForWristCm(18);

  const [productId, setProductId] = useState<StudioProductId>(startProduct);
  const [styleName, setStyleName] = useState<string>(startStyle);
  const [wristCm, setWristCm] = useState<WristSizeCm>(18);
  const [rows, setRows] = useState<number>(startRows);
  const [cols, setCols] = useState<number>(startCols);
  const [grid, setGrid] = useState<number[]>(() =>
    createInitialGrid(startProduct, startCols, startRows)
  );

  const [activeColor, setActiveColor] = useState<number>(2); // Red default
  const [tool, setTool] = useState<StudioToolId>('brush');
  const [activeTab, setActiveTab] = useState<StudioTabId>('paint');
  const [mirror, setMirror] = useState<boolean>(false);
  const [stretchFlag, setStretchFlag] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(1);
  const [leatherHex, setLeatherHex] = useState<string>(LEATHER_HIDES[1].hex); // Brown
  const [autoSpin, setAutoSpin] = useState<boolean>(false);

  const [letterText, setLetterText] = useState<string>('');
  const [lastStampedText, setLastStampedText] = useState<string>('');
  const [studioNotice, setStudioNotice] = useState<string | null>(null);

  // Per-product drafts preserved when switching between Shanga / Leather / Watch strap
  const draftsRef = useRef<Partial<Record<StudioProductId, StudioDraft>>>({});

  // 60-step Undo / Redo stacks
  const [undoStack, setUndoStack] = useState<number[][]>([]);
  const [redoStack, setRedoStack] = useState<number[][]>([]);

  // Guided 3-step WhatsApp Order modal state
  const [orderModalOpen, setOrderModalOpen] = useState<boolean>(false);
  const [orderStep, setOrderStep] = useState<1 | 2 | 3>(1);
  const [include3DExport, setInclude3DExport] = useState<boolean>(false);
  const [hasDownloadedDesign, setHasDownloadedDesign] = useState<boolean>(false);
  const [chosenKind, setChosenKind] = useState<ShangaFinishKind | ''>('');

  const preview3DRef = useRef<WristPreview3DHandle | null>(null);
  const gridCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const showNotice = useCallback((msg: string) => {
    setStudioNotice(msg);
  }, []);

  useEffect(() => {
    if (!studioNotice) return;
    const t = setTimeout(() => setStudioNotice(null), 2400);
    return () => clearTimeout(t);
  }, [studioNotice]);

  // Sync external initial selection if user jumped from a product page
  useEffect(() => {
    if (!initialSelection) return;
    const spec = STUDIO_PRODUCTS[initialSelection.productId];
    const nextRows = spec.rows[spec.rows.length - 1];
    const nextCols = colsForWristCm(wristCm);
    const nextStyle =
      initialSelection.style && spec.styles[initialSelection.style]
        ? initialSelection.style
        : Object.keys(spec.styles)[0];
    setProductId(initialSelection.productId);
    setStyleName(nextStyle);
    setRows(nextRows);
    setCols(nextCols);
    setGrid(createInitialGrid(initialSelection.productId, nextCols, nextRows));
    setUndoStack([]);
    setRedoStack([]);
    setHasDownloadedDesign(false);
  }, [initialSelection]);

  const invalidateDownloadFlag = () => {
    setHasDownloadedDesign(false);
  };

  const pushHistory = useCallback(() => {
    setUndoStack((prev) => {
      const next = [...prev, [...grid]];
      return next.length > 60 ? next.slice(next.length - 60) : next;
    });
    setRedoStack([]);
    invalidateDownloadFlag();
  }, [grid]);

  const handleUndo = useCallback(() => {
    setUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const previous = prev[prev.length - 1];
      setRedoStack((rPrev) => [...rPrev, grid]);
      setGrid(previous);
      invalidateDownloadFlag();
      return prev.slice(0, -1);
    });
  }, [grid]);

  const handleRedo = useCallback(() => {
    setRedoStack((prev) => {
      if (prev.length === 0) return prev;
      const restored = prev[prev.length - 1];
      setUndoStack((uPrev) => [...uPrev, grid]);
      setGrid(restored);
      invalidateDownloadFlag();
      return prev.slice(0, -1);
    });
  }, [grid]);

  // Keyboard shortcuts: Escape closes modal, Ctrl+Z, Ctrl+Shift+Z, B (Brush), F (Fill), I (Pick)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && orderModalOpen) {
        setOrderModalOpen(false);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      const lower = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && lower === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
        return;
      }

      if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return;
      if (lower === 'b') setTool('brush');
      if (lower === 'f') setTool('fill');
      if (lower === 'i') setTool('pick');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo, orderModalOpen]);

  const handleProductSwitch = (nextProduct: StudioProductId) => {
    if (nextProduct === productId) return;

    draftsRef.current[productId] = {
      grid,
      rows,
      cols,
      style: styleName,
    };

    const spec = STUDIO_PRODUCTS[nextProduct];
    const saved = draftsRef.current[nextProduct];
    const nextCols = colsForWristCm(wristCm);
    const nextRows = saved ? saved.rows : spec.rows[spec.rows.length - 1];
    const nextStyle = saved ? saved.style : Object.keys(spec.styles)[0];
    const nextGrid =
      saved && saved.cols === nextCols
        ? saved.grid
        : createInitialGrid(nextProduct, nextCols, nextRows);

    setProductId(nextProduct);
    setStyleName(nextStyle);
    setRows(nextRows);
    setCols(nextCols);
    setGrid(nextGrid);
    setUndoStack([]);
    setRedoStack([]);
    invalidateDownloadFlag();
  };

  const handleWristChange = (nextWrist: WristSizeCm) => {
    if (nextWrist === wristCm) return;
    const nextCols = colsForWristCm(nextWrist);
    setWristCm(nextWrist);
    setCols(nextCols);
    setGrid((prev) => resizeBeadGrid(prev, cols, rows, nextCols, rows));
    setUndoStack([]);
    setRedoStack([]);
    invalidateDownloadFlag();
  };

  const handleRowsChange = (nextRows: number) => {
    if (nextRows === rows) return;
    setRows(nextRows);
    setGrid((prev) => resizeBeadGrid(prev, cols, rows, cols, nextRows));
    setUndoStack([]);
    setRedoStack([]);
    invalidateDownloadFlag();
  };

  const handleApplyFlag = (flagName: string) => {
    pushHistory();
    setGrid(applyFlagToGrid(cols, rows, flagName, stretchFlag));
    showNotice(`${flagName} flag applied`);
  };

  const handleApplyPattern = (patternName: string) => {
    const preset = STUDIO_PATTERNS.find((p) => p.name === patternName);
    if (!preset) return;
    pushHistory();
    setGrid(
      Array.from({ length: cols * rows }, (_v, idx) =>
        preset.compute(Math.floor(idx / cols), idx % cols, rows, activeColor)
      )
    );
    showNotice(`${patternName} applied`);
  };

  const handleStampText = () => {
    const res = stampLetteringOnGrid(grid, cols, rows, letterText, activeColor);
    if (!res.ok) {
      showNotice(res.reason);
      return;
    }
    pushHistory();
    setGrid(res.nextGrid);
    setLastStampedText(letterText.trim().toUpperCase());
    showNotice('Lettering added');
  };

  const currentSpec = STUDIO_PRODUCTS[productId];
  const leatherName =
    LEATHER_HIDES.find((h) => h.hex === leatherHex)?.name || LEATHER_HIDES[1].name;
  const priceInfo = useMemo(
    () => getStudioPriceInfo(productId, styleName, wristCm, rows),
    [productId, styleName, wristCm, rows]
  );

  const formattedPrice =
    priceInfo.exactUsd !== null ? formatPrice(priceInfo.exactUsd, currency) : 'Price on request';
  const beadSummary = useMemo(() => summarizeBeadCounts(grid), [grid]);
  const activeColorName = STUDIO_BEAD_COLORS[activeColor]?.name || 'Red';

  const handleSave2DPng = () => {
    const canvas = gridCanvasRef.current;
    if (!canvas) return;
    exportComposite2DPng({
      gridCanvas: canvas,
      productName: currentSpec.name,
      priceText: formattedPrice,
      wristCm,
      rows,
      cols,
      beadSummary,
    });
    showNotice('Design image saved');
  };

  const handleDownloadStep1 = () => {
    handleSave2DPng();
    if (include3DExport) {
      const dataUrl = preview3DRef.current?.capturePng();
      if (dataUrl) {
        setTimeout(() => downloadDataUrl(dataUrl, 'masanaa-design-3d.png'), 280);
      }
    }
    setHasDownloadedDesign(true);
  };

  const handleAddToBag = () => {
    const catalogId = currentSpec.catalogProductId[styleName] || currentSpec.id;
    const displayName =
      productId === 'leather'
        ? `Custom ${styleName} Bracelet`
        : productId === 'watch'
          ? 'Custom Beaded Watchstrap'
          : 'Custom Shanga Bracelet';

    onAddCustomToBag({
      productId: `custom-studio-${catalogId}`,
      name: displayName,
      priceUsd: priceInfo.estimateUsd,
      size: `${wristCm} cm (${rows} rows × ${cols} cols)`,
      leatherOption: productId === 'shanga' ? undefined : leatherName,
      customBeads: [...grid],
      customRows: rows,
      customCols: cols,
      customStyle: styleName,
      customWord: lastStampedText || undefined,
      giftNote:
        priceInfo.exactUsd === null
          ? 'Custom width/size — final quote confirmed by studio'
          : undefined,
      image: currentSpec.catalogImage,
      svgVariant:
        catalogId === 'watchstraps-beaded'
          ? 'watchstrap-beaded'
          : catalogId === 'shield-mini'
            ? 'shield-mini'
            : catalogId === 'shield'
              ? 'shield'
              : catalogId === 'loop-mini'
                ? 'loop-mini'
                : catalogId === 'loop'
                  ? 'loop'
                  : 'shanga',
    });
  };

  // Computed Step 3 WhatsApp order payload
  const orderSummaryTitle = `Custom ${chosenKind ? `${chosenKind} ` : ''}${currentSpec.name}${
    productId === 'leather' ? ` (${styleName})` : ''
  }`;
  const orderPriceDisplay =
    chosenKind === 'DIY Kit' ? formatPrice(2, currency) : formattedPrice;
  const orderLeatherNote = productId === 'shanga' ? '' : `, ${leatherName} leather`;
  const whatsappOrderHref =
    'https://wa.me/254113427101?text=' +
    encodeURIComponent(
      `Hello MaSanaa, I'd like to order a ${orderSummaryTitle} (${orderPriceDisplay}, wrist ${wristCm} cm, ${rows}×${cols} beads${orderLeatherNote}). I will attach my design image.`
    );

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 sm:py-7 lg:px-10 lg:py-8">
      {/* Studio Top Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-card)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>

          <div>
            <h1 className="font-display text-lg sm:text-xl font-semibold text-[var(--ink-primary)]">
              3D Beadwork Studio
            </h1>
          </div>

          <div
            className="inline-flex flex-wrap rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-1 gap-1"
            role="group"
            aria-label="Choose piece type"
          >
            {(Object.keys(STUDIO_PRODUCTS) as StudioProductId[]).map((pid) => {
              const active = productId === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => handleProductSwitch(pid)}
                  aria-pressed={active}
                  className={`min-h-[34px] rounded-lg px-3 py-1 text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {STUDIO_PRODUCTS[pid].tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleUndo}
              disabled={undoStack.length === 0}
              title="Undo (Ctrl+Z)"
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-card)] disabled:opacity-35 disabled:cursor-default cursor-pointer"
            >
              <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Undo</span>
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={redoStack.length === 0}
              title="Redo (Ctrl+Shift+Z)"
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-card)] disabled:opacity-35 disabled:cursor-default cursor-pointer"
            >
              <Redo2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Redo</span>
            </button>
            <button
              type="button"
              onClick={handleSave2DPng}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-card)] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save image</span>
            </button>
          </div>

          {/* Currency switch */}
          <div
            className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-0.5"
            role="group"
            aria-label="Studio currency"
          >
            <button
              type="button"
              onClick={() => onChangeCurrency('USD')}
              aria-pressed={currency === 'USD'}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                currency === 'USD'
                  ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              USD
            </button>
            <button
              type="button"
              onClick={() => onChangeCurrency('KES')}
              aria-pressed={currency === 'KES'}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                currency === 'KES'
                  ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              KES
            </button>
          </div>

          <div className="flex items-baseline gap-2 pl-1">
            <span className="font-tabular text-base sm:text-lg font-bold text-[var(--ink-primary)] whitespace-nowrap">
              {formattedPrice}
            </span>
            {priceInfo.note && (
              <span className="hidden xl:inline text-xs text-[var(--ink-secondary)]">
                {priceInfo.note}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToBag}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-3.5 py-1.5 text-xs sm:text-[13px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-card)] cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Bag</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setOrderStep(1);
              setOrderModalOpen(true);
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--ink-primary)] px-4 py-1.5 text-xs sm:text-[13px] font-semibold text-[var(--surface-canvas)] hover:opacity-90 cursor-pointer whitespace-nowrap"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
            <span>Order</span>
          </button>
        </div>
      </div>

      {/* Main Responsive Customizer Workspace — No Internal Scrollbars */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Sticky Interactive 3D Wrist & Hand Preview */}
        <div className="lg:col-span-6 lg:sticky lg:top-20">
          <div className="lg:h-[calc(100dvh-11.5rem)] lg:min-h-[520px] lg:max-h-[680px]">
            <WristPreview3D
              ref={preview3DRef}
              productId={productId}
              cols={cols}
              rows={rows}
              grid={grid}
              leatherHex={leatherHex}
              autoSpin={autoSpin}
              onToggleSpin={() => setAutoSpin((s) => !s)}
            />
          </div>
          {priceInfo.note && (
            <p className="mt-2 text-xs text-[var(--ink-secondary)] xl:hidden">
              {priceInfo.note}
            </p>
          )}
        </div>

        {/* Right: 2D Bead Pattern Grid + Studio Controls (natural page flow) */}
        <div className="lg:col-span-6 space-y-5 min-w-0">
          {/* 2D Loom Dock */}
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-baseline gap-2">
                <h2 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                  Bead grid
                </h2>
                <span className="font-tabular text-xs text-[var(--ink-secondary)]">
                  {grid.length} beads ({rows}×{cols})
                </span>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-secondary)]">
                <span>Zoom</span>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.5}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  aria-label="Zoom bead grid"
                  className="w-24 accent-[var(--ink-primary)] cursor-pointer"
                />
                <span className="font-tabular w-7 text-right text-[var(--ink-primary)]">
                  {zoom}x
                </span>
              </label>
            </div>

            <BeadGridCanvas
              ref={gridCanvasRef}
              productId={productId}
              cols={cols}
              rows={rows}
              grid={grid}
              activeColor={activeColor}
              tool={tool}
              mirror={mirror}
              zoom={zoom}
              onPushHistory={pushHistory}
              onGridChange={setGrid}
              onPickColor={(pickedIdx) => {
                setActiveColor(pickedIdx);
                setTool('brush');
              }}
            />

            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs text-[var(--ink-secondary)]">
              {beadSummary.map(({ color, count }) => (
                <span key={color.index} className="inline-flex items-center gap-1.5">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full border border-black/25 dark:border-white/25"
                    style={{ backgroundColor: color.hex }}
                    aria-hidden="true"
                  />
                  <span>
                    {color.name} <strong className="font-tabular font-medium text-[var(--ink-primary)]">{count}</strong>
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Studio Tool Tabs Card */}
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-4 sm:p-5">
            {/* Tabs */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-1"
              role="tablist"
              aria-label="Studio controls"
            >
              {(
                [
                  { id: 'paint', label: 'Paint' },
                  { id: 'presets', label: 'Flags & patterns' },
                  { id: 'text', label: 'Text' },
                  { id: 'fit', label: 'Size & style' },
                ] as Array<{ id: StudioTabId; label: string }>
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab 1: Paint */}
            {activeTab === 'paint' && (
              <div className="mt-5 space-y-5" role="tabpanel">
                <div>
                  <div className="flex items-baseline justify-between mb-3">
                    <h3 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                      Bead Colour
                    </h3>
                    <span className="text-xs font-medium text-[var(--ink-secondary)]">
                      {activeColorName}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
                    {STUDIO_BEAD_COLORS.map((swatch) => {
                      const selected = activeColor === swatch.index;
                      return (
                        <button
                          key={swatch.index}
                          type="button"
                          onClick={() => setActiveColor(swatch.index)}
                          aria-label={swatch.name}
                          title={swatch.name}
                          aria-pressed={selected}
                          style={{ backgroundColor: swatch.hex }}
                          className={`aspect-square w-full rounded-full border border-black/15 shadow-[inset_0_5px_8px_rgba(255,255,255,0.28)] transition-transform cursor-pointer ${
                            selected
                              ? 'scale-105 ring-2 ring-[var(--ink-primary)] ring-offset-2 ring-offset-[var(--surface-elevated)]'
                              : 'hover:scale-105'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold text-[var(--ink-primary)] mb-2.5">
                    Tool
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(
                      [
                        { id: 'brush', label: 'Brush', icon: Paintbrush, shortcut: 'B' },
                        { id: 'fill', label: 'Fill area', icon: PaintBucket, shortcut: 'F' },
                        { id: 'pick', label: 'Pick', icon: Pipette, shortcut: 'I' },
                        { id: 'move', label: 'Move', icon: MoveHorizontal, shortcut: '' },
                      ] as const
                    ).map((item) => {
                      const Icon = item.icon;
                      const active = tool === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setTool(item.id)}
                          aria-pressed={active}
                          title={item.shortcut ? `${item.label} (${item.shortcut})` : item.label}
                          className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                              : 'border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] hover:bg-[var(--surface-card)]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--ink-primary)] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={mirror}
                    onChange={(e) => setMirror(e.target.checked)}
                    className="h-4 w-4 accent-[var(--ink-primary)] rounded cursor-pointer"
                  />
                  <span>Mirror painting across center</span>
                </label>
              </div>
            )}

            {/* Tab 2: Flags & Patterns */}
            {activeTab === 'presets' && (
              <div className="mt-5 space-y-6" role="tabpanel">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                      Country flags
                    </h3>
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-secondary)] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={stretchFlag}
                        onChange={(e) => setStretchFlag(e.target.checked)}
                        className="h-3.5 w-3.5 accent-[var(--ink-primary)] cursor-pointer"
                      />
                      <span>Stretch one flag around the piece</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {FLAG_NAMES.map((flagName) => (
                      <button
                        key={flagName}
                        type="button"
                        onClick={() => handleApplyFlag(flagName)}
                        className="flex flex-col items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--ink-primary)] hover:bg-[var(--surface-card)] transition-colors cursor-pointer"
                      >
                        <FlagThumbnail flagName={flagName} />
                        <span>{flagName}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between mb-3">
                    <h3 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                      Patterns
                    </h3>
                    <span className="text-xs text-[var(--ink-secondary)]">
                      Uses selected colour ({activeColorName})
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {STUDIO_PATTERNS.map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => handleApplyPattern(preset.name)}
                        className="flex flex-col items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--ink-primary)] hover:bg-[var(--surface-card)] transition-colors cursor-pointer"
                      >
                        <PatternThumbnail preset={preset} activeColor={activeColor} />
                        <span>{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Pixel Lettering */}
            {activeTab === 'text' && (
              <div className="mt-5 space-y-3" role="tabpanel">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                    Add a name or date
                  </h3>
                  <span className="text-xs text-[var(--ink-secondary)]">
                    Uses {activeColorName} beads (A–Z, 0–9)
                  </span>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleStampText();
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    maxLength={14}
                    value={letterText}
                    onChange={(e) => setLetterText(e.target.value)}
                    placeholder="e.g. AMANI"
                    aria-label="Name or date to weave into beads"
                    className="min-h-[42px] flex-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-3.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[var(--ink-primary)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--surface-canvas)] hover:opacity-90 cursor-pointer shrink-0"
                  >
                    <Type className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </form>

                <p className="text-xs text-[var(--ink-secondary)]">
                  Weaves crisp 5×3 bead lettering centered across your band. Switch bead colour first to change text colour.
                </p>
              </div>
            )}

            {/* Tab 4: Size & Style */}
            {activeTab === 'fit' && (
              <div className="mt-5 space-y-5" role="tabpanel">
                <div>
                  <h3 className="font-display text-sm font-semibold text-[var(--ink-primary)] mb-2.5">
                    Style
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(currentSpec.styles).map((s) => {
                      const active = styleName === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setStyleName(s)}
                          aria-pressed={active}
                          className={`min-h-[40px] flex-1 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                              : 'border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] hover:bg-[var(--surface-card)]'
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between mb-2.5">
                    <h3 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                      Wrist size
                    </h3>
                    <span className="text-xs text-[var(--ink-secondary)]">cm circumference</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {WRIST_SIZES_CM.map((cm) => {
                      const active = wristCm === cm;
                      return (
                        <button
                          key={cm}
                          type="button"
                          onClick={() => handleWristChange(cm)}
                          aria-pressed={active}
                          className={`font-tabular min-h-[40px] rounded-lg px-2 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                              : 'border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] hover:bg-[var(--surface-card)]'
                          }`}
                        >
                          {cm}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <label
                      htmlFor="studio-bead-rows"
                      className="font-display text-sm font-semibold text-[var(--ink-primary)]"
                    >
                      Width
                    </label>
                    <span className="text-xs text-[var(--ink-secondary)]">bead rows</span>
                  </div>
                  <select
                    id="studio-bead-rows"
                    value={rows}
                    onChange={(e) => handleRowsChange(Number(e.target.value))}
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-3.5 text-sm font-medium text-[var(--ink-primary)] cursor-pointer"
                  >
                    {currentSpec.rows.map((r) => (
                      <option key={r} value={r}>
                        {r} bead rows
                      </option>
                    ))}
                  </select>
                </div>

                {productId !== 'shanga' && (
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[var(--ink-primary)] mb-2.5">
                      Leather tone
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                      {LEATHER_HIDES.map((hide) => {
                        const active = leatherHex === hide.hex;
                        return (
                          <button
                            key={hide.name}
                            type="button"
                            onClick={() => setLeatherHex(hide.hex)}
                            aria-pressed={active}
                            className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                                : 'border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] hover:bg-[var(--surface-card)]'
                            }`}
                          >
                            <span
                              className="h-3 w-3 rounded-full border border-white/30 shrink-0"
                              style={{ backgroundColor: hide.hex }}
                              aria-hidden="true"
                            />
                            <span>{hide.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Transient Studio Toast */}
      {studioNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[65] rounded-full border border-white/15 bg-[#111110] px-4 py-2 text-xs sm:text-sm font-medium text-white shadow-xl"
        >
          {studioNotice}
        </div>
      )}

      {/* Guided 3-Step WhatsApp Custom Order Dialog */}
      {orderModalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Order custom design on WhatsApp"
          onClick={() => setOrderModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-6 text-[var(--ink-primary)] shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-tabular text-xs font-semibold text-[var(--ink-secondary)]">
                Step {orderStep} of 3
              </span>
              <button
                type="button"
                onClick={() => setOrderModalOpen(false)}
                aria-label="Close order dialog"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] hover:bg-[var(--surface-card)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-card)]">
              <div
                className="h-full bg-[var(--ink-primary)] transition-all duration-200"
                style={{ width: `${(orderStep / 3) * 100}%` }}
              />
            </div>

            {orderStep === 1 && (
              <div className="space-y-3.5 pt-1">
                <h2 className="font-display text-xl font-semibold">Save your design</h2>
                <p className="text-sm text-[var(--ink-secondary)]">
                  Download your pattern image first so you can attach it in our WhatsApp chat.
                </p>

                <label className="flex items-center gap-2.5 text-sm text-[var(--ink-primary)]">
                  <input type="checkbox" checked disabled className="h-4 w-4 accent-[var(--ink-primary)]" />
                  <span>2D bead grid image (required)</span>
                </label>

                <label className="flex items-center gap-2.5 text-sm text-[var(--ink-primary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={include3DExport}
                    onChange={(e) => setInclude3DExport(e.target.checked)}
                    className="h-4 w-4 accent-[var(--ink-primary)] cursor-pointer"
                  />
                  <span>Also save 3D wrist preview snapshot</span>
                </label>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleDownloadStep1}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-card)] cursor-pointer"
                  >
                    {hasDownloadedDesign ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        <span>Design downloaded — download again</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download design PNG</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={!hasDownloadedDesign}
                    onClick={() => {
                      if (productId === 'shanga') {
                        setOrderStep(2);
                      } else {
                        setChosenKind('');
                        setOrderStep(3);
                      }
                    }}
                    className="min-h-[44px] rounded-lg bg-[var(--ink-primary)] px-4 py-2 text-sm font-semibold text-[var(--surface-canvas)] hover:opacity-90 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {orderStep === 2 && (
              <div className="space-y-2.5 pt-1">
                <h2 className="font-display text-xl font-semibold">How would you like it?</h2>
                {(
                  [
                    { kind: 'Closed Loop', label: 'Closed loop, fully joined' },
                    { kind: 'Open Loop', label: 'Open loop, for tight fits (needs skilled fixing)' },
                    { kind: 'DIY Kit', label: `DIY kit, beads and string (${formatPrice(2, currency)})` },
                  ] as Array<{ kind: ShangaFinishKind; label: string }>
                ).map((opt) => (
                  <button
                    key={opt.kind}
                    type="button"
                    onClick={() => {
                      setChosenKind(opt.kind);
                      setOrderStep(3);
                    }}
                    className="w-full min-h-[46px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-4 py-2.5 text-left text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--ink-primary)] hover:bg-[var(--surface-card)] cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {orderStep === 3 && (
              <div className="space-y-3.5 pt-1">
                <div>
                  <h2 className="font-display text-xl font-semibold">{orderSummaryTitle}</h2>
                  <p className="mt-1 font-tabular text-base font-semibold text-[var(--ink-primary)]">
                    {orderPriceDisplay}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                    Wrist {wristCm} cm · {rows} rows × {cols} beads{orderLeatherNote}
                  </p>
                </div>

                <a
                  href={whatsappOrderHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--ink-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--surface-canvas)] hover:opacity-90"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  <span>Continue to WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => setOrderStep(productId === 'shanga' ? 2 : 1)}
                  className="min-h-[40px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-card)] cursor-pointer"
                >
                  Back
                </button>

                <p className="text-center font-tabular text-xs text-[var(--ink-secondary)]">
                  +254 113 427101
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
