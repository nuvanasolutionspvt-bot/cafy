import { images, type ImageAsset } from './images';
import type { CategoryId } from './categories';

/**
 * PRODUCT CATALOGUE — the single source of truth for every product
 * shown in "The Crowd Favourites" and the digital menu.
 *
 * price:      set a number (e.g. 149) to show a price, or leave `null`
 *             to show "Ask at counter". Currency lives in business.ts.
 * vegetarian: true  → green veg mark
 *             false → red non-veg mark
 *             undefined → no mark (use until confirmed)
 * featured:   shows the product in "The Crowd Favourites".
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  category: CategoryId;
  image: ImageAsset;
  price: number | null;
  vegetarian?: boolean;
  featured?: boolean;
}

export const products: Product[] = [
  // ---------- Thick Shakes ----------
  {
    id: 'chocolate-thick-shake',
    name: 'Chocolate Thick Shake',
    description: 'Deep, velvety chocolate blended thick and creamy.',
    category: 'thick-shakes',
    image: images.chocolateShake,
    price: null,
    vegetarian: true,
    featured: true,
  },
  {
    id: 'oreo-thick-shake',
    name: 'Oreo Thick Shake',
    description: 'Crunchy cookie pieces swirled into a cream-rich shake.',
    category: 'thick-shakes',
    image: images.oreoShake,
    price: null,
    vegetarian: true,
    featured: true,
  },
  {
    id: 'strawberry-thick-shake',
    name: 'Strawberry Thick Shake',
    description: 'Sweet, fruity and blushing pink in every sip.',
    category: 'thick-shakes',
    image: images.strawberryShake,
    price: null,
    vegetarian: true,
  },
  {
    id: 'vanilla-thick-shake',
    name: 'Vanilla Thick Shake',
    description: 'The timeless classic — smooth, mellow and creamy.',
    category: 'thick-shakes',
    image: images.vanillaShake,
    price: null,
    vegetarian: true,
  },

  // ---------- Pizza ----------
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    description: 'Tangy tomato, stretchy mozzarella and fragrant basil.',
    category: 'pizza',
    image: images.margherita,
    price: null,
    vegetarian: true,
    featured: true,
  },
  {
    id: 'cheese-burst-pizza',
    name: 'Cheese Burst Pizza',
    description: 'A molten cheese-filled crust for serious cheese lovers.',
    category: 'pizza',
    image: images.cheesePizza,
    price: null,
    vegetarian: true,
  },
  {
    id: 'loaded-veg-pizza',
    name: 'Loaded Veg Pizza',
    description: 'Piled high with colourful veggies and gooey cheese.',
    category: 'pizza',
    image: images.loadedPizza,
    price: null,
    vegetarian: true,
    featured: true,
  },

  // ---------- Coffee ----------
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    description: 'Chilled, frothy and perfectly smooth over ice.',
    category: 'coffee',
    image: images.coldCoffee,
    price: null,
    vegetarian: true,
    featured: true,
  },
  {
    id: 'classic-coffee',
    name: 'Classic Coffee',
    description: 'A warm, comforting cup for every kind of day.',
    category: 'coffee',
    image: images.classicCoffee,
    price: null,
    vegetarian: true,
  },
  {
    id: 'chocolate-coffee',
    name: 'Chocolate Coffee',
    description: 'Where rich cocoa meets bold coffee.',
    category: 'coffee',
    image: images.chocolateCoffee,
    price: null,
    vegetarian: true,
  },

  // ---------- Sandwiches ----------
  {
    id: 'grilled-sandwich',
    name: 'Grilled Sandwich',
    description: 'Golden, crisp and generously filled.',
    category: 'sandwiches',
    image: images.grilledSandwich,
    price: null,
    featured: true,
  },
  {
    id: 'club-sandwich',
    name: 'Club Sandwich',
    description: 'Layer upon layer of fresh, satisfying goodness.',
    category: 'sandwiches',
    image: images.clubSandwich,
    price: null,
  },
  {
    id: 'cheese-sandwich',
    name: 'Cheese Sandwich',
    description: 'Simple, toasty and oozing with melted cheese.',
    category: 'sandwiches',
    image: images.cheeseSandwich,
    price: null,
    vegetarian: true,
  },

  // ---------- Burgers ----------
  {
    id: 'classic-burger',
    name: 'Classic Burger',
    description: 'A soft bun, a hearty patty and all the right sauces.',
    category: 'burgers',
    image: images.burger,
    price: null,
    featured: true,
  },
  {
    id: 'cheese-burger',
    name: 'Cheese Burger',
    description: 'Our classic burger with an extra layer of melted cheese.',
    category: 'burgers',
    image: images.burgerAlt,
    price: null,
  },

  // ---------- Snacks ----------
  {
    id: 'french-fries',
    name: 'French Fries',
    description: 'Golden, crispy and lightly salted.',
    category: 'snacks',
    image: images.fries,
    price: null,
    vegetarian: true,
    featured: true,
  },

  // ---------- Desserts ----------
  {
    id: 'chocolate-brownie',
    name: 'Chocolate Brownie',
    description: 'Fudgy, rich and made for chocolate cravings.',
    category: 'desserts',
    image: images.brownie,
    price: null,
    featured: true,
  },
  {
    id: 'ice-cream-sundae',
    name: 'Ice Cream Sundae',
    description: 'Cool, creamy and topped with chocolate.',
    category: 'desserts',
    image: images.iceCream,
    price: null,
  },

  // ---------- Beverages ----------
  {
    id: 'cold-beverage',
    name: 'Cold Beverages',
    description: 'Icy, refreshing coolers for sunny afternoons.',
    category: 'beverages',
    image: images.coldBeverage,
    price: null,
    vegetarian: true,
    featured: true,
  },
];

export const featuredProducts = products.filter((p) => p.featured);
