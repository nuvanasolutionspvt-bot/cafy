/**
 * BUSINESS DETAILS — fill these in with Softy Crunch's real information.
 *
 * Anything left as `null` is hidden automatically: no fake numbers,
 * addresses or links are ever shown. As soon as you add a value,
 * the matching buttons (Call Now, WhatsApp Us, Get Directions,
 * Follow on Instagram, Order Now…) start working everywhere on the site.
 */
export interface OpeningHours {
  days: string; // e.g. 'Monday – Friday'
  hours: string; // e.g. '11:00 AM – 11:00 PM'
}

export interface BusinessConfig {
  name: string;
  tagline: string;
  shortDescription: string;
  /** Path to a logo image (e.g. '/images/logo.svg'). null = typographic logo. */
  logoUrl: string | null;
  address: string | null;
  /** Phone in international format, e.g. '+919876543210' */
  phone: string | null;
  /** WhatsApp number in international format, digits only, e.g. '919876543210' */
  whatsapp: string | null;
  /** Default WhatsApp message used by "Order Now" / "WhatsApp Us" */
  whatsappMessage: string;
  email: string | null;
  openingHours: OpeningHours[];
  /** Full Google Maps link to the café */
  googleMapsUrl: string | null;
  /** Google Maps embed URL (Share → Embed a map → copy the src) */
  googleMapsEmbedUrl: string | null;
  instagramUrl: string | null;
  instagramHandle: string | null;
  facebookUrl: string | null;
  /** Currency symbol shown next to configured prices */
  currency: string;
}

export const business: BusinessConfig = {
  name: 'Softy Crunch',
  tagline: 'Good food. Great vibes. Happy moments.',
  shortDescription:
    'Thick shakes, cheesy pizzas, coffee, sandwiches and irresistible bites — made for your cravings.',
  logoUrl: null,
  address: null,
  phone: null,
  whatsapp: null,
  whatsappMessage: "Hi Softy Crunch! I'd like to place an order.",
  email: null,
  openingHours: [],
  googleMapsUrl: null,
  googleMapsEmbedUrl: null,
  instagramUrl: null,
  instagramHandle: null,
  facebookUrl: null,
  currency: '₹',
};

/* ---------- derived links (do not edit) ---------- */

export const links = {
  call: business.phone ? `tel:${business.phone.replace(/\s+/g, '')}` : null,
  whatsapp: business.whatsapp
    ? `https://wa.me/${business.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(business.whatsappMessage)}`
    : null,
  directions: business.googleMapsUrl,
  instagram: business.instagramUrl,
  facebook: business.facebookUrl,
  email: business.email ? `mailto:${business.email}` : null,
};

/**
 * Where "Order Now" goes: WhatsApp if set, otherwise a phone call,
 * otherwise the on-site menu.
 */
export const orderLink: { href: string; external: boolean } = links.whatsapp
  ? { href: links.whatsapp, external: true }
  : links.call
    ? { href: links.call, external: false }
    : { href: '#menu', external: false };

export const hasContactDetails = Boolean(
  business.address ||
    business.phone ||
    business.whatsapp ||
    business.googleMapsUrl ||
    business.instagramUrl ||
    business.facebookUrl ||
    business.openingHours.length,
);

export function formatPrice(price: number | null): string {
  return price === null ? 'Ask at counter' : `${business.currency}${price}`;
}
