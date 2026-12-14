/**
 * MaSanaa Wristwear — Global Footer, Social Channels & Developer Credit
 * Author: MULWA
 */

import { Mail, MapPin } from 'lucide-react';
import { AppPage } from '../pages/HomePage';
import {
  FacebookIcon,
  InstagramIcon,
  PaymentBadges,
  PinterestIcon,
  TikTokIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from './SocialAndPaymentIcons';

interface FooterProps {
  onNavigate: (page: AppPage) => void;
}

const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://www.instagram.com/masanaa_official', Icon: InstagramIcon },
  { name: 'TikTok', href: 'https://www.tiktok.com/@masanaa_official', Icon: TikTokIcon },
  { name: 'Facebook', href: 'https://www.facebook.com/masanaa.official', Icon: FacebookIcon },
  { name: 'Pinterest', href: 'https://pin.it/4Dh58p2rd', Icon: PinterestIcon },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/channel/UC9ZTwe6uuwy9keoUKuDV8AA',
    Icon: YouTubeIcon,
  },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#171311] text-[#EFEAE2]">
      <div className="shanga-bead-strip opacity-90" aria-hidden="true" />
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Pages */}
          <div className="md:col-span-4 space-y-4">
            <img
              src="/assets/brand/masanaa-logo-white.svg"
              alt="MaSanaa"
              className="h-4 sm:h-[18px] w-auto"
            />
            <p className="max-w-xs text-sm leading-relaxed text-[#C4BCB2]">
              Kenyan glass beadwork, cowhide bands, and watchstraps crafted to order on Kimathi Street, Nairobi.
            </p>
            <div className="flex flex-wrap gap-5 pt-1 text-xs font-medium text-[#D6D3CC]">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Shop
              </button>
              <button
                type="button"
                onClick={() => onNavigate('customizer')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Custom Studio
              </button>
              <button
                type="button"
                onClick={() => onNavigate('how-it-works')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                How It Works
              </button>
            </div>
          </div>

          {/* Contact & Collection */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-medium text-[#9C9A93]">Studio &amp; Direct Orders</h2>
            <ul className="space-y-2.5 text-sm text-[#E8E6E1]">
              <li>
                <a
                  href="https://wa.me/254113427101"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366] shrink-0" aria-hidden="true" />
                  <span className="font-tabular text-xs sm:text-sm">+254 113 427101</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@masanaa.com"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#9C9A93] shrink-0" aria-hidden="true" />
                  <span>info@masanaa.com</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#9C9A93]">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Kimathi Street, Nairobi CBD</span>
              </li>
            </ul>
          </div>

          {/* Payments & Social */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-xs font-medium text-[#9C9A93]">Payments &amp; Channels</h2>
            <PaymentBadges />

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`MaSanaa on ${name}`}
                  title={name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#9C9A93] hover:border-white/30 hover:text-white transition-colors"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#807E77] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MaSanaa. Handcrafted in Nairobi, Kenya.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>Local collection &amp; international courier available.</p>
            <p className="text-[11px] text-[#6D6B64]">Developed by MULWA</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
