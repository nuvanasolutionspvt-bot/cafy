import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { Img } from './ui/Img';
import { Button } from './ui/Button';
import { SectionHeading } from './ui/SectionHeading';
import { InstagramIcon } from './ui/SocialIcons';
import { gallery } from '../data/gallery';
import { business, links } from '../data/business';
import { imgUrl } from '../data/images';
import { useSectionReveal } from '../hooks/useGSAPAnimations';

export function Gallery() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  useSectionReveal(root);

  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)),
    [],
  );

  return (
    <section ref={root} id="gallery" aria-labelledby="gallery-title" className="grain relative bg-cream py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="gallery-title"
            eyebrow={business.instagramHandle ? `@${business.instagramHandle.replace(/^@/, '')}` : 'Gallery'}
            title={
              <>
                Feast your <span className="font-serif font-semibold normal-case italic text-orange">eyes.</span>
              </>
            }
            description="A little taste of what makes Softy Crunch special."
          />
          {links.instagram && (
            <div data-reveal className="lg:pb-4">
              <Button href={links.instagram} external variant="dark" icon={<InstagramIcon size={16} />}>
                Follow on Instagram
              </Button>
            </div>
          )}
        </div>

        <ul className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4 lg:gap-5">
          {gallery.map((g, i) => (
            <li key={`${g.image.src}-${i}`} data-reveal data-reveal-delay={(i % 4) * 0.06} className="mb-3 break-inside-avoid md:mb-4 lg:mb-5">
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setIndex(i);
                }}
                aria-label={`Open image: ${g.caption}`}
                className={`group relative block w-full overflow-hidden rounded-[1.5rem] bg-beige ${g.tall ? 'aspect-[3/4]' : 'aspect-square'}`}
              >
                <Img
                  image={g.image}
                  width={700}
                  sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.1s] ease-[var(--ease-premium)] group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-choco/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="font-serif text-lg text-cream italic">{g.caption}</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-orange text-choco">
                    <Expand size={16} />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox index={index} onClose={close} onStep={step} />
    </section>
  );
}

function Lightbox({ index, onClose, onStep }: { index: number | null; onClose: () => void; onStep: (d: number) => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    if (index === null) return;
    closeBtn.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setDir(1);
        onStep(1);
      }
      if (e.key === 'ArrowLeft') {
        setDir(-1);
        onStep(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index === null, onClose, onStep]); // eslint-disable-line react-hooks/exhaustive-deps

  const item = index !== null ? gallery[index] : null;

  return (
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery image ${index + 1} of ${gallery.length}: ${item.caption}`}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-choco/95 p-4 backdrop-blur-sm md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: dir * -60, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex max-h-full flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={imgUrl(item.image.src, 1600, 82)}
                alt={item.image.alt}
                className="max-h-[78vh] w-auto max-w-full rounded-[1.25rem] object-contain shadow-2xl"
              />
              <figcaption className="mt-4 flex items-center gap-4 text-cream">
                <span className="font-serif text-xl italic">{item.caption}</span>
                <span className="text-xs font-bold tracking-[0.25em] text-beige/60">
                  {index + 1} / {gallery.length}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="absolute top-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-cream text-choco transition-colors hover:bg-orange md:top-6 md:right-6"
          >
            <X size={22} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDir(-1);
              onStep(-1);
            }}
            aria-label="Previous image"
            className="absolute bottom-6 left-6 grid h-12 w-12 place-items-center rounded-full border border-cream/30 text-cream transition-colors hover:bg-cream hover:text-choco md:top-1/2 md:bottom-auto md:-translate-y-1/2"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDir(1);
              onStep(1);
            }}
            aria-label="Next image"
            className="absolute right-6 bottom-6 grid h-12 w-12 place-items-center rounded-full border border-cream/30 text-cream transition-colors hover:bg-cream hover:text-choco md:top-1/2 md:bottom-auto md:-translate-y-1/2"
          >
            <ChevronRight size={22} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
