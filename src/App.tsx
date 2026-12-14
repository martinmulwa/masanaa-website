/**
 * MaSanaa Wristwear — Application Shell, Routing & Bag State
 * Author: MULWA
 */

import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import { BagDrawer } from './components/BagDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PRODUCTS, Product } from './data/masanaaData';
import type { CustomizerInitialSelection } from './pages/CustomizerPage';
import { AppPage, HomePage, getPagePath } from './pages/HomePage';
import { CartItem } from './types/cart';

const ShopPage = lazy(() => import('./pages/ShopPage').then((m) => ({ default: m.ShopPage })));
const CustomizerPage = lazy(() =>
  import('./pages/CustomizerPage').then((m) => ({ default: m.CustomizerPage }))
);
const HowItWorksPage = lazy(() =>
  import('./pages/HowItWorksPage').then((m) => ({ default: m.HowItWorksPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);

const BAG_STORAGE_KEY = 'masanaa_bag_v1';
const THEME_STORAGE_KEY = 'masanaa_theme_v1';

function readInitialRoute(): { page: AppPage; productSlug: string | null } {
  try {
    const params = new URLSearchParams(window.location.search);
    const pageParam = params.get('page');
    const pieceParam = params.get('piece');
    const path = window.location.pathname.toLowerCase();

    if ((pageParam === 'product' || path.startsWith('/products/')) && (pieceParam || path.startsWith('/products/'))) {
      const slugFromPath = path.startsWith('/products/')
        ? path.replace('/products/', '').replace(/\/$/, '')
        : null;
      return { page: 'shop', productSlug: pieceParam || slugFromPath };
    }

    let page: AppPage = 'home';
    if (pageParam === 'shop' || path.startsWith('/shop')) {
      page = 'shop';
    } else if (pageParam === 'customizer' || path.startsWith('/customizer')) {
      page = 'customizer';
    } else if (
      pageParam === 'how-it-works' ||
      path.startsWith('/how-it-works') ||
      path.startsWith('/faq')
    ) {
      page = 'how-it-works';
    }

    return { page, productSlug: null };
  } catch {
    return { page: 'home', productSlug: null };
  }
}

export default function App() {
  const initialRoute = readInitialRoute();

  const [activePage, setActivePage] = useState<AppPage>(initialRoute.page);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(() =>
    initialRoute.productSlug
      ? PRODUCTS.find((p) => p.slug === initialRoute.productSlug || p.id === initialRoute.productSlug) || null
      : null
  );

  const [bagItems, setBagItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved) return saved === 'dark';
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  const [currency, setCurrency] = useState<'USD' | 'KES'>('USD');
  const [bagOpen, setBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [customizerSelection, setCustomizerSelection] =
    useState<CustomizerInitialSelection | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted frames
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage failures in restricted frames
    }
  }, [bagItems]);

  useEffect(() => {
    if (selectedProduct) {
      document.title = `${selectedProduct.name} — MaSanaa Wristwear`;
      return;
    }
    switch (activePage) {
      case 'shop':
        document.title = 'Shop — MaSanaa Wristwear';
        break;
      case 'customizer':
        document.title = '3D Custom Studio — MaSanaa Wristwear';
        break;
      case 'how-it-works':
        document.title = 'How Ordering Works — MaSanaa Wristwear';
        break;
      default:
        document.title = 'MaSanaa — Beads & Leather, Made to Order in Nairobi';
    }
  }, [activePage, selectedProduct]);

  useEffect(() => {
    const onPopState = () => {
      const route = readInitialRoute();
      setActivePage(route.page);
      setSelectedProduct(
        route.productSlug
          ? PRODUCTS.find((p) => p.slug === route.productSlug || p.id === route.productSlug) || null
          : null
      );
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToPage = useCallback((page: AppPage) => {
    setSelectedProduct(null);
    setActivePage(page);

    try {
      const targetPath = getPagePath(page);
      if (window.location.pathname !== targetPath || window.location.search) {
        window.history.pushState({}, '', targetPath);
      }
    } catch {
      // Ignore history restrictions in sandboxed environments
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openSingleProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
    setActivePage('shop');

    try {
      const targetPath = `/products/${product.slug}`;
      if (window.location.pathname !== targetPath || window.location.search) {
        window.history.pushState({}, '', targetPath);
      }
    } catch {
      // Ignore history restrictions in sandboxed environments
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addItemToBag = (newItem: Omit<CartItem, 'cartItemId' | 'quantity'>) => {
    setBagItems((prev) => {
      const newBeadKey = newItem.customBeads ? newItem.customBeads.join(',') : '';
      const matchIndex = prev.findIndex((item) => {
        const existingBeadKey = item.customBeads ? item.customBeads.join(',') : '';
        return (
          item.productId === newItem.productId &&
          item.name === newItem.name &&
          item.priceUsd === newItem.priceUsd &&
          item.size === newItem.size &&
          item.leatherOption === newItem.leatherOption &&
          Boolean(item.diyKit) === Boolean(newItem.diyKit) &&
          item.giftNote === newItem.giftNote &&
          existingBeadKey === newBeadKey
        );
      });

      if (matchIndex > -1) {
        const updated = [...prev];
        updated[matchIndex] = {
          ...updated[matchIndex],
          quantity: updated[matchIndex].quantity + 1,
        };
        return updated;
      }

      return [
        ...prev,
        {
          ...newItem,
          cartItemId: `${newItem.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          quantity: 1,
        },
      ];
    });
    showToast(`Added ${newItem.name} to your bag`);
  };

  const handleQuickAdd = (product: Product) => {
    addItemToBag({
      productId: product.id,
      name: product.name,
      priceUsd: product.priceUsd,
      size: product.sizes[1] || product.sizes[0] || 'M (18 cm)',
      leatherOption: product.leatherOptions?.[0],
      image: product.image,
      svgVariant: product.svgVariant,
    });
  };

  const handleProductAdd = ({
    product,
    size,
    leatherOption,
    giftNote,
  }: {
    product: Product;
    size: string;
    leatherOption?: string;
    giftNote?: string;
  }) => {
    addItemToBag({
      productId: product.id,
      name: product.name,
      priceUsd: product.priceUsd,
      size,
      leatherOption,
      giftNote,
      image: product.image,
      svgVariant: product.svgVariant,
    });
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setBagItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
      <Navbar
        activePage={activePage}
        bagCount={bagCount}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        onNavigate={navigateToPage}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto flex min-h-[50vh] max-w-[1440px] items-center justify-center px-6 py-16 text-sm text-[var(--ink-secondary)]">
              Loading...
            </div>
          }
        >
          {selectedProduct ? (
            <ProductDetailPage
              product={selectedProduct}
              currency={currency}
              onChangeCurrency={setCurrency}
              onBackToShop={() => navigateToPage('shop')}
              onSelectProduct={openSingleProduct}
              onCustomizeProduct={(product) => {
                const id = product.id.toLowerCase();
                if (id === 'watchstraps-beaded') {
                  setCustomizerSelection({ productId: 'watch', style: 'Beaded' });
                } else if (id === 'loop') {
                  setCustomizerSelection({ productId: 'leather', style: 'Loop' });
                } else if (id === 'loop-mini') {
                  setCustomizerSelection({ productId: 'leather', style: 'Loop-mini' });
                } else if (id === 'shield') {
                  setCustomizerSelection({ productId: 'leather', style: 'Shield' });
                } else if (id === 'shield-mini') {
                  setCustomizerSelection({ productId: 'leather', style: 'Shield-mini' });
                } else {
                  setCustomizerSelection({ productId: 'shanga', style: 'Standard' });
                }
                navigateToPage('customizer');
              }}
              onAddToBag={handleProductAdd}
            />
          ) : (
            <>
              {activePage === 'home' && (
                <HomePage
                  currency={currency}
                  onNavigate={navigateToPage}
                  onSelectProduct={openSingleProduct}
                />
              )}

              {activePage === 'shop' && (
                <ShopPage
                  currency={currency}
                  onChangeCurrency={setCurrency}
                  onQuickAdd={handleQuickAdd}
                  onSelectProduct={openSingleProduct}
                />
              )}

              {activePage === 'customizer' && (
                <CustomizerPage
                  currency={currency}
                  onChangeCurrency={setCurrency}
                  initialSelection={customizerSelection}
                  onAddCustomToBag={addItemToBag}
                  onNavigate={navigateToPage}
                />
              )}

              {activePage === 'how-it-works' && (
                <HowItWorksPage onNavigate={navigateToPage} />
              )}
            </>
          )}
        </Suspense>
      </main>

      <Footer onNavigate={navigateToPage} />

      <BagDrawer
        isOpen={bagOpen}
        items={bagItems}
        currency={currency}
        onChangeCurrency={setCurrency}
        onClose={() => setBagOpen(false)}
        onBrowseShop={() => navigateToPage('shop')}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />

      {/* Non-blocking Bag Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 z-[65] flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/15 bg-[#111110] px-4 py-2.5 text-sm font-medium text-white shadow-xl"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setBagOpen(true);
            }}
            className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 text-xs font-medium text-[#111110] hover:bg-[#F2F1ED] cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="h-3 w-3" aria-hidden="true" />
            <span>Open bag</span>
          </button>
        </div>
      )}
    </div>
  );
}
