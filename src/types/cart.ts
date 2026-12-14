/**
 * MaSanaa Wristwear — Shopping Bag Type Definitions
 * Author: MULWA
 */

import { Product } from '../data/masanaaData';

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  priceUsd: number;
  quantity: number;
  size: string;
  leatherOption?: string;
  diyKit?: boolean;
  customBeads?: number[];
  customRows?: number;
  customCols?: number;
  customStyle?: string;
  customWord?: string;
  customBrief?: string;
  giftNote?: string;
  image?: string;
  svgVariant: Product['svgVariant'];
}
