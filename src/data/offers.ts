import { images, type ImageAsset } from './images';

/**
 * SPECIAL OFFERS
 * Leave the list empty and the site shows a tasteful "offers brewing"
 * placeholder — no fake discounts. Add real offers like this:
 *
 * {
 *   id: 'weekday-shake',
 *   title: 'Weekday Shake Break',
 *   description: 'Describe the real offer here.',
 *   badge: 'Mon – Thu',          // optional short label
 *   image: images.chocolateShake,
 *   validUntil: '31 Dec',        // optional
 * }
 */
export interface Offer {
  id: string;
  title: string;
  description: string;
  badge?: string;
  image: ImageAsset;
  validUntil?: string;
}

export const offers: Offer[] = [];

/** Visuals used by the placeholder banner when no offers are configured. */
export const offerPlaceholderImages: ImageAsset[] = [images.strawberryShake, images.cheesePizza, images.cookieShake];
