export type ProductCategory = 'Bracelets' | 'Watchstraps' | 'Statement';

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  priceUsd: number;
  priceFrom?: boolean;
  tagline: string;
  description: string;
  image: string;
  highResImage: string;
  hoverImage?: string;
  gallery: string[];
  svgVariant:
    | 'shanga'
    | 'loop'
    | 'loop-mini'
    | 'shield'
    | 'shield-mini'
    | 'watchstrap-beaded'
    | 'watchstrap-plain'
    | 'boxbox';
  materials: string[];
  sizes: string[];
  leatherOptions?: string[];
  tag?: string;
  customizable: boolean;
  externalUrl: string;
}

export interface BeadColor {
  id: number;
  name: string;
  hex: string;
  ringHex: string;
  meaning: string;
}

export interface BeadPreset {
  name: string;
  story: string;
  pattern: number[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '254113427101';

export const buildWhatsAppUrl = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const HERO_IMAGE = '/assets/media/hero-poster.jpg';
export const HERO_VIDEO = '/assets/media/hero-showcase.mp4';
export const STUDIO_POSTER = '/assets/media/studio-poster.jpg';
export const STUDIO_VIDEO = '/assets/media/studio-teaser.mp4';

export const BEAD_COLORS: BeadColor[] = [
  {
    id: 0,
    name: 'Red',
    hex: '#C4262E',
    ringHex: '#9D1B22',
    meaning: 'Bravery, strength, and unity in Maasai beadwork.',
  },
  {
    id: 1,
    name: 'Blue',
    hex: '#1F4FD6',
    ringHex: '#15389C',
    meaning: 'Energy, open sky, and steady clarity.',
  },
  {
    id: 2,
    name: 'White',
    hex: '#F6F5F0',
    ringHex: '#CFCAC0',
    meaning: 'Peace, purity, and grounded beginnings.',
  },
  {
    id: 3,
    name: 'Green',
    hex: '#1D8A54',
    ringHex: '#13613A',
    meaning: 'Health, nourishment, and thriving land.',
  },
  {
    id: 4,
    name: 'Orange',
    hex: '#F08A24',
    ringHex: '#BF6710',
    meaning: 'Hospitality, warmth, and generous spirit.',
  },
  {
    id: 5,
    name: 'Black',
    hex: '#1A1615',
    ringHex: '#090707',
    meaning: 'Heritage, resilience, and quiet resolve.',
  },
];

export const BEAD_PRESETS: BeadPreset[] = [
  {
    name: 'Maasai Classic',
    story: 'Crimson, white, black, and cobalt rhythm',
    pattern: [0, 0, 2, 5, 2, 1],
  },
  {
    name: 'Nairobi Sun',
    story: 'Warm ochre orange, crimson, and ivory',
    pattern: [4, 4, 0, 2, 5, 2],
  },
  {
    name: 'Rift Valley',
    story: 'Emerald green, white, and deep obsidian',
    pattern: [3, 3, 2, 5, 3, 4],
  },
  {
    name: 'Midnight Cobalt',
    story: 'Electric blue, obsidian, and crisp white',
    pattern: [1, 1, 5, 2, 1, 5],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'shanga',
    name: 'Shanga',
    slug: 'shanga',
    category: 'Bracelets',
    priceUsd: 15.5,
    priceFrom: true,
    tagline: 'Iconic bead-by-bead Kenyan bracelet',
    description:
      'Our signature reimagining of classic East African beadwork. Hand-strung on durable cord to your exact colour sequence and wrist circumference.',
    image: '/assets/products/shanga-catalogue-one.jpg',
    highResImage: '/assets/products/shanga-large.jpg',
    hoverImage: '/assets/products/shanga-large.jpg',
    gallery: [
      '/assets/products/shanga-large.jpg',
      '/assets/products/shanga-catalogue-one.jpg',
    ],
    svgVariant: 'shanga',
    materials: ['Czech glass seed beads', 'Waxed braided cord', 'Brass clasp'],
    sizes: ['XS (15 cm)', 'S (16.5 cm)', 'M (18 cm)', 'L (19.5 cm)', 'XL (21 cm)'],
    tag: 'Signature Piece',
    customizable: true,
    externalUrl: 'https://masanaa.com/products/shanga/',
  },
  {
    id: 'loop',
    name: 'Loop',
    slug: 'loop',
    category: 'Bracelets',
    priceUsd: 50,
    tagline: 'Kenyan leather band with woven bead inlay',
    description:
      'Full-grain Kenyan vegetable-tanned leather anchored by a measured central field of tightly hand-stitched glass beadwork. Built for everyday wear.',
    image: '/assets/products/loop-catalogue-one.jpg',
    highResImage: '/assets/products/loop-large.jpg',
    hoverImage: '/assets/products/loop-catalogue-two.jpg',
    gallery: [
      '/assets/products/loop-large.jpg',
      '/assets/products/loop-catalogue-one.jpg',
      '/assets/products/loop-catalogue-two.jpg',
      '/assets/products/loop-catalogue-three.jpg',
      '/assets/products/loop-catalogue-four.jpg',
      '/assets/products/loop-catalogue-five.jpg',
      '/assets/products/loop-catalogue-six.jpg',
      '/assets/products/loop-catalogue-seven.jpg',
      '/assets/products/loop-catalogue-eight.jpg',
    ],
    svgVariant: 'loop',
    materials: ['Full-grain Kenyan leather', 'Hand-stitched glass beads', 'Suede lining'],
    sizes: ['S (16.5 cm)', 'M (18 cm)', 'L (19.5 cm)', 'XL (21 cm)'],
    leatherOptions: ['Chestnut', 'Espresso', 'Obsidian'],
    customizable: true,
    externalUrl: 'https://masanaa.com/products/loop/',
  },
  {
    id: 'loop-mini',
    name: 'Loop-mini',
    slug: 'loop-mini',
    category: 'Bracelets',
    priceUsd: 40,
    tagline: 'Slim leather profile for effortless stacking',
    description:
      'A narrower silhouette of the Loop bracelet designed to pair cleanly next to a wristwatch or stack alongside Shanga strands.',
    image: '/assets/products/loop-mini-catalogue-one.jpg',
    highResImage: '/assets/products/loop-mini-large.jpg',
    hoverImage: '/assets/products/loop-mini-catalogue-two.jpg',
    gallery: [
      '/assets/products/loop-mini-large.jpg',
      '/assets/products/loop-mini-catalogue-one.jpg',
      '/assets/products/loop-mini-catalogue-two.jpg',
      '/assets/products/loop-mini-catalogue-three.jpg',
      '/assets/products/loop-mini-catalogue-four.jpg',
      '/assets/products/loop-mini-catalogue-five.jpg',
      '/assets/products/loop-mini-catalogue-six.jpg',
      '/assets/products/loop-mini-catalogue-seven.jpg',
      '/assets/products/loop-mini-catalogue-eight.jpg',
    ],
    svgVariant: 'loop-mini',
    materials: ['Slim full-grain leather', 'Micro glass seed beads', 'Suede backing'],
    sizes: ['XS (15 cm)', 'S (16.5 cm)', 'M (18 cm)', 'L (19.5 cm)'],
    leatherOptions: ['Natural Tan', 'Chestnut', 'Obsidian'],
    customizable: true,
    externalUrl: 'https://masanaa.com/products/loop-mini/',
  },
  {
    id: 'shield',
    name: 'Shield',
    slug: 'shield',
    category: 'Bracelets',
    priceUsd: 80,
    tagline: 'Geometric diamond centerpiece on wide leather',
    description:
      'Defined by sharp Kenyan geometry: a central beaded diamond shield balanced by crisp horizontal rows along a supple leather cuff.',
    image: '/assets/products/shield-catalogue-one.jpg',
    highResImage: '/assets/products/shield-large.jpg',
    hoverImage: '/assets/products/shield-catalogue-two.jpg',
    gallery: [
      '/assets/products/shield-large.jpg',
      '/assets/products/shield-catalogue-one.jpg',
      '/assets/products/shield-catalogue-two.jpg',
      '/assets/products/shield-catalogue-three.jpg',
      '/assets/products/shield-catalogue-four.jpg',
      '/assets/products/shield-catalogue-five.jpg',
      '/assets/products/shield-catalogue-six.jpg',
      '/assets/products/shield-catalogue-seven.jpg',
      '/assets/products/shield-catalogue-eight.jpg',
    ],
    svgVariant: 'shield',
    materials: ['Heavyweight Kenyan hide', 'Geometric glass beadwork', 'Tie & toggle closure'],
    sizes: ['S (16.5 cm)', 'M (18 cm)', 'L (19.5 cm)', 'XL (21 cm)'],
    leatherOptions: ['Espresso', 'Chestnut', 'Obsidian'],
    tag: 'Artisan Favorite',
    customizable: true,
    externalUrl: 'https://masanaa.com/products/shield/',
  },
  {
    id: 'shield-mini',
    name: 'Shield-mini',
    slug: 'shield-mini',
    category: 'Bracelets',
    priceUsd: 60,
    tagline: 'Compact diamond geometry for daily wear',
    description:
      'All the architectural character of our Shield bracelet scaled into a lighter, lower-profile leather band.',
    image: '/assets/products/shield-mini-catalogue-one.jpg',
    highResImage: '/assets/products/shield-mini-large.jpg',
    hoverImage: '/assets/products/shield-mini-catalogue-two.jpg',
    gallery: [
      '/assets/products/shield-mini-large.jpg',
      '/assets/products/shield-mini-catalogue-one.jpg',
      '/assets/products/shield-mini-catalogue-two.jpg',
      '/assets/products/shield-mini-catalogue-three.jpg',
      '/assets/products/shield-mini-catalogue-four.jpg',
      '/assets/products/shield-mini-catalogue-five.jpg',
      '/assets/products/shield-mini-catalogue-six.jpg',
      '/assets/products/shield-mini-catalogue-seven.jpg',
      '/assets/products/shield-mini-catalogue-eight.jpg',
    ],
    svgVariant: 'shield-mini',
    materials: ['Supple Kenyan leather', 'Precision glass beadwork', 'Adjustable leather toggle'],
    sizes: ['XS (15 cm)', 'S (16.5 cm)', 'M (18 cm)', 'L (19.5 cm)'],
    leatherOptions: ['Chestnut', 'Espresso', 'Natural Tan'],
    customizable: true,
    externalUrl: 'https://masanaa.com/products/shield-mini/',
  },
  {
    id: 'watchstraps-beaded',
    name: 'Beaded Watchstrap',
    slug: 'watchstraps-beaded',
    category: 'Watchstraps',
    priceUsd: 100,
    tagline: 'Quick-release Kenyan leather & tapered beads',
    description:
      'Hand-stitched watch strap featuring quick-release spring bars, soft suede padding underneath, and tapered Maasai beadwork bespoke to your timepiece.',
    image: '/assets/products/watchstraps-beaded-catalogue-one.jpg',
    highResImage: '/assets/products/watchstraps-beaded-large.jpg',
    hoverImage: '/assets/products/watchstraps-beaded-catalogue-two.jpg',
    gallery: [
      '/assets/products/watchstraps-beaded-large.jpg',
      '/assets/products/watchstraps-beaded-catalogue-one.jpg',
      '/assets/products/watchstraps-beaded-catalogue-two.jpg',
      '/assets/products/watchstraps-beaded-catalogue-three.jpg',
      '/assets/products/watchstraps-beaded-catalogue-four.jpg',
      '/assets/products/watchstraps-beaded-catalogue-five.jpg',
      '/assets/products/watchstraps-beaded-catalogue-six.jpg',
    ],
    svgVariant: 'watchstrap-beaded',
    materials: ['Kenyan cowhide', 'Soft suede lining', 'Quick-release steel pins', 'Glass beads'],
    sizes: ['18 mm lug', '20 mm lug', '22 mm lug'],
    leatherOptions: ['Natural Tan', 'Chestnut', 'Obsidian'],
    tag: 'Quick-Release',
    customizable: true,
    externalUrl: 'https://masanaa.com/products/watchstraps-beaded/',
  },
  {
    id: 'watchstraps-plain',
    name: 'Plain Watchstrap',
    slug: 'watchstraps-plain',
    category: 'Watchstraps',
    priceUsd: 70,
    tagline: 'Minimalist hand-stitched leather & suede lining',
    description:
      'Clean-lined Kenyan leather watch strap built with tool-free quick-release pins, waxed saddle stitching, and breathable suede inner padding.',
    image: '/assets/products/watchstraps-plain-catalogue-one.jpg',
    highResImage: '/assets/products/watchstraps-plain-large.jpg',
    hoverImage: '/assets/products/watchstraps-plain-catalogue-two.jpg',
    gallery: [
      '/assets/products/watchstraps-plain-large.jpg',
      '/assets/products/watchstraps-plain-catalogue-one.jpg',
      '/assets/products/watchstraps-plain-catalogue-two.jpg',
      '/assets/products/watchstraps-plain-catalogue-three.jpg',
      '/assets/products/watchstraps-plain-catalogue-four.jpg',
    ],
    svgVariant: 'watchstrap-plain',
    materials: ['Full-grain Kenyan leather', 'Suede inner lining', 'Brushed steel buckle'],
    sizes: ['18 mm lug', '20 mm lug', '22 mm lug'],
    leatherOptions: ['Natural Tan', 'Chestnut', 'Espresso', 'Obsidian'],
    customizable: false,
    externalUrl: 'https://masanaa.com/products/watchstraps-plain/',
  },
  {
    id: 'boxbox',
    name: 'BoxBox',
    slug: 'boxbox',
    category: 'Statement',
    priceUsd: 320,
    tagline: 'Expansive architectural grid of light-catching beads',
    description:
      'Our flagship collector statement cuff. Over a thousand individual glass beads woven into a dense architectural grid that shifts colour as it catches light.',
    image: '/assets/products/boxbox-catalogue-one.jpg',
    highResImage: '/assets/products/boxbox-large.jpg',
    hoverImage: '/assets/products/boxbox-catalogue-two.jpg',
    gallery: [
      '/assets/products/boxbox-large.jpg',
      '/assets/products/boxbox-catalogue-one.jpg',
      '/assets/products/boxbox-catalogue-two.jpg',
      '/assets/products/boxbox-catalogue-three.jpg',
      '/assets/products/boxbox-catalogue-four.jpg',
      '/assets/products/boxbox-catalogue-five.jpg',
      '/assets/products/boxbox-catalogue-six.jpg',
      '/assets/products/boxbox-catalogue-seven.jpg',
      '/assets/products/boxbox-catalogue-eight.jpg',
    ],
    svgVariant: 'boxbox',
    materials: ['High-density glass bead grid', 'Reinforced leather trim', 'Custom fitted core'],
    sizes: ['S (16.5 cm)', 'M (18 cm)', 'L (19.5 cm)'],
    tag: 'Collector Edition',
    customizable: true,
    externalUrl: 'https://masanaa.com/products/boxbox/',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What does a Shanga bracelet cost?',
    answer:
      'Shanga starts from $15.50 USD and varies with wrist size and bead-pattern density. Every piece is strung after you place your order.',
  },
  {
    question: 'Where can I collect my order in Nairobi?',
    answer:
      'You can collect finished pieces in person at our Nairobi collection point on Kimathi Street. Message us on WhatsApp once you order to schedule your pickup window.',
  },
  {
    question: 'How long does crafting take, and do you ship internationally?',
    answer:
      'Each piece is made to order by Nairobi artisans, typically ready within 3–7 working days depending on complexity. We ship locally by courier across Kenya and internationally worldwide—ask us on WhatsApp for exact courier rates to your country.',
  },
  {
    question: 'Will the watchstraps fit my watch?',
    answer:
      'Yes. Both our Beaded and Plain watchstraps include tool-free quick-release spring bars and are made in 18 mm, 20 mm, and 22 mm lug widths to fit most mechanical, quartz, and smartwatches.',
  },
  {
    question: 'How can I pay?',
    answer:
      'We accept M-Pesa, Visa, and Mastercard. When you send your bag or custom colour request via WhatsApp, our team confirms sizing, final shipping, and sends your preferred payment link.',
  },
];
