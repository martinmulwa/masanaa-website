/**
 * MaSanaa Wristwear — Hero Film Showcase & Studio Facts
 * Author: MULWA
 */

import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, HERO_VIDEO } from '../data/masanaaData';

interface HeroSectionProps {
  onShopClick: () => void;
  onHowItWorksClick: () => void;
}

const STUDIO_FACTS = [
  {
    title: 'Crafted after ordering',
    detail: 'Hand-strung on Kimathi Street in 3 to 7 working days',
  },
  {
    title: 'Nairobi CBD pickup',
    detail: 'Complimentary collection in central Nairobi',
  },
  {
    title: 'Kenya & worldwide',
    detail: 'Tracked door-to-door courier settled before dispatch',
  },
  {
    title: 'M-Pesa & card ready',
    detail: 'Pay via M-Pesa, Visa, or Mastercard once fit is set',
  },
];

export function HeroSection({ onShopClick, onHowItWorksClick }: HeroSectionProps) {
  return (
    <section id="top" className="mx-auto max-w-[1440px] px-4 pt-4 pb-8 sm:px-6 sm:pt-6 sm:pb-10 lg:px-10 lg:pt-8">
      {/* Full-Bleed Architectural Film Hero */}
      <div className="relative overflow-hidden rounded-xl bg-[#171311] min-h-[390px] sm:min-h-[480px] lg:min-h-[560px] flex items-end">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_IMAGE}
          aria-label="MaSanaa artisan beaded bracelets and leather watchstraps crafted in Nairobi"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>

        {/* Rich espresso scrim ensuring effortless legibility across every video frame */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120E0C]/94 via-[#120E0C]/55 to-[#120E0C]/15" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120E0C]/80 via-[#120E0C]/30 to-transparent" />

        <div className="relative z-10 w-full p-5 sm:p-10 lg:p-14">
          <div className="max-w-2xl space-y-3.5 sm:space-y-4">
            <h1 className="font-display text-[clamp(1.9rem,4.6vw,4rem)] font-semibold leading-[1.06] text-white">
              Kenyan beadwork &amp; leather, made to order in Nairobi.
            </h1>
            <p className="max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#EDE7DE]">
              Hand-strung Shanga bracelets, full-grain cowhide cuffs, and quick-release watchstraps built on Kimathi Street to your exact fit.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={onShopClick}
                className="inline-flex min-h-[44px] sm:min-h-[46px] items-center gap-2 rounded-lg bg-[#E8B038] px-5 sm:px-6 py-2.5 text-sm font-semibold text-[#171311] hover:bg-[#F2BF4E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore the Shop</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onHowItWorksClick}
                className="inline-flex min-h-[44px] sm:min-h-[46px] items-center rounded-lg border border-white/35 bg-black/25 px-4 sm:px-5 py-2.5 text-sm font-medium text-white hover:bg-black/45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>How ordering works</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Authentic Kenyan Shanga Bead Ribbon Divider */}
      <div className="mt-5 sm:mt-6 shanga-bead-strip rounded-full opacity-90" aria-hidden="true" />

      {/* Crisp Readable Studio Facts */}
      <div className="mt-3 sm:mt-4 grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] sm:grid-cols-2 sm:divide-y-0 sm:gap-x-8 lg:grid-cols-4 lg:gap-0 lg:divide-x">
        {STUDIO_FACTS.map((item) => (
          <div key={item.title} className="py-3.5 sm:py-4 lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <h2 className="font-display text-[15px] font-semibold text-[var(--ink-primary)]">
              {item.title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
