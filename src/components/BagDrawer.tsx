import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/masanaaData';
import { BEAD_PALETTE } from '../customizer/beadPatterns';
import { STUDIO_BEAD_COLORS } from '../customizer/customizerData';
import { CartItem } from '../types/cart';
import { formatPrice } from './ProductCatalog';
import { WhatsAppIcon } from './SocialAndPaymentIcons';

interface BagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  currency: 'USD' | 'KES';
  onChangeCurrency: (currency: 'USD' | 'KES') => void;
  onClose: () => void;
  onBrowseShop: () => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  isOpen,
  items,
  currency,
  onChangeCurrency,
  onClose,
  onBrowseShop,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [paymentMethod, setPaymentMethod] = useState<'M-Pesa' | 'Visa / Mastercard'>('M-Pesa');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalUsd = items.reduce((sum, item) => sum + item.priceUsd * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const orderLines = items.map((item) => {
    const details = [item.size];
    if (item.leatherOption) details.push(`${item.leatherOption} leather`);
    if (item.diyKit) details.push('DIY Kit included');
    if (item.customWord) details.push(`text: "${item.customWord}"`);
    if (item.customBrief) details.push(`brief: "${item.customBrief}"`);
    if (item.giftNote) details.push(`note: "${item.giftNote}"`);
    if (item.customBeads) {
      const isStudioItem = item.productId.startsWith('custom-studio-');
      const counts = new Map<string, number>();
      item.customBeads.forEach((c) => {
        const name = isStudioItem
          ? STUDIO_BEAD_COLORS[c]?.name || 'Black'
          : BEAD_PALETTE[c]?.name || 'Red';
        counts.set(name, (counts.get(name) || 0) + 1);
      });
      const summary = Array.from(counts.entries())
        .map(([name, count]) => `${name}×${count}`)
        .join(', ');
      details.push(`custom bead pattern (${item.customBeads.length} beads): [${summary}]`);
    }
    return `- ${item.quantity}x ${item.name} (${details.join(' · ')}) — $${(
      item.priceUsd * item.quantity
    ).toFixed(2)}`;
  });

  const fulfillmentLabel =
    fulfillment === 'pickup'
      ? 'Nairobi Collection Point (Kimathi Street)'
      : 'Courier / International Delivery';

  const whatsappSummary = `Hello MaSanaa! I'd like to order:\n${orderLines.join(
    '\n'
  )}\n\nFulfillment: ${fulfillmentLabel}\nPreferred payment: ${paymentMethod}\nEstimated subtotal: $${totalUsd.toFixed(
    2
  )} (before shipping & final sizing check).`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in sandbox fallback ignored cleanly
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your shopping bag"
      onClick={onClose}
    >
      <div
        className="flex min-h-full max-h-dvh w-full max-w-md flex-col overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden bg-[var(--surface-canvas)] text-[var(--ink-primary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shanga-bead-strip shrink-0" aria-hidden="true" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[var(--accent-crimson)]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold">
              Your Bag <span className="font-tabular text-sm font-medium text-[var(--ink-secondary)]">({totalCount})</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="inline-flex rounded-md border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-0.5"
              role="group"
              aria-label="Bag currency"
            >
              <button
                type="button"
                onClick={() => onChangeCurrency('USD')}
                aria-pressed={currency === 'USD'}
                className={`rounded px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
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
                className={`rounded px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  currency === 'KES'
                    ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                KES
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close shopping bag"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] hover:bg-[var(--surface-card)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 px-5 py-4 sm:px-6 space-y-5">
          {items.length === 0 ? (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center py-10 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-secondary)]">
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-lg font-semibold">Your bag is empty</p>
              <p className="mt-1 max-w-xs text-sm text-[var(--ink-secondary)]">
                Add a handcrafted bracelet or watchstrap from the collection to begin an order.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseShop();
                }}
                className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-[var(--ink-primary)] px-5 py-2 text-sm font-medium text-[var(--surface-canvas)] cursor-pointer"
              >
                Browse collection
              </button>
            </div>
          ) : (
            <>
              <div className="divide-y divide-[var(--border-hairline)]">
                {items.map((item) => (
                  <div key={item.cartItemId} className="py-3.5 first:pt-0">
                    <div className="flex items-start gap-3.5">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className="h-14 w-[74px] shrink-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] object-cover"
                        />
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-display text-base font-semibold text-[var(--ink-primary)] truncate">
                            {item.name}
                          </h3>
                          <span className="font-tabular text-sm font-semibold text-[var(--ink-primary)] whitespace-nowrap shrink-0">
                            {formatPrice(item.priceUsd * item.quantity, currency)}
                          </span>
                        </div>

                        <p className="mt-0.5 text-[13px] text-[var(--ink-secondary)]">
                          {item.size}
                          {item.leatherOption ? ` · ${item.leatherOption} leather` : ''}
                          {item.diyKit ? ' · DIY Kit (+$2)' : ''}
                        </p>

                        {item.customWord && (
                          <p className="mt-1 text-xs font-medium text-[var(--accent-cobalt)]">
                            Woven text: {item.customWord}
                          </p>
                        )}
                        {item.giftNote && (
                          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                            Note: {item.giftNote}
                          </p>
                        )}
                        {item.customBeads && (
                          <div className="mt-1.5 flex flex-wrap items-center gap-1" aria-label="Custom bead pattern preview">
                            {item.customBeads.slice(0, 14).map((colorIdx, idx) => {
                              const hex = item.productId.startsWith('custom-studio-')
                                ? STUDIO_BEAD_COLORS[colorIdx]?.hex
                                : BEAD_PALETTE[colorIdx]?.hex;
                              return (
                                <span
                                  key={idx}
                                  className="h-2.5 w-2.5 rounded-full border border-black/20"
                                  style={{ backgroundColor: hex || '#141414' }}
                                />
                              );
                            })}
                          </div>
                        )}

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                              aria-label={`Decrease ${item.name} quantity`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-l-lg hover:bg-[var(--surface-card)] cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="font-tabular min-w-[26px] text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                              aria-label={`Increase ${item.name} quantity`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-r-lg hover:bg-[var(--surface-card)] cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartItemId)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="inline-flex min-h-[32px] items-center gap-1 px-2 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-crimson)] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fulfillment & Payment Selector */}
              <div className="space-y-3.5 border-t border-[var(--border-hairline)] pt-4">
                <div>
                  <p className="text-[13px] font-medium text-[var(--ink-secondary)]">
                    Collection or delivery
                  </p>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      aria-pressed={fulfillment === 'pickup'}
                      className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        fulfillment === 'pickup'
                          ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)]'
                      }`}
                    >
                      Kimathi St Pickup
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      aria-pressed={fulfillment === 'delivery'}
                      className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        fulfillment === 'delivery'
                          ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)]'
                      }`}
                    >
                      Courier Shipping
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-[13px] font-medium text-[var(--ink-secondary)]">
                    Preferred payment
                  </p>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('M-Pesa')}
                      aria-pressed={paymentMethod === 'M-Pesa'}
                      className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        paymentMethod === 'M-Pesa'
                          ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)]'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>M-Pesa</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Visa / Mastercard')}
                      aria-pressed={paymentMethod === 'Visa / Mastercard'}
                      className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        paymentMethod === 'Visa / Mastercard'
                          ? 'bg-[var(--ink-primary)] text-[var(--surface-canvas)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)]'
                      }`}
                    >
                      <CreditCard className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Visa / Mastercard</span>
                    </button>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="inline-flex h-5 items-center rounded bg-white px-1.5 border border-black/10">
                      <img src="/assets/brand/mpesa.svg" alt="M-Pesa" className="h-3 w-auto" />
                    </span>
                    <span className="inline-flex h-5 items-center rounded bg-white px-1.5 border border-black/10">
                      <img src="/assets/brand/visa.svg" alt="Visa" className="h-2.5 w-auto" />
                    </span>
                    <span className="inline-flex h-5 items-center rounded bg-white px-1.5 border border-black/10">
                      <img src="/assets/brand/mastercard.svg" alt="Mastercard" className="h-3 w-auto" />
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Checkout Footer */}
        {items.length > 0 && (
          <div className="mt-auto border-t border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-5 py-4 sm:px-6 space-y-2.5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[var(--ink-secondary)]">Estimated subtotal</span>
              <span className="font-tabular text-lg font-semibold text-[var(--ink-primary)]">
                {formatPrice(totalUsd, currency)}
              </span>
            </div>
            <p className="text-[13px] leading-snug text-[var(--ink-secondary)]">
              Final sizing and courier shipping are confirmed with our Nairobi studio before payment.
            </p>

            <a
              href={buildWhatsAppUrl(whatsappSummary)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--ink-primary)] px-5 py-2.5 text-sm font-medium text-[var(--surface-canvas)] hover:opacity-90 transition-opacity"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-card)] cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Summary copied' : 'Copy order summary'}</span>
              </button>
              <button
                type="button"
                onClick={onClearBag}
                className="min-h-[36px] rounded-lg px-2.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-crimson)] cursor-pointer"
              >
                Clear bag
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
