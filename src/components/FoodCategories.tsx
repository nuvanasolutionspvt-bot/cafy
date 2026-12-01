import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Img } from './ui/Img';
import { SectionHeading } from './ui/SectionHeading';
import { categories, type CategoryId } from '../data/categories';
import { gsap, useGsap, useSectionReveal } from '../hooks/useGSAPAnimations';

/** Bento layout spans (desktop) + mobile spans, in the same order as categories.ts */
const LAYOUT: Record<CategoryId, { cls: string; tilt: number }> = {
  'thick-shakes': { cls: 'col-span-2 row-span-2 md:col-span-2 lg:col-span-5 lg:row-span-3', tilt: -1.2 },
  pizza: { cls: 'lg:col-span-4 lg:row-span-2', tilt: 1.4 },
  coffee: { cls: 'lg:col-span-3 lg:row-span-2', tilt: -1.6 },
  sandwiches: { cls: 'col-span-2 md:col-span-1 lg:col-span-7 lg:row-span-2', tilt: 0.8 },
  burgers: { cls: 'lg:col-span-5 lg:row-span-2', tilt: -0.8 },
  snacks: { cls: 'lg:col-span-3 lg:row-span-2', tilt: 1.6 },
  desserts: { cls: 'col-span-2 md:col-span-1 lg:col-span-4 lg:row-span-2', tilt: -1.2 },
  beverages: { cls: 'col-span-2 lg:col-span-5 lg:row-span-1', tilt: 1 },
};

export function FoodCategories({ onSelect }: { onSelect: (id: CategoryId) => void }) {
  const root = useRef<HTMLElement>(null);
  useSectionReveal(root);

  useGsap(root, () => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-cat]').forEach((el, i) => {
        gsap.from(el, {
          y: 90,
          rotate: Number(el.dataset.tilt) * 3,
          autoAlpha: 0,
          duration: 1.1,
          delay: (i % 3) * 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        });
      });
    });
    return () => mm.revert();
  });

  return (
    <section id="categories" ref={root} aria-labelledby="categories-title" className="grain relative bg-cream py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 flex flex-col gap-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="categories-title"
            eyebrow="Our categories"
            title={
              <>
                Explore your <span className="font-serif font-semibold normal-case italic text-orange">cravings</span>
              </>
            }
          />
          <p data-reveal className="max-w-sm text-lg leading-relaxed text-coffee lg:pb-4">
            Whatever your mood, there's something delicious waiting for you.
          </p>
        </div>

        <ul className="grid auto-rows-[180px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[220px] md:gap-4 lg:auto-rows-[190px] lg:grid-cols-12 lg:gap-5">
          {categories.map((c, i) => (
            <li key={c.id} data-cat data-tilt={LAYOUT[c.id].tilt} className={LAYOUT[c.id].cls}>
              <button
                type="button"
                onClick={() => onSelect(c.id)}
                aria-label={`Explore ${c.title} on the menu`}
                className="group relative block h-full w-full overflow-hidden rounded-[1.75rem] bg-coffee text-left text-cream"
              >
                <Img
                  image={c.image}
                  width={900}
                  sizes="(min-width:1024px) 40vw, 50vw"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-110 group-hover:rotate-[1.5deg]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-choco/90 via-choco/25 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                <span className="absolute top-4 left-4 font-sans text-xs font-bold tracking-[0.25em] text-cream/80 md:top-5 md:left-6">
                  0{i + 1}
                </span>
                <span className="absolute top-4 right-4 grid h-10 w-10 scale-75 place-items-center rounded-full bg-orange text-choco opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:rotate-45 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 md:top-5 md:right-5">
                  <ArrowUpRight size={18} />
                </span>
                <span className="absolute inset-x-4 bottom-4 md:inset-x-6 md:bottom-6">
                  <span className="display block text-[clamp(1.6rem,3.2vw,3.2rem)]">{c.title}</span>
                  <span className="mt-2 block max-h-0 overflow-hidden text-sm text-beige opacity-0 transition-all duration-500 group-hover:max-h-16 group-hover:opacity-100 max-lg:max-h-16 max-lg:opacity-100 max-sm:hidden">
                    {c.description}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-orange uppercase">
                    Explore <span className="h-px w-6 bg-orange transition-all duration-500 group-hover:w-12" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
