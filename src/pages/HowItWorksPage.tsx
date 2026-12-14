/**
 * MaSanaa Wristwear — Ordering Process, Materials & FAQ Page
 * Author: MULWA
 */

import { buildWhatsAppUrl } from '../data/masanaaData';
import { CraftAndFaq } from '../components/CraftAndFaq';
import { WhatsAppIcon } from '../components/SocialAndPaymentIcons';
import { AppPage } from './HomePage';

interface HowItWorksPageProps {
  onNavigate: (page: AppPage) => void;
}

const MATERIALS = [
  {
    label: 'Glasswork',
    title: 'Czech glass seed beads',
    detail:
      'Uniform, vibrant glass beads strung on double-waxed braided cord so colours never flake or fade.',
  },
  {
    label: 'Leathercraft',
    title: 'Kenyan vegetable-tanned hide',
    detail:
      'Full-grain Kenyan cowhide backed with breathable suede lining and waxed saddle stitching.',
  },
  {
    label: 'Dispatch',
    title: 'Kimathi Street & global courier',
    detail:
      'Collect finished pieces in Nairobi CBD at no cost, or ship worldwide with tracked air courier.',
  },
];

export function HowItWorksPage({ onNavigate }: HowItWorksPageProps) {
  return (
    <div className="pb-12">
      <CraftAndFaq />

      {/* Minimal Hairline Provenance Strip */}
      <section className="mx-auto max-w-[1440px] px-4 pb-10 sm:px-6 lg:px-10">
        <div className="border-t border-[var(--border-hairline)] pt-10 sm:pt-12">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            Materials &amp; Provenance
          </h2>
          <div className="mt-6 grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] md:grid-cols-3 md:divide-y-0 md:divide-x">
            {MATERIALS.map((mat) => (
              <div key={mat.title} className="py-6 sm:py-7 md:px-8 md:first:pl-0 md:last:pr-0 space-y-2">
                <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                  {mat.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                  {mat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 sm:mt-12 flex flex-col items-start justify-between gap-5 pt-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              Ready to order?
            </h2>
            <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)]">
              Explore the collection or message our Nairobi studio directly for sizing and custom colours.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--ink-primary)] px-5 py-2.5 text-sm font-medium text-[var(--surface-canvas)] hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>Browse Collection</span>
            </button>
            <a
              href={buildWhatsAppUrl('Hello MaSanaa! I have a question about custom sizing or shipping.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] px-5 py-2.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-card)] transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366] shrink-0" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
