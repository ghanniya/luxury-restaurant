export interface SignatureDish {
  id: string;
  shortTitle: string;
  title: string;
  origin: string;
  description: string;
  pairing: string;
  price: number;
  image: string;
}

export interface MenuDish {
  id: string;
  name: string;
  description?: string;
  price: number;
}

export interface MenuCategory {
  id: string;
  number: string;
  kicker: string;
  title: string;
  note?: string;
  image: string;
  imageAlt: string;
  items: MenuDish[];
}

export const RESTAURANT_NAME = 'Maison Verre';

export const HERO_AMBIANCE_IMAGE =
  '/src/assets/images/hero_dining_ambiance_1796476621360.jpg';

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'wagyu-ribeye',
    shortTitle: 'A5 Wagyu Ribeye',
    title: 'A5 Wagyu Ribeye',
    origin: 'Miyazaki, Japan',
    description:
      'Imported Japanese Wagyu, char-grilled to perfection, served with truffle butter and roasted bone marrow.',
    pairing: '2018 Pauillac Cabernet Blend',
    price: 118,
    image: '/src/assets/images/dish_wagyu_ribeye_1796476621837.jpg',
  },
  {
    id: 'chilean-sea-bass',
    shortTitle: 'Chilean Sea Bass',
    title: 'Pan-Seared Chilean Sea Bass',
    origin: 'Southern Atlantic',
    description:
      'Served on a bed of saffron risotto with a lemon-caper beurre blanc sauce.',
    pairing: '2021 Meursault Premier Cru',
    price: 64,
    image: '/src/assets/images/dish_chilean_seabass_1796476622456.jpg',
  },
  {
    id: 'truffle-tagliatelle',
    shortTitle: 'Truffle Tagliatelle',
    title: 'Black Truffle Tagliatelle',
    origin: 'Umbria & Emilia-Romagna',
    description:
      'Handmade pasta tossed in a rich Parmigiano-Reggiano cream sauce, topped with shaved Italian black truffles.',
    pairing: '2019 Barbaresco Nebbiolo',
    price: 56,
    image: '/src/assets/images/dish_truffle_tagliatelle_1796476621892.jpg',
  },
];

