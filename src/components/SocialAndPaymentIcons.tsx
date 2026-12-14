/**
 * MaSanaa Wristwear — Brand Social Icons & Payment Method Badges
 * Author: MULWA
 */

import { SVGProps } from 'react';

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.02-.07Z" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21.5v-8.5h2.85l.43-3.32H13.5V7.56c0-.96.27-1.61 1.65-1.61h1.76V2.98A23.7 23.7 0 0 0 14.34 2.85c-2.55 0-4.29 1.55-4.29 4.41v2.46H7.16v3.32h2.89v8.46h3.45Z" />
    </svg>
  );
}

export function PinterestIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.17 2C6.59 2 3.5 5.66 3.5 9.65c0 1.85.99 4.15 2.56 4.88.24.11.37.06.42-.16.04-.17.26-1.03.36-1.43.03-.13.02-.24-.09-.37-.53-.62-.94-1.76-.94-2.82 0-2.72 2.04-5.35 5.51-5.35 3 0 5.1 2.04 5.1 4.95 0 3.29-1.66 5.58-3.82 5.58-1.2 0-2.09-.99-1.81-2.21.34-1.45 1.01-3.01 1.01-4.05 0-.93-.5-1.71-1.54-1.71-1.22 0-2.2 1.26-2.2 2.95 0 1.08.36 1.81.36 1.81l-1.46 6.18c-.38 1.61-.06 3.59-.03 3.79.02.12.17.15.24.06.1-.13 1.38-1.71 1.81-3.29.13-.46.72-2.75.72-2.75.38.72 1.49 1.36 2.67 1.36 3.51 0 6.03-3.23 6.03-7.55C20.5 5.42 17.07 2 12.17 2Z" />
    </svg>
  );
}

export function YouTubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81ZM9.96 15.05V8.95L15.3 12l-5.34 3.05Z" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15.01L2 22l5.13-1.35A9.9 9.9 0 1 0 12.04 2Zm5.78 14.07c-.24.68-1.42 1.3-1.97 1.38-.5.07-1.15.1-1.85-.12a16.8 16.8 0 0 1-1.69-.62c-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.37 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.72-.17 1.4Z" />
    </svg>
  );
}

export function PaymentBadges() {
  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label="Accepted payment methods">
      <div className="inline-flex h-9 items-center rounded-lg bg-white px-2.5 py-1 shadow-xs">
        <img
          src="/assets/brand/mpesa.svg"
          alt="M-Pesa"
          className="h-5 w-auto object-contain"
        />
      </div>
      <div className="inline-flex h-9 items-center rounded-lg bg-white px-2.5 py-1 shadow-xs">
        <img
          src="/assets/brand/visa.svg"
          alt="Visa"
          className="h-3.5 w-auto object-contain"
        />
      </div>
      <div className="inline-flex h-9 items-center rounded-lg bg-white px-2.5 py-1 shadow-xs">
        <img
          src="/assets/brand/mastercard.svg"
          alt="Mastercard"
          className="h-5 w-auto object-contain"
        />
      </div>
    </div>
  );
}
