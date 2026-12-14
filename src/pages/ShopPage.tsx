/**
 * MaSanaa Wristwear — Shop Collection Page
 * Author: MULWA
 */

import { Product } from '../data/masanaaData';
import { ProductCatalog } from '../components/ProductCatalog';

interface ShopPageProps {
  currency: 'USD' | 'KES';
  onChangeCurrency: (currency: 'USD' | 'KES') => void;
  onQuickAdd: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export function ShopPage({
  currency,
  onChangeCurrency,
  onQuickAdd,
  onSelectProduct,
}: ShopPageProps) {
  return (
    <div className="pb-8">
      <ProductCatalog
        currency={currency}
        onChangeCurrency={onChangeCurrency}
        onQuickAdd={onQuickAdd}
        onSelectProduct={onSelectProduct}
      />
    </div>
  );
}