export const LUXURY_MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'starters',
    number: '01',
    kicker: 'First Impressions',
    title: 'Artisanal Starters (Appetizers)',
    image: '/src/assets/images/menu_artisanal_starters_1796477134366.jpg',
    imageAlt: 'Pan-seared Hokkaido jumbo scallops with caviar and cauliflower purée',
    items: [
      {
        id: 'hokkaido-scallops',
        name: 'Hokkaido Scallops',
        description:
          'Pan-seared jumbo scallops, cauliflower purée, crispy beef bacon bits, and caviar.',
        price: 34,
      },
      {
        id: 'wagyu-carpaccio',
        name: 'Wagyu Beef Carpaccio',
        description:
          'Thinly sliced raw Wagyu tenderloin, truffle aioli, wild arugula, and 24-month aged Parmesan.',
        price: 38,
      },
      {
        id: 'creamy-burrata',
        name: 'Creamy Burrata & Heirloom Tomatoes',
        description:
          'Fresh Italian burrata, basil pesto, balsamic glaze, served with toasted sourdough.',
        price: 26,
      },
      {
        id: 'truffle-arancini',
        name: 'Truffle Arancini',
        description:
          'Crispy risotto balls stuffed with wild mushrooms and mozzarella, served with garlic herb dip.',
        price: 24,
      },
    ],
  },
  {
    id: 'soups-greens',
    number: '02',
    kicker: 'Garden & Kettle',
    title: 'Soups & Greens',
    image: '/src/assets/images/menu_soups_greens_1796477135311.jpg',
    imageAlt: 'Classic Lobster Bisque with poached Maine lobster and cognac cream',
    items: [
      {
        id: 'lobster-bisque',
        name: 'Classic Lobster Bisque',
        description:
          'Velvety smooth broth infused with cognac cream and chunks of poached Maine lobster.',
        price: 28,
      },
      {
        id: 'caesar-salad',
        name: 'Artisanal Caesar Salad',
        description:
          'Baby gem lettuce, house-made Caesar dressing, garlic croutons, and shaved Parmigiano-Reggiano.',
        price: 22,
      },
      {
        id: 'quinoa-avocado',
        name: 'Quinoa & Avocado Superfood Salad',
        description:
          'Mixed greens, roasted beets, goat cheese, candied walnuts, and citrus vinaigrette.',
        price: 24,
      },
    ],
  },
  {
    id: 'pasta-risotto',
    number: '03',
    kicker: 'Artisanal Pasta Atelier',
    title: 'Handcrafted Pasta & Risotto',
    image: '/src/assets/images/dish_truffle_tagliatelle_1796476621892.jpg',
    imageAlt: 'Handmade truffle pasta and risotto crafted fresh daily',
    items: [
      {
        id: 'lobster-ravioli',
        name: 'Lobster Ravioli',
        description:
          'Handmade pasta parcels filled with Atlantic lobster in a rich saffron and cherry tomato bisque.',
        price: 48,
      },
      {
        id: 'mushroom-risotto',
        name: 'Wild Mushroom & Truffle Risotto',
        description:
          'Arborio rice slow-cooked with porcini mushrooms, white truffle oil, and mascarpone cheese.',
        price: 44,
      },
    ],
  },
  {
    id: 'butchers-block',
    number: '04',
    kicker: 'Prime Dry-Aged Hearth',
    title: 'The Butcher’s Block (Prime Cuts)',
    note: 'All steaks are grass-fed, dry-aged for 28 days, and served with your choice of Peppercorn, Mushroom, or Béarnaise sauce.',
    image: '/src/assets/images/dish_wagyu_ribeye_1796476621837.jpg',
    imageAlt: 'Prime dry-aged char-grilled steak with herb butter and bone marrow',
    items: [
      {
        id: 'filet-mignon',
        name: 'Filet Mignon (250g)',
        description:
          'The most tender cut of beef, lean and succulent, cooked to your preference.',
        price: 68,
      },
      {
        id: 'usda-prime-ribeye',
        name: 'USDA Prime Ribeye (350g)',
        description:
          'Richly marbled for maximum flavor, char-grilled with rosemary and garlic butter.',
        price: 76,
      },
      {
        id: 'rack-of-lamb',
        name: 'Herb-Crusted Rack of Lamb',
        description:
          'Australian lamb chops with a pistachio and herb crust, served with mint jus and fondant potatoes.',
        price: 64,
      },
    ],
  },
  {
    id: 'sea-poultry',
    number: '05',
    kicker: 'Coastal & Heritage',
    title: 'From The Sea & Poultry',
    image: '/src/assets/images/dish_chilean_seabass_1796476622456.jpg',
    imageAlt: 'Pan-seared coastal fish fillet over saffron risotto and herb emulsion',
    items: [
      {
        id: 'norwegian-salmon',
        name: 'Norwegian Salmon Fillet',
        description:
          'Crispy skin salmon, grilled asparagus, crushed herb potatoes, and hollandaise sauce.',
        price: 46,
      },
      {
        id: 'duck-breast',
        name: 'Pan-Roasted Duck Breast',
        description:
          'Served medium-rare with a sweet cherry reduction, parsnip purée, and glazed baby carrots.',
        price: 52,
      },
      {
        id: 'chicken-supreme',
        name: 'Corn-Fed Chicken Supreme',
        description:
          'Stuffed with spinach and ricotta, wrapped in turkey bacon, served with creamy polenta.',
        price: 40,
      },
    ],
  },
  {
    id: 'signature-sides',
    number: '06',
    kicker: 'Table Accompaniments',
    title: 'Signature Sides',
    image: '/src/assets/images/menu_signature_sides_1796477135178.jpg',
    imageAlt: 'Truffle & Parmesan hand-cut fries and grilled asparagus with lemon zest',
    items: [
      {
        id: 'truffle-fries',
        name: 'Truffle & Parmesan Hand-Cut Fries',
        price: 16,
      },
      {
        id: 'grilled-asparagus',
        name: 'Grilled Asparagus with Lemon Zest',
        price: 15,
      },
      {
        id: 'creamed-spinach',
        name: 'Creamed Spinach with Nutmeg',
        price: 15,
      },
      {
        id: 'garlic-mashed',
        name: 'Whipped Garlic Mashed Potatoes',
        price: 14,
      },
    ],
  },
  {
    id: 'decadent-desserts',
    number: '07',
    kicker: 'Sweet Finale',
    title: 'Decadent Desserts',
    image: '/src/assets/images/menu_decadent_desserts_1796477135090.jpg',
    imageAlt: '24K Gold Valrhona Chocolate Fondant with Madagascar vanilla bean gelato',
    items: [
      {
        id: 'gold-fondant',
        name: '24K Gold Chocolate Fondant',
        description:
          'Warm Valrhona chocolate lava cake, topped with edible gold leaf and Madagascar vanilla bean gelato.',
        price: 28,
      },
      {
        id: 'creme-brulee',
        name: 'Classic Vanilla Crème Brûlée',
        description:
          'Rich custard base topped with a layer of hardened caramelized sugar and fresh berries.',
        price: 19,
      },
      {
        id: 'italian-tiramisu',
        name: 'Authentic Italian Tiramisu',
        description:
          'Espresso-soaked Savoiardi biscuits layered with mascarpone mousse and cocoa.',
        price: 20,
      },
    ],
  },
  {
    id: 'elixirs-beverages',
    number: '08',
    kicker: 'Zero-Proof & Botanicals',
    title: 'Elixirs & Artisanal Beverages',
    image: '/src/assets/images/menu_elixirs_beverages_1796477135865.jpg',
    imageAlt: 'Smoked Rosemary and Grapefruit craft mocktail in crystal coupe glass',
    items: [
      {
        id: 'rosemary-grapefruit',
        name: 'Smoked Rosemary & Grapefruit Mocktail',
        price: 18,
      },
      {
        id: 'passionfruit-basil',
        name: 'Passionfruit & Basil Martini (Non-Alcoholic)',
        price: 18,
      },
      {
        id: 'san-pellegrino',
        name: 'San Pellegrino / Acqua Panna (Sparkling/Still Water)',
        price: 11,
      },
      {
        id: 'espresso-teas',
        name: 'Single-Origin Espresso & Artisanal Teas',
        price: 10,
      },
    ],
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  subtitle: string;
  category: 'Ambiance' | 'Kitchen' | 'Dishes';
  image: string;
}

