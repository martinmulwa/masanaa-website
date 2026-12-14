/**
 * MaSanaa Wristwear — Top Navigation Bar & Theme Controls
 * Author: MULWA
 */

import { MouseEvent, useState } from 'react';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { AppPage, getPagePath } from '../pages/HomePage';

interface NavbarProps {
  activePage: AppPage;
  bagCount: number;
  darkMode: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: AppPage) => void;
  onOpenBag: () => void;
}

const NAV_ITEMS: Array<{ label: string; page: AppPage }> = [
  { label: 'Home', page: 'home' },
  { label: 'Shop', page: 'shop' },
  { label: 'Custom Studio', page: 'customizer' },
  { label: 'How It Works', page: 'how-it-works' },
];

export function Navbar({
  activePage,
  bagCount,
  darkMode,
  onToggleTheme,
  onNavigate,
  onOpenBag,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, page: AppPage) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      setMobileOpen(false);
      return;
    }
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--surface-canvas)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 sm:h-16 max-w-[1440px] items-center justify-between gap-3 sm:gap-6 lg:gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Scaled minimalist MaSanaa wordmark */}
        <a
          href={getPagePath('home')}
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="MaSanaa home"
          className="inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer py-1 opacity-95 hover:opacity-75 transition-opacity"
        >
          <img
            src="/assets/brand/masanaa-logo-dark.svg"
            alt="MaSanaa"
            className="h-4 sm:h-[19px] w-auto dark:hidden"
          />
          <img
            src="/assets/brand/masanaa-logo-white.svg"
            alt="MaSanaa"
            className="hidden h-4 sm:h-[19px] w-auto dark:block"
          />
        </a>

        {/* Zone 2: Minimal single-line navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.page;
            return (
              <a
                key={item.page}
                href={getPagePath(item.page)}
                onClick={(e) => handleLinkClick(e, item.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm tracking-tight transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
                  isActive
                    ? 'font-semibold text-[var(--ink-primary)] underline decoration-2 decoration-[var(--accent-crimson)] underline-offset-8'
                    : 'font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Minimal Shopping Bag */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            title={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg text-[var(--ink-secondary)] hover:bg-[var(--surface-card)] hover:text-[var(--ink-primary)] transition-colors shrink-0 cursor-pointer"
          >
            {darkMode ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag, ${bagCount} items`}
            className="inline-flex min-h-[38px] sm:min-h-[40px] items-center gap-1.5 sm:gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[13px] font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-card)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Bag</span>
            <span className="font-tabular text-xs text-[var(--ink-secondary)]">
              ({bagCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--ink-primary)] hover:bg-[var(--surface-card)] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.page;
              return (
                <a
                  key={item.page}
                  href={getPagePath(item.page)}
                  onClick={(e) => handleLinkClick(e, item.page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-left text-base transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--surface-card)] font-semibold text-[var(--ink-primary)]'
                      : 'font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-card)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
