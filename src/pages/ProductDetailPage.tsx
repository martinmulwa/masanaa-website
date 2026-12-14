import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShoppingBag,
} from 'lucide-react';
import { PRODUCTS, Product, buildWhatsAppUrl } from '../data/masanaaData';
import { formatPrice } from '../components/ProductCatalog';
import { ProductVisual } from '../components/ProductVisual';
import { WhatsAppIcon } from '../components/SocialAndPaymentIcons';

interface ProductDetailPageProps {
  product: Product;
  currency: 'USD' | 'KES';
  onChangeCurrency: (currency: 'USD' | 'KES') => void;
  onBackToShop: () => void;
  onSelectProduct: (product: Product) => void;
  onCustomizeProduct?: (product: Product) => void;
  onAddToBag: (payload: {
    product: Product;
    size: string;
    leatherOption?: string;
    giftNote?: string;
  }) => void;
}

const LEATHER_SWATCHES: Record<string, string> = {
  'Natural Tan': '#C48A52',
  Chestnut: '#8B4A23',
  Espresso: '#462617',
  Obsidian: '#1D1B1A',
};

export function ProductDetailPage({
  product,
  currency,
  onChangeCurrency,
  onBackToShop,
  onSelectProduct,
  onCustomizeProduct,
  onAddToBag,
}: ProductDetailPageProps) {
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[1] || product.sizes[0] || 'M (18 cm)'
  );
  const [selectedLeather, setSelectedLeather] = useState<string | undefined>(
    product.leatherOptions?.[0]
  );
  const [giftNote, setGiftNote] = useState('');
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  useEffect(() => {
    setSelectedSize(product.sizes[1] || product.sizes[0] || 'M (18 cm)');
    setSelectedLeather(product.leatherOptions?.[0]);
    setGiftNote('');
    setActivePhotoIdx(0);
  }, [product]);

  // Preload adjacent gallery images in background for instant angle switching
  useEffect(() => {
    product.gallery.slice(0, 4).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [product]);

  const activeImage = product.gallery[activePhotoIdx] || product.highResImage || product.image;
  const totalPhotos = product.gallery.length;
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const goPrev = () => {
    setActivePhotoIdx((idx) => (idx - 1 + totalPhotos) % totalPhotos);
  };

  const goNext = () => {
    setActivePhotoIdx((idx) => (idx + 1) % totalPhotos);
  };

  return (
    <article className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-10 lg:px-10 lg:py-12">
      {/* Top Breadcrumb Navigation */}
      <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--accent-crimson)] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Collection</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-sm text-[var(--ink-secondary)]">
            {product.category} <span aria-hidden="true">/</span>{' '}
            <strong className="font-medium text-[var(--ink-primary)]">{product.name}</strong>
          </span>

          <div
            className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-0.5"
            role="group"
            aria-label="Product currency"
          >
            <button
              type="button"
              onClick={() => onChangeCurrency('USD')}
              aria-pressed={currency === 'USD'}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                currency === 'USD'
                  ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              USD
            </button>
            <button
              type="button"
              onClick={() => onChangeCurrency('KES')}
              aria-pressed={currency === 'KES'}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                currency === 'KES'
                  ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              KES
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-Column Contiguous Single Product Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: High-Res Multi-Angle Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="group relative overflow-hidden rounded-xl bg-[var(--surface-card)]">
            <ProductVisual
              variant={product.svgVariant}
              image={activeImage}
              alt={`${product.name} view ${activePhotoIdx + 1}`}
              priority
              className="aspect-[4/3] w-full"
            />

            {totalPhotos > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous product photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-black/55 text-white backdrop-blur-xs hover:bg-black/75 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next product photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-black/55 text-white backdrop-blur-xs hover:bg-black/75 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {totalPhotos > 1 && (
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5" role="group" aria-label="Product gallery views">
              {product.gallery.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActivePhotoIdx(idx)}
                  aria-label={`Show ${product.name} photo ${idx + 1}`}
                  aria-pressed={activePhotoIdx === idx}
                  className={`aspect-[4/3] overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                    activePhotoIdx === idx
                      ? 'border-[var(--accent-crimson)] opacity-100'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Craftsmanship Details Strip */}
          <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] sm:grid-cols-3 sm:divide-y-0 sm:divide-x pt-2 sm:pt-0">
            <div className="py-4 sm:px-4 sm:first:pl-0">
              <p className="text-xs font-medium text-[var(--ink-secondary)]">Materials</p>
              <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                {product.materials.join(', ')}
              </p>
            </div>
            <div className="py-4 sm:px-4">
              <p className="text-xs font-medium text-[var(--ink-secondary)]">Crafting Time</p>
              <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                3 to 7 working days to order
              </p>
            </div>
            <div className="py-4 sm:px-4 sm:last:pr-0">
              <p className="text-xs font-medium text-[var(--ink-secondary)]">Workshop</p>
              <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                Kimathi Street, Nairobi CBD
              </p>
            </div>
          </div>
        </div>

        {/* Right: Sticky Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start space-y-6">
          <div className="space-y-3 border-b border-[var(--border-hairline)] pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink-primary)]">
                {product.name}
              </h1>
              <span className="font-tabular text-xl font-semibold text-[var(--ink-primary)]">
                {formatPrice(product.priceUsd, currency, product.priceFrom)}
              </span>
            </div>

            <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
              {product.description}
            </p>
          </div>

          <div className="space-y-5">
            {/* Size / Lug Width Selector */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label className="text-sm font-medium text-[var(--ink-primary)]">
                  {product.category === 'Watchstraps' ? 'Lug Width' : 'Wrist Size'}
                </label>
                <span className="text-xs text-[var(--ink-secondary)]">
                  {product.category === 'Watchstraps'
                    ? 'Quick-release spring bars included'
                    : 'Measured snugly around the wrist bone'}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={selectedSize === size}
                    className={`min-h-[42px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                        : 'border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] hover:bg-[var(--surface-card)]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Leather Tone Selector */}
            {product.leatherOptions && product.leatherOptions.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-[var(--ink-primary)]">
                  Kenyan Leather Tone:{' '}
                  <span className="font-normal text-[var(--ink-secondary)]">{selectedLeather}</span>
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.leatherOptions.map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => setSelectedLeather(tone)}
                      aria-pressed={selectedLeather === tone}
                      className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedLeather === tone
                          ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] hover:bg-[var(--surface-card)]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-white/30 shrink-0"
                        style={{ backgroundColor: LEATHER_SWATCHES[tone] || '#8B4A23' }}
                        aria-hidden="true"
                      />
                      <span>{tone}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Note */}
            <div>
              <label
                htmlFor="pdp-gift-note"
                className="block text-sm font-medium text-[var(--ink-primary)]"
              >
                Colour request or gift note (optional)
              </label>
              <input
                id="pdp-gift-note"
                type="text"
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="e.g. Black, crimson & ochre trim or wrist fit note"
                className="mt-2 min-h-[44px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-3.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]"
              />
            </div>

            {/* Purchase Actions */}
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() =>
                  onAddToBag({
                    product,
                    size: selectedSize,
                    leatherOption: selectedLeather,
                    giftNote: giftNote.trim() || undefined,
                  })
                }
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--ink-primary)] px-6 py-3 text-sm sm:text-base font-medium text-[var(--surface-canvas)] hover:opacity-90 transition-opacity cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Add to Bag — {formatPrice(product.priceUsd, currency, product.priceFrom)}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {product.customizable && onCustomizeProduct && (
                  <button
                    type="button"
                    onClick={() => onCustomizeProduct(product)}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-card)] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Customize in 3D Studio</span>
                  </button>
                )}
                <a
                  href={buildWhatsAppUrl(
                    `Hello MaSanaa! I'd like custom Kenyan colours for the ${product.name} (${selectedSize}${
                      selectedLeather ? `, ${selectedLeather} leather` : ''
                    }).`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-card)] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366] shrink-0" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
                <a
                  href={product.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap"
                >
                  <span>Archive page</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Collection Pieces */}
      <section className="mt-16 sm:mt-20 border-t border-[var(--border-hairline)] pt-10 sm:pt-12">
        <div className="shanga-bead-strip mb-8 rounded-full opacity-80" aria-hidden="true" />
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          More from MaSanaa
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {relatedProducts.map((item) => (
            <article key={item.id} className="group flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onSelectProduct(item)}
                className="block w-full overflow-hidden rounded-xl bg-[var(--surface-card)] text-left cursor-pointer"
              >
                <ProductVisual
                  variant={item.svgVariant}
                  image={item.image}
                  hoverImage={item.hoverImage}
                  alt={item.name}
                  className="aspect-[4/3] w-full"
                />
              </button>
              <div className="flex items-baseline justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className="text-left font-display text-lg font-semibold text-[var(--ink-primary)] hover:underline underline-offset-4 cursor-pointer"
                >
                  {item.name}
                </button>
                <span className="font-tabular text-sm font-medium text-[var(--ink-primary)]">
                  {formatPrice(item.priceUsd, currency, item.priceFrom)}
                </span>
              </div>
              <p className="text-sm text-[var(--ink-secondary)]">{item.tagline}</p>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}
