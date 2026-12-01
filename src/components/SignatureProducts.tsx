import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Img } from './ui/Img';
import { VegMark } from './ui/VegMark';
import { SectionHeading } from './ui/SectionHeading';
import { featuredProducts } from '../data/products';
import { getCategory } from '../data/categories';
import { formatPrice } from '../data/business';
import { useSectionReveal } from '../hooks/useGSAPAnimations';

export function SignatureProducts() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useSectionReveal(root);

  const current = featuredProducts[active];

  return (
    <section ref={root} id="favourites" aria-labelledby="fav-title" className="grain relative overflow-x-clip bg-choco py-24 text-cream md:py-32">
      <div className="container-x">
        <div className="mb-14 flex flex-col gap-6 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="fav-title"
            tone="light"
            eyebrow="Signature products"
            title={
              <>
                The crowd <span className="font-serif font-semibold normal-case italic text-orange">favourites</span>
              </>
            }
          />
          <p data-reveal className="max-w-xs font-serif text-xl text-beige/80 italic lg:pb-4">
            The flavours everyone keeps coming back for.
          </p>
        </div>

        {/* ---------- Desktop: sticky image + editorial list ---------- */}
        <div className="hidden gap-16 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div data-reveal-mask className="arch relative aspect-[4/5] overflow-hidden bg-coffee">
                {featuredProducts.map((p, i) => (
                  <Img
                    key={p.id}
                    image={p.image}
                    width={900}
                    sizes="40vw"
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[var(--ease-premium)] ${
                      i === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
                    }`}
                  />
                ))}
                <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-choco/80 to-transparent" />
                <p className="absolute right-8 bottom-7 left-8 flex items-center justify-between gap-4">
                  <span className="font-serif text-2xl italic">{current.name}</span>
                  <span className="rounded-full bg-orange px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-choco uppercase">
                    {getCategory(current.category).filterLabel}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {featuredProducts.map((p, i) => (
              <li key={p.id} data-reveal>
                <a
                  href="#menu"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group grid grid-cols-[3.5rem_1fr_auto] items-center gap-6 border-b border-cream/12 py-7 transition-colors duration-500 ${
                    i === active ? 'text-cream' : 'text-cream/45 hover:text-cream'
                  }`}
                >
                  <span className="font-sans text-sm font-bold tracking-[0.2em] text-orange">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="flex items-center gap-3">
                      <span className="font-serif text-[clamp(1.8rem,2.8vw,2.8rem)] leading-tight font-semibold">{p.name}</span>
                      <VegMark vegetarian={p.vegetarian} />
                    </span>
                    <span
                      className={`grid transition-all duration-500 ${i === active ? 'mt-2 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                    >
                      <span className="overflow-hidden text-base text-beige/80">{p.description}</span>
                    </span>
                  </span>
                  <span className="flex items-center gap-4">
                    <span className="text-sm font-semibold tracking-wide text-beige/70">{formatPrice(p.price)}</span>
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-full border transition-all duration-500 ${
                        i === active ? 'rotate-45 border-orange bg-orange text-choco' : 'border-cream/25'
                      }`}
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>

        {/* ---------- Mobile / tablet: swipeable cards ---------- */}
        <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:hidden" aria-label="Crowd favourites">
          {featuredProducts.map((p, i) => (
            <li key={p.id} className="w-[78%] shrink-0 snap-start sm:w-[46%]">
              <article className="overflow-hidden rounded-[1.75rem] bg-coffee/40">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Img image={p.image} width={700} sizes="(min-width:640px) 46vw, 78vw" className="h-full w-full object-cover" />
                  <span className="absolute top-4 left-4 rounded-full bg-cream px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-choco uppercase">
                    {String(i + 1).padStart(2, '0')} · {getCategory(p.category).filterLabel}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold">
                    {p.name} <VegMark vegetarian={p.vegetarian} />
                  </h3>
                  <p className="mt-2 text-sm text-beige/80">{p.description}</p>
                  <p className="mt-4 text-sm font-semibold text-orange">{formatPrice(p.price)}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-xs tracking-[0.25em] text-beige/50 uppercase lg:hidden" aria-hidden>
          Swipe to see more →
        </p>
      </div>
    </section>
  );
}
