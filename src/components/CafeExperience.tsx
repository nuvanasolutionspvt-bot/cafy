import { useRef } from 'react';
import { Img } from './ui/Img';
import { images, type ImageAsset } from '../data/images';
import { gsap, useGsap, useSectionReveal } from '../hooks/useGSAPAnimations';

interface Tile {
  image: ImageAsset;
  label: string;
  cls: string;
  parallax: number;
}

const TILES: Tile[] = [
  { image: images.friendsTable, label: 'Friends & food', cls: 'md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto', parallax: 8 },
  { image: images.cafeSeating, label: 'Comfortable seating', cls: 'md:col-span-5 aspect-[4/3] md:aspect-auto', parallax: 12 },
  { image: images.cafeInterior2, label: 'Café atmosphere', cls: 'md:col-span-5 aspect-[4/3] md:aspect-auto', parallax: 10 },
  { image: images.cheesePizza, label: 'Food presentation', cls: 'md:col-span-4 aspect-square md:aspect-auto', parallax: 14 },
  { image: images.dessert, label: 'Delicious moments', cls: 'md:col-span-8 aspect-[16/10] md:aspect-auto', parallax: 9 },
];

export function CafeExperience() {
  const root = useRef<HTMLElement>(null);
  useSectionReveal(root);

  useGsap(root, () => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-exp-word]', {
        yPercent: 110,
        rotate: 4,
        stagger: 0.07,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '[data-exp-title]', start: 'top 85%', once: true },
      });
      gsap.to('[data-exp-marquee]', {
        xPercent: -25,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={root} id="experience" aria-labelledby="exp-title" className="grain relative overflow-hidden bg-choco py-24 text-cream md:py-32">
      <p
        data-exp-marquee
        aria-hidden
        className="display text-outline pointer-events-none absolute top-10 left-0 text-[18vw] whitespace-nowrap text-cream/10"
      >
        Better company · Better company
      </p>

      <div className="container-x relative">
        <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-12 lg:items-end">
          <h2 id="exp-title" data-exp-title className="display text-[clamp(3rem,8.5vw,8rem)] lg:col-span-8">
            {['Good', 'food.'].map((w) => (
              <span key={w} className="mr-[0.22em] inline-block overflow-hidden pb-[0.05em] align-bottom">
                <span data-exp-word className="inline-block">
                  {w}
                </span>
              </span>
            ))}
            <br />
            {['Better', 'company.'].map((w) => (
              <span key={w} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span data-exp-word className={`inline-block ${w === 'company.' ? 'font-serif font-semibold normal-case italic text-orange' : ''}`}>
                  {w}
                </span>
              </span>
            ))}
          </h2>
          <p data-reveal className="max-w-md text-lg leading-relaxed text-beige/80 lg:col-span-4 lg:pb-3">
            The best cravings are the shared ones. Gather your people, find a cosy corner and let the plates — and the
            conversation — keep coming.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 md:auto-rows-[240px] md:grid-cols-12 md:gap-5 lg:auto-rows-[280px]">
          {TILES.map((t) => (
            <li key={t.label} className={`group relative overflow-hidden rounded-[1.75rem] bg-coffee ${t.cls}`}>
              <div data-reveal-mask className="absolute inset-0 overflow-hidden">
                <div data-parallax={t.parallax} className="absolute -inset-y-[14%] inset-x-0">
                  <Img
                    image={t.image}
                    width={1100}
                    sizes="(min-width:768px) 55vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-105"
                  />
                </div>
              </div>
              <span className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-choco uppercase backdrop-blur">
                {t.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
