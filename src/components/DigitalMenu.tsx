import { useMemo, useRef } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Img } from './ui/Img';
import { VegMark } from './ui/VegMark';
import { SectionHeading } from './ui/SectionHeading';
import { products } from '../data/products';
import { categories, getCategory, type CategoryId } from '../data/categories';
import { formatPrice, orderLink } from '../data/business';
import { useSectionReveal, useReducedMotion } from '../hooks/useGSAPAnimations';

export type MenuFilter = 'all' | CategoryId;

interface Props {
  filter: MenuFilter;
  onFilterChange: (f: MenuFilter) => void;
}

export function DigitalMenu({ filter, onFilterChange }: Props) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useSectionReveal(root);

  const filters = useMemo(
    () => [
      { id: 'all' as MenuFilter, label: 'All Items', count: products.length },
      ...categories.map((c) => ({
        id: c.id as MenuFilter,
        label: c.filterLabel,
        count: products.filter((p) => p.category === c.id).length,
      })),
    ],
    [],
  );

  const visible = filter === 'all' ? products : products.filter((p) => p.category === filter);
  const activeLabel = filters.find((f) => f.id === filter)?.label ?? 'All Items';

  return (
    <section ref={root} id="menu" aria-labelledby="menu-title" className="grain relative bg-beige/60 py-24 md:py-32">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="menu-title"
            eyebrow="The digital menu"
            title={
              <>
                Find your <span className="font-serif font-semibold normal-case italic text-orange">favourite</span>
              </>
            }
          />
          <p data-reveal className="max-w-sm text-coffee lg:pb-4">
            Tap a category to filter. Prices are shown once updated by the café — ask at the counter for today's prices.
          </p>
        </div>

        {/* Filters */}
        <LayoutGroup id="menu-filters">
          <div
            role="toolbar"
            aria-label="Filter menu by category"
            className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:px-0"
          >
            {filters.map((f) => {
              const isActive = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onFilterChange(f.id)}
                  className={`relative min-h-11 shrink-0 rounded-full px-5 py-2.5 text-sm font-bold tracking-[0.08em] uppercase transition-colors duration-300 ${
                    isActive ? 'text-cream' : 'bg-cream/70 text-coffee hover:bg-cream hover:text-choco'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-pill"
                      className="absolute inset-0 rounded-full bg-choco"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    {f.label}
                    <span className={`text-[11px] ${isActive ? 'text-orange' : 'text-coffee/60'}`}>{f.count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} items in {activeLabel}
        </p>

        {/* Grid */}
        <motion.ul layout={!reduced} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p) => (
              <motion.li
                key={p.id}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <article className="group flex h-full flex-row overflow-hidden rounded-[1.5rem] bg-cream shadow-[0_20px_50px_-30px_rgba(43,23,18,0.45)] sm:flex-col">
                  <div className="relative w-32 shrink-0 overflow-hidden sm:aspect-[4/3] sm:w-full">
                    <Img
                      image={p.image}
                      width={600}
                      sizes="(min-width:1280px) 24vw, (min-width:640px) 45vw, 128px"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-110"
                    />
                    <span className="absolute top-3 left-3 hidden rounded-full bg-cream/90 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-coffee uppercase backdrop-blur sm:inline-block">
                      {getCategory(p.category).filterLabel}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="flex items-start justify-between gap-3 font-serif text-xl leading-tight font-semibold text-choco sm:text-[1.4rem]">
                      {p.name}
                      <VegMark vegetarian={p.vegetarian} className="mt-1.5" />
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-coffee">{p.description}</p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                      <span className="text-sm font-bold text-choco">{formatPrice(p.price)}</span>
                      {orderLink.external && (
                      <a
                        href={orderLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-choco/5 px-3 py-1.5 text-[11px] font-bold tracking-[0.18em] text-coffee uppercase transition-colors hover:bg-orange hover:text-choco"
                        aria-label={`Order ${p.name}`}
                      >
                        Order
                      </a>
                      )}
                    </div>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-coffee">
          <span className="inline-flex items-center gap-2">
            <VegMark vegetarian /> Vegetarian
          </span>
          <span className="inline-flex items-center gap-2">
            <VegMark vegetarian={false} /> Non-vegetarian
          </span>
          <span className="text-coffee/70">Items without a mark: please ask our team.</span>
        </p>
      </div>
    </section>
  );
}
