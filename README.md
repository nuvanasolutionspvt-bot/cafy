# Softy Crunch Café — Website

React + Vite + TypeScript + Tailwind CSS v4, animated with GSAP ScrollTrigger and Framer Motion.

## Run it

```bash
npm install
npm run dev       # local development → http://localhost:5173
npm run build     # production build → /dist
npm run preview   # preview the production build
```

## Where to edit content (no component changes needed)

| What | File |
| --- | --- |
| Café name, address, phone, WhatsApp, hours, maps, Instagram, Facebook, logo, currency | `src/data/business.ts` |
| Every product (name, description, image, price, veg mark, featured) | `src/data/products.ts` |
| Categories (grid + menu filters) | `src/data/categories.ts` |
| Special offers | `src/data/offers.ts` |
| Gallery photos | `src/data/gallery.ts` |
| All image sources | `src/data/images.ts` |

* **Prices** are `null` by default and show “Ask at counter”. Set a number (e.g. `price: 149`) to display it.
* **Contact buttons** (Get Directions, Call Now, WhatsApp Us, Follow on Instagram, Order Now) appear automatically once the matching detail is filled in `business.ts`. Nothing is invented.
* **Order Now** goes to WhatsApp if configured, else a phone call, else the menu.
* **Offers**: the list is empty, so a “coming soon” placeholder shows. Add real offers to replace it.

## Replacing the photos

The site currently uses temporary Unsplash photos. To use Softy Crunch's own photography:

1. Copy the photo into `public/images/` (e.g. `public/images/choco-shake.jpg`).
2. In `src/data/images.ts`, change the matching `src` to `'/images/choco-shake.jpg'`.

Tip: export photos as WebP/JPG around 1600px wide for good quality and fast loading.

## Logo

Set `logoUrl: '/images/logo.svg'` in `business.ts` (file in `public/images/`). Until then a typographic logo is used.

## Instagram

Add `instagramUrl` and `instagramHandle` in `business.ts` to show “Follow on Instagram” buttons and the handle in the gallery. A live Instagram feed needs an Instagram API token or a feed widget service; the gallery is ready to be swapped for that later.

## Structure

```
src/
  components/        Navbar, Hero, ScrollFoodShowcase (pinned GSAP scenes), FoodCategories,
                     SignatureProducts, DigitalMenu, About, Offers, Gallery (+ lightbox),
                     CafeExperience, Contact, Footer, ui/ (shared pieces)
  data/              products, categories, business, offers, gallery, images
  hooks/             useGSAPAnimations.ts (GSAP setup, reveals, reduced-motion)
  styles/globals.css design tokens (colours, fonts) + global styles
```

Animations respect the visitor's “reduce motion” setting: the pinned scroll story becomes calm static panels.