export interface GuestReview {
  id: string;
  author: string;
  quote: string;
  rating: number;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'dining-seating',
    title: 'Main Dining Room',
    subtitle: 'Candlelit Seating Area',
    category: 'Ambiance',
    image: '/src/assets/images/hero_dining_ambiance_1796476621360.jpg',
  },
  {
    id: 'open-kitchen',
    title: 'The Chef’s Pass',
    subtitle: 'Open Exhibition Kitchen',
    category: 'Kitchen',
    image: '/src/assets/images/gallery_open_kitchen_1796477336970.jpg',
  },
  {
    id: 'wagyu-closeup',
    title: 'A5 Wagyu Ribeye',
    subtitle: 'Truffle Butter & Marrow',
    category: 'Dishes',
    image: '/src/assets/images/dish_wagyu_ribeye_1796476621837.jpg',
  },
  {
    id: 'seabass-closeup',
    title: 'Chilean Sea Bass',
    subtitle: 'Saffron Risotto & Beurre Blanc',
    category: 'Dishes',
    image: '/src/assets/images/dish_chilean_seabass_1796476622456.jpg',
  },
  {
    id: 'tagliatelle-closeup',
    title: 'Black Truffle Pasta',
    subtitle: 'Handmade Tagliatelle',
    category: 'Dishes',
    image: '/src/assets/images/dish_truffle_tagliatelle_1796476621892.jpg',
  },
  {
    id: 'scallops-closeup',
    title: 'Hokkaido Scallops',
    subtitle: 'Cauliflower Purée & Caviar',
    category: 'Dishes',
    image: '/src/assets/images/menu_artisanal_starters_1796477134366.jpg',
  },
  {
    id: 'bisque-closeup',
    title: 'Lobster Bisque',
    subtitle: 'Cognac Cream & Maine Lobster',
    category: 'Dishes',
    image: '/src/assets/images/menu_soups_greens_1796477135311.jpg',
  },
  {
    id: 'sides-closeup',
    title: 'Signature Sides',
    subtitle: 'Truffle Fries & Asparagus',
    category: 'Dishes',
    image: '/src/assets/images/menu_signature_sides_1796477135178.jpg',
  },
  {
    id: 'dessert-closeup',
    title: '24K Gold Fondant',
    subtitle: 'Valrhona Lava & Gelato',
    category: 'Dishes',
    image: '/src/assets/images/menu_decadent_desserts_1796477135090.jpg',
  },
  {
    id: 'elixir-closeup',
    title: 'Botanical Bar',
    subtitle: 'Smoked Rosemary Elixir',
    category: 'Ambiance',
    image: '/src/assets/images/menu_elixirs_beverages_1796477135865.jpg',
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'review-ahmed',
    author: 'Ahmed R.',
    quote:
      'The best Mutton Karahi I’ve had in a long time! The ambiance is great for families, and the staff is very polite. Highly recommended!',
    rating: 5,
  },
  {
    id: 'review-sara',
    author: 'Sara K.',
    quote:
      "We celebrated my husband's birthday here. The table setup was lovely, and the BBQ platter was out of this world. Will definitely visit again.",
    rating: 5,
  },
  {
    id: 'review-bilal',
    author: 'Bilal M.',
    quote:
      'Great food, reasonable prices, and very hygienic. Their Mint Margarita and Steaks are a must-try.',
    rating: 5,
  },
];
