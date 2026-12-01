/**
 * CENTRAL IMAGE REGISTRY
 * ---------------------------------------------------------------
 * Every photograph on the website is referenced from here.
 * These are temporary, royalty-free Unsplash photos. To use real
 * Softy Crunch photography:
 *
 *   1. Put the file in /public/images/ (e.g. /public/images/choco-shake.jpg)
 *   2. Replace the `src` below with '/images/choco-shake.jpg'
 *
 * Local paths are used as-is; Unsplash URLs get automatic resizing
 * and modern formats (WebP/AVIF) through `imgUrl()` / `imgSrcSet()`.
 */

export interface ImageAsset {
  src: string;
  alt: string;
}

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const images = {
  // Thick shakes
  chocolateShake: { src: u('1577805947697-89e18249d767'), alt: 'Chocolate thick shake topped with whipped cream and chocolate' },
  oreoShake: { src: u('1619158401201-8fa932695178'), alt: 'Oreo cookies and cream thick shake' },
  strawberryShake: { src: u('1611928237590-087afc90c6fd'), alt: 'Pink strawberry thick shake with whipped cream' },
  vanillaShake: { src: u('1568901839119-631418a3910d'), alt: 'Creamy vanilla thick shake with sprinkles' },
  cookieShake: { src: u('1572490122747-3968b75cc699'), alt: 'Cookie-topped thick shake' },
  chocoDripShake: { src: u('1638176066666-ffb2f013c7dd'), alt: 'Thick shake with chocolate drizzle' },

  // Pizza
  pizzaTop: { src: u('1513104890138-7c749659a591'), alt: 'Freshly baked pizza seen from above' },
  margherita: { src: u('1574071318508-1cdbab80d002'), alt: 'Margherita pizza with basil and melted cheese' },
  cheesePizza: { src: u('1565299624946-b28f40a0ae38'), alt: 'Cheesy pizza straight out of the oven' },
  loadedPizza: { src: u('1571407970349-bc81e7e96d47'), alt: 'Pizza loaded with vegetable toppings' },

  // Coffee
  coldCoffee: { src: u('1461023058943-07fcbe16d735'), alt: 'Iced cold coffee in a tall glass' },
  classicCoffee: { src: u('1495474472287-4d71bcdd2085'), alt: 'Hot coffee in a ceramic cup' },
  chocolateCoffee: { src: u('1509042239860-f550ce710b93'), alt: 'Creamy coffee with latte art' },

  // Sandwiches
  grilledSandwich: { src: u('1528735602780-2552fd46c7af'), alt: 'Grilled sandwich stacked with fresh fillings' },
  clubSandwich: { src: u('1567234669003-dce7a7a88821'), alt: 'Layered club sandwich' },
  cheeseSandwich: { src: u('1528736235302-52922df5c122'), alt: 'Toasted cheese sandwich' },

  // Burgers, snacks, desserts, beverages
  burger: { src: u('1568901346375-23c9450c58cd'), alt: 'Juicy burger with cheese and lettuce' },
  burgerAlt: { src: u('1550547660-d9450f859349'), alt: 'Stacked burger on a wooden board' },
  fries: { src: u('1573080496219-bb080dd4f877'), alt: 'Golden crispy french fries' },
  dessert: { src: u('1551024601-bec78aea704b'), alt: 'Sweet dessert platter' },
  brownie: { src: u('1606313564200-e75d5e30476c'), alt: 'Chocolate brownie dessert' },
  iceCream: { src: u('1563805042-7684c019e1cb'), alt: 'Scoops of ice cream' },
  coldBeverage: { src: u('1497534446932-c925b458314e'), alt: 'Chilled fruity coolers with ice' },
  mintCooler: { src: u('1551538827-9c037cb4f32a'), alt: 'Refreshing cold beverage with ice and mint' },

  // Café & people
  cafeInterior: { src: u('1554118811-1e0d58224f24'), alt: 'Warm, cosy café interior' },
  cafeInterior2: { src: u('1501339847302-ac426a4a7cbb'), alt: 'Café counter with warm lighting' },
  cafeSeating: { src: u('1445116572660-236099ec97a0'), alt: 'Comfortable café seating' },
  friendsTable: { src: u('1528605248644-14dd04022da1'), alt: 'Friends sharing food around a table' },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;

const isUnsplash = (src: string) => src.includes('images.unsplash.com');

/** Resized, auto-format URL (WebP/AVIF where supported). */
export function imgUrl(src: string, width = 1200, quality = 75): string {
  if (!isUnsplash(src)) return src;
  return `${src}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

/** Responsive srcset for <img>. */
export function imgSrcSet(src: string, widths: number[] = [400, 700, 1000, 1400]): string | undefined {
  if (!isUnsplash(src)) return undefined;
  return widths.map((w) => `${imgUrl(src, w)} ${w}w`).join(', ');
}
