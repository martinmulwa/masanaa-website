/**
 * MaSanaa Wristwear — Product Media Frame & Fallback Vector Preview
 * Author: MULWA
 */

import { useState } from 'react';
import { BEAD_COLORS, Product } from '../data/masanaaData';

interface ProductVisualProps {
  variant: Product['svgVariant'];
  image?: string;
  hoverImage?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

function CraftSvg({ variant }: { variant: Product['svgVariant'] }) {
  const palette = ['#C4262E', '#1F4FD6', '#F6F5F0', '#F08A24', '#1A1615', '#1D8A54'];

  if (variant === 'loop-mini') {
    return (
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <rect width="400" height="300" fill="none" />
        <g transform="translate(200 150) rotate(-18)">
          <rect x="-148" y="-22" width="296" height="44" rx="22" fill="#A86234" stroke="#5A3014" strokeWidth="3" />
          <rect x="-136" y="-15" width="272" height="30" rx="15" fill="none" stroke="#78421D" strokeWidth="1.5" strokeDasharray="4 4" />
          <rect x="-86" y="-17" width="172" height="34" rx="6" fill="#2A1810" />
          {Array.from({ length: 14 }).map((_, col) =>
            [0, 1, 2].map((row) => {
              const color = palette[(col + row * 2) % palette.length];
              return (
                <circle
                  key={`${col}-${row}`}
                  cx={-76 + col * 11.7}
                  cy={-9 + row * 9}
                  r="3.8"
                  fill={color}
                  stroke="#00000033"
                  strokeWidth="0.8"
                />
              );
            })
          )}
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      <g transform="translate(200 150)">
        {Array.from({ length: 22 }).map((_, i) => {
          const angle = (i / 22) * Math.PI * 2;
          const color = BEAD_COLORS[i % BEAD_COLORS.length].hex;
          return (
            <circle
              key={i}
              cx={Math.cos(angle) * 76}
              cy={Math.sin(angle) * 76}
              r="11"
              fill={color}
              stroke="#19121033"
              strokeWidth="1.5"
            />
          );
        })}
      </g>
    </svg>
  );
}

function toWebpUrl(src?: string): string | undefined {
  if (!src) return undefined;
  return src.endsWith('.jpg') ? src.replace(/\.jpg$/, '.webp') : undefined;
}

export function ProductVisual({
  variant,
  image,
  hoverImage,
  alt,
  className = '',
  priority = false,
}: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);
  const [loadHover, setLoadHover] = useState(false);

  if (image && !imgError) {
    const webpImage = toWebpUrl(image);
    const webpHover = toWebpUrl(hoverImage);

    return (
      <div
        onMouseEnter={() => {
          if (hoverImage) setLoadHover(true);
        }}
        onFocus={() => {
          if (hoverImage) setLoadHover(true);
        }}
        className={`relative overflow-hidden bg-[var(--surface-card)] ${className}`}
      >
        <picture>
          {webpImage && <source srcSet={webpImage} type="image/webp" />}
          <img
            src={image}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          />
        </picture>
        {hoverImage && loadHover && (
          <picture className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100">
            {webpHover && <source srcSet={webpHover} type="image/webp" />}
            <img
              src={hoverImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </picture>
        )}
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-[var(--surface-card)] ${className}`}>
      <CraftSvg variant={variant} />
    </div>
  );
}
