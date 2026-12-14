/**
 * MaSanaa Wristwear — Order Process Timeline & FAQ Accordion
 * Author: MULWA
 */

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/masanaaData';

const STEPS = [
  {
    number: '01',
    title: 'Choose silhouette & sizing',
    body: 'Pick a bracelet or watchstrap from the collection, select your wrist measurement or lug width, and add any colour note.',
  },
  {
    number: '02',
    title: 'Confirm on WhatsApp',
    body: 'Send your bag directly to our Kimathi Street team to verify sizing, delivery timing, and M-Pesa or card payment.',
  },
  {
    number: '03',
    title: 'Crafted & dispatched',
    body: 'Our Nairobi makers finish your piece in 3 to 7 working days for Kimathi Street pickup or tracked courier shipping.',
  },
];

export function CraftAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-20 space-y-16 sm:space-y-20">
      {/* Ruled Editorial Process Timeline */}
      <section id="craft">
        <h1 className="font-display text-[clamp(1.9rem,3.8vw,3.1rem)] font-semibold leading-tight text-[var(--ink-primary)]">
          How an order works
        </h1>
        <p className="mt-2 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
          From choosing your wrist fit to collecting on Kimathi Street or receiving tracked courier delivery.
        </p>

        <div className="mt-7 sm:mt-8 shanga-bead-strip rounded-full opacity-85" aria-hidden="true" />

        <div className="mt-6 sm:mt-8 grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] md:grid-cols-3 md:divide-y-0 md:divide-x">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="py-6 sm:py-7 md:px-8 md:py-8 md:first:pl-0 md:last:pr-0 space-y-2.5"
            >
              <span className="font-tabular text-xs font-semibold text-[var(--accent-crimson)]">
                {step.number}
              </span>
              <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                {step.title}
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-semibold leading-tight text-[var(--ink-primary)]">
            Before you order
          </h2>
          <p className="mt-3 max-w-md text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            Every bracelet and watchstrap is crafted after you confirm your colours and fit. Here is what to expect.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-1">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 py-4 text-left font-display text-base sm:text-lg font-medium text-[var(--ink-primary)] hover:text-[var(--ink-secondary)] transition-colors cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--ink-secondary)] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    className="pb-5 pr-4 sm:pr-8 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
