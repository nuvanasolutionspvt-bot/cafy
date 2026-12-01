import { images, type ImageAsset } from './images';

/**
 * GALLERY — swap these for real café photos (see images.ts).
 * `tall` makes a portrait tile in the masonry layout.
 */
export interface GalleryItem {
  image: ImageAsset;
  caption: string;
  tall?: boolean;
}

export const gallery: GalleryItem[] = [
  { image: images.chocolateShake, caption: 'Thick shakes', tall: true },
  { image: images.margherita, caption: 'Pizza' },
  { image: images.cafeInterior, caption: 'Café ambience' },
  { image: images.coldCoffee, caption: 'Cold coffee', tall: true },
  { image: images.clubSandwich, caption: 'Sandwiches' },
  { image: images.burger, caption: 'Burgers', tall: true },
  { image: images.brownie, caption: 'Desserts' },
  { image: images.strawberryShake, caption: 'Strawberry shake', tall: true },
  { image: images.chocoDripShake, caption: 'Chocolate drizzle', tall: true },
  { image: images.dessert, caption: 'Sweet treats' },
  { image: images.cafeSeating, caption: 'Comfortable seating' },
  { image: images.loadedPizza, caption: 'Food presentation' },
];
