/**
 * MaSanaa Wristwear — Filterable Product Grid & Price Formatter
 * Author: MULWA
 */

import { useMemo, useState } from 'react';
import { Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS, Product, ProductCategory, buildWhatsAppUrl } from '../data/masanaaData';
import { ProductVisual } from './ProductVisual';
import { WhatsAppIcon } from './SocialAndPaymentIcons';

interface ProductCatalogProps {
  currency: 'USD' | 'KES';
  onChangeCurrency: (currency: 'USD' | 'KES') => void;
  onQuickAdd: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

const CATEGORIES: Array<'All' | ProductCategory> = ['All', 'Bracelets', 'Watchstraps', 'Statement'];

export function formatPrice(priceUsd: number, currency: 'USD' | 'KES', priceFrom?: boolean): string {
  const prefix = priceFrom ? 'From ' : '';
  if (currency === 'KES') {
    const kes = Math.round(priceUsd * 129);
    return `${prefix}KES ${kes.toLocaleString()}`;
  }
  return `${prefix}$${priceUsd.toFixed(2)}`;
}

export function ProductCatalog({
  currency,
  onChangeCurrency,
  onQuickAdd,
  onSelectProduct,
}: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const categoryCounts = useMemo(() => {
    const counts: Record<'All' | ProductCategory, number> = {
      All: PRODUCTS.length,
      Bracelets: 0,
      Watchstraps: 0,
      Statement: 0,
    };
    PRODUCTS.forEach((p) => {
      counts[p.category] += 1;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.tagline.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortOrder === 'price-asc') {
      return [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort((a, b) => b.priceUsd - a.priceUsd);
    }
    return list;
  }, [activeCategory, searchQuery, sortOrder]);

  return (
    <section id="shop" className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
      {/* Editorial Shop Header */}
      <div className="flex flex-col gap-6 border-b border-[var(--border-hairline)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="font-display text-[clamp(1.9rem,3.8vw,3.1rem)] font-semibold leading-tight text-[var(--ink-primary)]">
            The MaSanaa Shop
          </h1>
          <p className="mt-2 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
            Every bracelet, cuff, and watchstrap is crafted to order in Nairobi after you choose your size and finish.
          </p>
        </div>

        {/* Responsive Utility Bar */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-56">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-secondary)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Shanga, Loop..."
              aria-label="Search MaSanaa products"
              className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] pl-9 pr-8 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="relative flex flex-1 sm:flex-none items-center">
            <SlidersHorizontal
              className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[var(--ink-secondary)]"
              aria-hidden="true"
            />
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
              aria-label="Sort products"
              className="min-h-[42px] w-full sm:w-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] pl-8 pr-4 text-sm text-[var(--ink-primary)] cursor-pointer"
            >
              <option value="featured" className="bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
                Featured order
              </option>
              <option value="price-asc" className="bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
                Price: Low to high
              </option>
              <option value="price-desc" className="bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
                Price: High to low
              </option>
            </select>
          </div>

          <div
            className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-0.5 shrink-0"
            role="group"
            aria-label="Display currency"
          >
            <button
              type="button"
              onClick={() => onChangeCurrency('USD')}
              aria-pressed={currency === 'USD'}
              className={`min-h-[36px] rounded-md px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currency === 'USD'
                  ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              USD $
            </button>
            <button
              type="button"
              onClick={() => onChangeCurrency('KES')}
              aria-pressed={currency === 'KES'}
              className={`min-h-[36px] rounded-md px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

      {/* Category Filter Tabs */}
      <div
        className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--border-hairline)]"
        role="group"
        aria-label="Filter by product category"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={isActive}
              className={`pb-3 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-px ${
                isActive
                  ? 'border-[var(--accent-crimson)] font-semibold text-[var(--ink-primary)]'
                  : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {category === 'All' ? 'All Pieces' : category}{' '}
              <span className="font-tabular text-xs opacity-75">({categoryCounts[category]})</span>
            </button>
          );
        })}
      </div>

      {/* Uniform Aligned Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-8 sm:p-10 text-center">
          <p className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            No matching pieces found
          </p>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
            Try clearing your search or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 min-h-[42px] rounded-lg bg-[var(--ink-primary)] px-5 py-2 text-sm font-medium text-[var(--surface-canvas)] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {filteredProducts.map((product) => (
            <article key={product.id} className="group flex h-full flex-col justify-between gap-4">
              <div>
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  aria-label={`Inspect ${product.name} details and gallery`}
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

                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left font-display text-xl font-semibold text-[var(--ink-primary)] hover:underline underline-offset-4 cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <span className="font-tabular text-[15px] font-medium text-[var(--ink-primary)] whitespace-nowrap shrink-0">
                      {formatPrice(product.priceUsd, currency, product.priceFrom)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:line-clamp-2 sm:min-h-[2.75rem]">
                    {product.tagline}
                  </p>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3.5">
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="min-h-[40px] flex-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-3 py-2 text-xs sm:text-[13px] font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-card)] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Sizing &amp; gallery ({product.gallery.length})
                </button>

                <button
                  type="button"
                  onClick={() => onQuickAdd(product)}
                  aria-label={`Quick add ${product.name} to bag`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[var(--ink-primary)] px-3.5 text-xs sm:text-[13px] font-medium text-[var(--surface-canvas)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Bespoke Kenyan Colour Strip at bottom of Shop */}
      <div className="mt-14 sm:mt-16 border-t border-[var(--border-hairline)] pt-10">
        <div className="shanga-bead-strip mb-8 rounded-full opacity-80" aria-hidden="true" />
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
              Want Kenyan flag tones or your own colour sequence?
            </h2>
            <p className="max-w-xl text-sm sm:text-[15px] text-[var(--ink-secondary)]">
              Send your preferred piece name and colour palette to our Nairobi workshop on WhatsApp—no extra design fee for standard bead swaps.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              'Hello MaSanaa! I would like to request custom colours on one of your shop pieces.'
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-[var(--ink-primary)] px-5 py-2.5 text-sm font-medium text-[var(--surface-canvas)] hover:opacity-90 transition-opacity"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366] shrink-0" aria-hidden="true" />
            <span>Request custom colours</span>
          </a>
        </div>
      </div>
    </section>
  );
}
