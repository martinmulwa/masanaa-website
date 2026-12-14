/**
 * MaSanaa Wristwear — Home Lookbook & Heritage Showcase
 * Author: MULWA
 */

import { ArrowRight } from 'lucide-react';
import {
  BEAD_COLORS,
  PRODUCTS,
  Product,
  STUDIO_POSTER,
  STUDIO_VIDEO,
  buildWhatsAppUrl,
} from '../data/masanaaData';
import { HeroSection } from '../components/HeroSection';
import { ProductVisual } from '../components/ProductVisual';
import { formatPrice } from '../components/ProductCatalog';
import { WhatsAppIcon } from '../components/SocialAndPaymentIcons';

export type AppPage = 'home' | 'shop' | 'customizer' | 'how-it-works';

interface HomePageProps {
  currency: 'USD' | 'KES';
  onNavigate: (page: AppPage) => void;
  onSelectProduct: (product: Product) => void;
}

export function HomePage({ currency, onNavigate, onSelectProduct }: HomePageProps) {
  const shanga = PRODUCTS.find((p) => p.id === 'shanga');
  const boxbox = PRODUCTS.find((p) => p.id === 'boxbox');
  const secondaryIds = ['shield', 'loop', 'watchstraps-beaded'];
  const secondaryProducts = secondaryIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div>
      <HeroSection
        onShopClick={() => onNavigate('shop')}
        onHowItWorksClick={() => onNavigate('how-it-works')}
      />

      {/* Curated Lookbook: Strictly Uniform 4:3 Proportions */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
        <div className="flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-5 sm:pb-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-[clamp(1.65rem,3.2vw,2.65rem)] font-semibold leading-tight text-[var(--ink-primary)]">
            Signature pieces from Nairobi
          </h2>

          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-card)] transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:self-auto"
          >
            <span>Browse all {PRODUCTS.length} pieces</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Row 1: Balanced 2-Column Featured Pair (Exact Matching 4:3 Image Frames) */}
        {shanga && boxbox && (
          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 items-stretch">
            {[shanga, boxbox].map((piece) => (
              <article
                key={piece.id}
                className="group flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-8 md:border-b-0 md:pb-0"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(piece)}
                    aria-label={`Inspect ${piece.name}`}
                    className="block w-full overflow-hidden rounded-xl bg-[var(--surface-card)] text-left cursor-pointer"
                  >
                    <ProductVisual
                      variant={piece.svgVariant}
                      image={piece.highResImage}
                      hoverImage={piece.hoverImage}
                      alt={`${piece.name} — ${piece.tagline}`}
                      priority
                      className="aspect-[4/3] w-full"
                    />
                  </button>

                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(piece)}
                      className="text-left font-display text-2xl font-semibold text-[var(--ink-primary)] hover:underline underline-offset-4 cursor-pointer"
                    >
                      {piece.name}
                    </button>
                    <span className="font-tabular text-base font-medium text-[var(--ink-primary)] whitespace-nowrap shrink-0">
                      {formatPrice(piece.priceUsd, currency, piece.priceFrom)}
                    </span>
                  </div>

                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                    {piece.description}
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(piece)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--accent-crimson)] transition-colors cursor-pointer"
                  >
                    <span>Select size &amp; view gallery ({piece.gallery.length} angles)</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Row 2: Three Everyday Silhouettes — Identical 4:3 Image Height & Baseline Alignment */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-8 border-t border-[var(--border-hairline)] pt-10 sm:pt-12 md:grid-cols-3 items-stretch">
          {secondaryProducts.map((product) => (
            <article key={product.id} className="group flex flex-col justify-between gap-3">
              <div>
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  aria-label={`Inspect ${product.name}`}
                  className="block w-full overflow-hidden rounded-xl bg-[var(--surface-card)] text-left cursor-pointer"
                >
                  <ProductVisual
                    variant={product.svgVariant}
                    image={product.image}
                    hoverImage={product.hoverImage}
                    alt={`${product.name} — ${product.tagline}`}
                    className="aspect-[4/3] w-full"
                  />
                </button>
                <div className="mt-3.5 flex items-baseline justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left font-display text-xl font-semibold text-[var(--ink-primary)] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <span className="font-tabular text-sm font-medium text-[var(--ink-primary)] whitespace-nowrap shrink-0">
                    {formatPrice(product.priceUsd, currency)}
                  </span>
                </div>
                <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                  {product.tagline}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Kenyan Beadwork Heritage & Studio Film */}
      <section className="mx-auto max-w-[1440px] px-4 pb-14 sm:px-6 lg:px-10 lg:pb-24">
        <div className="shanga-bead-strip mb-10 sm:mb-12 rounded-full opacity-80" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 overflow-hidden rounded-xl bg-[#171311]">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={STUDIO_POSTER}
              aria-label="MaSanaa Nairobi beadwork studio film preview"
              className="aspect-[16/10] w-full object-cover"
            >
              <source src={STUDIO_VIDEO} type="video/mp4" />
            </video>
          </div>

          <div className="lg:col-span-6 space-y-5 lg:pl-6">
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-semibold leading-tight text-[var(--ink-primary)]">
              Kenyan colour traditions in waxed cord and cowhide.
            </h2>
            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              In East African beadwork, every hue carries quiet meaning—from obsidian heritage and Maasai crimson unity to savannah ochre warmth. Our Kimathi Street artisans hand-string each pattern to order after you confirm your wrist measurement.
            </p>

            {/* Tactile Bead Palette Reference Strip */}
            <div className="grid grid-cols-1 gap-3.5 border-y border-[var(--border-hairline)] py-4 sm:grid-cols-2 md:grid-cols-3">
              {BEAD_COLORS.map((bead) => (
                <div key={bead.id} className="flex items-start gap-2.5">
                  <span
                    className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full border border-black/20 dark:border-white/20"
                    style={{ backgroundColor: bead.hex }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--ink-primary)]">
                      {bead.name}
                    </p>
                    <p className="text-[13px] leading-snug text-[var(--ink-secondary)]">
                      {bead.meaning}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(
                  'Hello MaSanaa! I would like to request custom Kenyan bead colours for a bracelet or watchstrap.'
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--ink-primary)] px-4 sm:px-5 py-2.5 text-sm font-medium text-[var(--surface-canvas)] hover:opacity-90 transition-opacity"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366] shrink-0" aria-hidden="true" />
                <span>Order custom colours on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('customizer')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-card)] transition-colors cursor-pointer"
              >
                <span>Open 3D Custom Studio</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
