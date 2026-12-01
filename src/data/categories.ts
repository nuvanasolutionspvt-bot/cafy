import { images, type ImageAsset } from './images';

/**
 * MENU CATEGORIES
 * `id` is shared by products.ts, the category grid and the menu filters.
 */
export type CategoryId =
  | 'thick-shakes'
  | 'pizza'
  | 'coffee'
  | 'sandwiches'
  | 'burgers'
  | 'snacks'
  | 'desserts'
  | 'beverages';

export interface Category {
  id: CategoryId;
  /** Title used on the big category grid */
  title: string;
  /** Short label used on menu filter chips */
  filterLabel: string;
  description: string;
  image: ImageAsset;
}

export const categories: Category[] = [
  {
    id: 'thick-shakes',
    title: 'Thick Shakes',
    filterLabel: 'Thick Shakes',
    description: 'Rich, creamy and made to be savoured slowly.',
    image: images.chocolateShake,
  },
  {
    id: 'pizza',
    title: 'Pizza',
    filterLabel: 'Pizza',
    description: 'Hot from the oven, loaded with melty cheese.',
    image: images.pizzaTop,
  },
  {
    id: 'coffee',
    title: 'Coffee',
    filterLabel: 'Coffee',
    description: 'Hot or iced — your daily dose of happy.',
    image: images.coldCoffee,
  },
  {
    id: 'sandwiches',
    title: 'Sandwiches',
    filterLabel: 'Sandwiches',
    description: 'Toasty, layered and full of flavour.',
    image: images.grilledSandwich,
  },
  {
    id: 'burgers',
    title: 'Burgers',
    filterLabel: 'Burgers',
    description: 'Stacked high and built to satisfy.',
    image: images.burger,
  },
  {
    id: 'snacks',
    title: 'Fries & Snacks',
    filterLabel: 'Snacks',
    description: 'Crispy, golden, impossible to share.',
    image: images.fries,
  },
  {
    id: 'desserts',
    title: 'Desserts',
    filterLabel: 'Desserts',
    description: 'A sweet ending to every craving.',
    image: images.brownie,
  },
  {
    id: 'beverages',
    title: 'Cold Beverages',
    filterLabel: 'Beverages',
    description: 'Chilled sips for warm days.',
    image: images.coldBeverage,
  },
];

export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;
