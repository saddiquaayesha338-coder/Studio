export type ProductCategory = 'SKINCARE' | 'COLOUR';
export type ProductShape =
  | 'dropper'
  | 'tube'
  | 'jar'
  | 'tint'
  | 'lipstick'
  | 'compact'
  | 'bottle'
  | 'essence';

export interface ProductReview {
  author: string;
  city: string;
  text: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  volume: string;
  tagline: string;
  rating: number;
  shape: ProductShape;
  pastelBg: string;
  notes: {
    ingredients: string;
    howToUse: string;
    skinType: string;
  };
  reviews: ProductReview[];
}

export interface Ritual {
  id: string;
  number: string;
  mood: 'Glass Dew' | 'Calm Barrier' | 'Soft Colour';
  title: string;
  subtitle: string;
  stepIds: [string, string, string];
  benefit: string;
}

export interface CartEntry {
  key: string;
  product: Product;
  title: string;
  unitPrice: number;
  qty: number;
}

export interface ReceiptSnapshot {
  id: string;
  timestamp: string;
  items: CartEntry[];
  total: number;
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBBlsuXZXkOL6IZoQPaUo9eNubBimlKWU8OSiNMMorrsXTJNccLmCCxoAtopl4RPOHeDUoVgkvQXf7b4zRQgylMF4O4RCdJjjQXC_Vl5aEwWaDB3qfBnksphN_XSd1bos_7MWFGFiTcotEEHSIOfcnNsJqgGEu68TLiqkY6KhCxEdi_OTEBMezB1mERbO24O1AANahOJdt--7TROirbnOYRl6Jh7LZFw9HXpZEuvzD_L7qdmRAqzpv5o13jGgNCW0o';

export const FALLBACK_BOUTIQUE_IMAGE = '/src/assets/images/dasom_seoul_boutique_1797095272355.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'pink-plum-serum',
    name: 'Pink Plum Serum',
    price: 29,
    category: 'SKINCARE',
    volume: '30 ml',
    tagline: 'Plumping niacinamide & Korean maesil plum essence for glass-skin bounce.',
    rating: 4.9,
    shape: 'dropper',
    pastelBg: 'from-light-primary-container via-warm-cream to-blush-pink/40',
    notes: {
      ingredients: 'Green maesil plum ferment (62%), niacinamide 4%, panthenol, snow mushroom.',
      howToUse: 'Press 2–3 drops onto damp skin morning and night before moisturiser.',
      skinType: 'All skin types, especially dull or dehydrated.',
    },
    reviews: [
      {
        author: 'Minji K.',
        city: 'Seoul',
        text: 'Sinks in like silk and leaves that lit-from-within sheen under sunscreen.',
      },
      {
        author: 'Clara V.',
        city: 'Amsterdam',
        text: 'Zero stickiness. My cheeks look rested even on four hours of sleep.',
      },
    ],
  },
  {
    id: 'soft-melt-balm',
    name: 'Soft Melt Balm',
    price: 22,
    category: 'SKINCARE',
    volume: '120 ml',
    tagline: 'Cushion-soft sage cleansing balm that melts waterproof tint on contact.',
    rating: 4.9,
    shape: 'tube',
    pastelBg: 'from-sage-green/35 via-warm-cream to-light-surface-container-low',
    notes: {
      ingredients: 'Camellia japonica seed oil, centella asiatica, oat lipid, mugwort extract.',
      howToUse: 'Massage a coin-sized ribbon onto dry skin, add warm water to milk, rinse.',
      skinType: 'Sensitive, dry, and combination skin.',
    },
    reviews: [
      {
        author: 'Hana L.',
        city: 'Paris',
        text: 'Never stings my eyes and rinses completely clean without a tight feel.',
      },
      {
        author: 'Sora P.',
        city: 'Berlin',
        text: 'The sage tube looks sculptural on my sink and the balm smells faintly herbal.',
      },
    ],
  },
  {
    id: 'cloud-veil-cream',
    name: 'Cloud Veil Cream',
    price: 32,
    category: 'SKINCARE',
    volume: '50 ml',
    tagline: 'Whipped ceramide barrier cream with a weightless velvet-dew finish.',
    rating: 4.8,
    shape: 'jar',
    pastelBg: 'from-travertine-beige/40 via-warm-cream to-light-surface-container',
    notes: {
      ingredients: 'Triple ceramide complex, squalane, birch sap, madecassoside.',
      howToUse: 'Warm a pearl amount between fingertips and press gently over serum.',
      skinType: 'Dry, barrier-compromised, or wind-chapped skin.',
    },
    reviews: [
      {
        author: 'Elena M.',
        city: 'Milan',
        text: 'Feels like whipped butter yet disappears in seconds. Makeup sits beautifully.',
      },
      {
        author: 'Jiyeon C.',
        city: 'Seoul',
        text: 'Saved my skin barrier during winter heating season.',
      },
    ],
  },
  {
    id: 'mauve-jelly-tint',
    name: 'Mauve Jelly Tint',
    price: 18,
    category: 'COLOUR',
    volume: '4.5 g',
    tagline: 'Bouncy water-gel lip & cheek stain in cool muted fig-mauve.',
    rating: 4.9,
    shape: 'tint',
    pastelBg: 'from-mauve/30 via-light-primary-container to-warm-cream',
    notes: {
      ingredients: 'Hibiscus flower acid, hyaluronic microspheres, jojoba esters.',
      howToUse: 'Dab onto lips or apples of cheeks and tap out with a clean finger.',
      skinType: 'All undertones; buildable sheer-to-juicy.',
    },
    reviews: [
      {
        author: 'Noa R.',
        city: 'London',
        text: 'The exact muted mauve I have hunted for years—never turns neon.',
      },
      {
        author: 'Yuna S.',
        city: 'Tokyo',
        text: 'Stays put through iced matcha and feels cooling on application.',
      },
    ],
  },
  {
    id: 'berry-satin-lip',
    name: 'Berry Satin Lip',
    price: 23,
    category: 'COLOUR',
    volume: '3.5 g',
    tagline: 'Soft-focus cashmere lipstick in crushed mulberry with blurred edges.',
    rating: 4.8,
    shape: 'lipstick',
    pastelBg: 'from-blush-pink/35 via-mauve/20 to-warm-cream',
    notes: {
      ingredients: 'Rosehip butter, meadowfoam seed oil, micro-blurring mineral powders.',
      howToUse: 'Swipe at the center of lips and press together for a diffused Seoul stain.',
      skinType: 'All lip textures; non-drying satin matte.',
    },
    reviews: [
      {
        author: 'Camille D.',
        city: 'Brussels',
        text: 'Blurs lip lines like a filter without feeling waxy.',
      },
      {
        author: 'Eunji B.',
        city: 'Busan',
        text: 'One swipe gives that effortless bitten-berry look.',
      },
    ],
  },
  {
    id: 'petal-press-blush',
    name: 'Petal Press Blush',
    price: 25,
    category: 'COLOUR',
    volume: '6 g',
    tagline: 'Silky baked mineral blush that mimics a brisk afternoon walk.',
    rating: 4.9,
    shape: 'compact',
    pastelBg: 'from-blush-pink/45 via-warm-cream to-light-primary-container',
    notes: {
      ingredients: 'Lotus petal powder, squalane-coated pigments, silk amino acids.',
      howToUse: 'Sweep lightly across cheekbones and the bridge of the nose.',
      skinType: 'All skin types; zero chalkiness.',
    },
    reviews: [
      {
        author: 'Freya H.',
        city: 'Copenhagen',
        text: 'Melts into bare skin as if it is my own flush.',
      },
      {
        author: 'Daria K.',
        city: 'Vienna',
        text: 'The chrome-trimmed compact feels so substantial in hand.',
      },
    ],
  },
  {
    id: 'amber-dew-toner',
    name: 'Amber Dew Toner',
    price: 24,
    category: 'SKINCARE',
    volume: '150 ml',
    tagline: 'Cushioning fermented black-tea & ginseng first-step essence toner.',
    rating: 4.8,
    shape: 'bottle',
    pastelBg: 'from-travertine-beige/50 via-warm-cream to-light-surface-container-low',
    notes: {
      ingredients: 'Jeju black tea ferment, red ginseng water, beta-glucan.',
      howToUse: 'Pour into palms and pat gently into skin immediately after cleansing.',
      skinType: 'Normal, dry, and combination skin.',
    },
    reviews: [
      {
        author: 'Tessa W.',
        city: 'Zurich',
        text: 'Two layers of this and my skin feels bouncy for hours.',
      },
      {
        author: 'Jisoo N.',
        city: 'Seoul',
        text: 'Subtle warm tea scent and a gorgeous amber glass bottle.',
      },
    ],
  },
  {
    id: 'rice-milk-essence',
    name: 'Rice Milk Essence',
    price: 26,
    category: 'SKINCARE',
    volume: '100 ml',
    tagline: 'Milky Yeoju rice bran emulsion that calms redness and boosts luminosity.',
    rating: 5.0,
    shape: 'essence',
    pastelBg: 'from-light-surface-container via-warm-cream to-travertine-beige/40',
    notes: {
      ingredients: 'Yeoju rice bran extract (70%), ceramide NP, allantoin, oat milk.',
      howToUse: 'Shake gently and smooth 3–4 drops over toned skin morning and evening.',
      skinType: 'Redness-prone, sensitive, and dehydrated skin.',
    },
    reviews: [
      {
        author: 'Mina O.',
        city: 'Stockholm',
        text: 'Instantly cools redness around my nose and leaves a soft milky glow.',
      },
      {
        author: 'Sophie L.',
        city: 'Lyon',
        text: 'Paired with Soft Melt Balm, my routine has never been simpler.',
      },
    ],
  },
];

export const RITUALS: Ritual[] = [
  {
    id: 'glass-dew',
    number: '01',
    mood: 'Glass Dew',
    title: 'Morning Glass Skin',
    subtitle: 'Hydrate, plump, and bounce light without weight.',
    stepIds: ['amber-dew-toner', 'pink-plum-serum', 'rice-milk-essence'],
    benefit: 'Plump luminosity · Bouncy hydration',
  },
  {
    id: 'calm-barrier',
    number: '02',
    mood: 'Calm Barrier',
    title: 'Evening Velvet Reset',
    subtitle: 'Melt the day away and cocoon sensitive skin overnight.',
    stepIds: ['soft-melt-balm', 'rice-milk-essence', 'cloud-veil-cream'],
    benefit: 'Barrier repair · Redness relief',
  },
  {
    id: 'soft-colour',
    number: '03',
    mood: 'Soft Colour',
    title: 'Hannam Afternoon Flush',
    subtitle: 'Diffused berry-mauve colour that looks like bare skin.',
    stepIds: ['petal-press-blush', 'mauve-jelly-tint', 'berry-satin-lip'],
    benefit: 'Seamless monochromatic tint',
  },
];
