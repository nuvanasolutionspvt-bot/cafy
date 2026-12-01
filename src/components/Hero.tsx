import { useRef } from 'react';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { Img } from './ui/Img';
import { Button } from './ui/Button';
import { ChocoChunk, CoffeeBean, Sparkle, Basil } from './ui/Ingredients';
import { images } from '../data/images';
import { gsap, useGsap, useReducedMotion } from '../hooks/useGSAPAnimations';

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGsap(
    root,
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

        tl.to('[data-hero-curtain]', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' })
          .from('[data-hero-bg]', { scale: 1.15, duration: 1.6 }, '<0.2')
          .from('[data-hero-line]', { yPercent: 115, rotate: 3, duration: 1.2, stagger: 0.12 }, '<0.15')
          .from(
            '[data-hero-shake]',
            { scale: 0.55, rotate: -14, yPercent: 30, autoAlpha: 0, duration: 1.5, ease: 'back.out(1.3)' },
            '<0.1',
          )
          .from('[data-hero-support]', { scale: 0, rotate: -40, autoAlpha: 0, duration: 1.1, stagger: 0.12, ease: 'back.out(1.6)' }, '<0.45')
          .from('[data-hero-float]', { scale: 0, autoAlpha: 0, duration: 0.8, stagger: 0.06, ease: 'back.out(2)' }, '<0.2')
          .from('[data-hero-fade]', { y: 26, autoAlpha: 0, duration: 1, stagger: 0.1 }, '<0.1')
          .from('[data-hero-scroll]', { autoAlpha: 0, y: -10, duration: 0.8 }, '<0.3');

        // gentle continuous floating of ingredients
        gsap.utils.toArray<HTMLElement>('[data-hero-float]').forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 ? 18 : -18,
            rotate: i % 2 ? 14 : -12,
            duration: 2.6 + (i % 3) * 0.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 1.8,
          });
        });

        // scroll-away parallax
        const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('[data-hero-shake-wrap]', { yPercent: -12, rotate: 4, ease: 'none', scrollTrigger: st });
        gsap.to('[data-hero-copy]', { yPercent: 18, autoAlpha: 0.2, ease: 'none', scrollTrigger: st });
        gsap.to('[data-hero-word]', { xPercent: -10, ease: 'none', scrollTrigger: st });
      });
      return () => mm.revert();
    },
    [],
  );

  return (
    <section
      id="home"
      ref={root}
      aria-labelledby="hero-title"
      className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-cream pt-[72px]"
    >
      {/* curtain for the opening reveal */}
      {!reduced && (
        <div
          data-hero-curtain
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[60] grid place-items-center bg-choco"
          style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        >
          <span className="display text-[clamp(3rem,10vw,8rem)] text-cream">
            Softy <span className="font-serif font-bold normal-case italic text-orange">Crunch</span>
          </span>
        </div>
      )}

      {/* backdrop: warm blob + giant outlined word */}
      <div data-hero-bg aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[8%] right-[-12%] h-[70vmax] w-[70vmax] rounded-full bg-beige/70 lg:right-[-6%] lg:h-[62vmax] lg:w-[62vmax]" />
        <div className="absolute top-[30%] right-[8%] h-[34vmax] w-[34vmax] rounded-full bg-orange/25 blur-3xl" />
        <p
          data-hero-word
          className="display text-outline absolute bottom-[-0.12em] left-0 text-[30vw] whitespace-nowrap text-coffee/15 lg:text-[22vw]"
        >
          Crunch Crunch
        </p>
      </div>

      <div className="container-x relative grid flex-1 grid-cols-1 items-center gap-6 pt-6 pb-24 lg:grid-cols-12 lg:gap-8 lg:pt-0">
        {/* Copy */}
        <div data-hero-copy className="relative z-10 lg:col-span-7">
          <p data-hero-fade className="eyebrow mb-6 flex items-center gap-3 text-coffee">
            <span className="h-px w-10 bg-orange" aria-hidden />
            Shakes · Pizza · Coffee · Bites
          </p>

          <h1 id="hero-title" className="display text-[clamp(3.4rem,10.5vw,9.2rem)] text-choco">
            <span className="block overflow-hidden pb-[0.04em]">
              <span data-hero-line className="block">
                Good food.
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <span data-hero-line className="block text-coffee">
                Great mood.
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block text-[0.62em] leading-[1] text-orange">
                Unforgettable{' '}
                <span className="font-serif font-semibold tracking-tight normal-case italic text-choco">cravings.</span>
              </span>
            </span>
          </h1>

          <p data-hero-fade className="mt-7 max-w-lg text-lg leading-relaxed text-coffee sm:text-xl">
            From creamy thick shakes to cheesy pizzas and irresistible bites, discover your next favourite craving at
            Softy Crunch.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <span data-hero-fade>
              <Button href="#menu" variant="dark" icon={<ArrowRight size={16} />} className="w-full sm:w-auto">
                Explore our menu
              </Button>
            </span>
            <span data-hero-fade>
              <Button href="#contact" variant="outline-dark" icon={<MapPin size={16} />} className="w-full sm:w-auto">
                Visit our café
              </Button>
            </span>
          </div>
        </div>

        {/* Visual composition */}
        <div className="relative mx-auto h-[min(64vh,560px)] w-full max-w-[460px] lg:col-span-5 lg:h-[min(80vh,720px)] lg:max-w-none">
          <div data-hero-shake-wrap className="absolute inset-0">
            <div data-hero-shake className="absolute top-0 left-1/2 h-full w-[68%] -translate-x-1/2 lg:w-[72%]">
              <div className="arch absolute inset-0 overflow-hidden bg-coffee shadow-[0_40px_80px_-30px_rgba(43,23,18,0.6)]">
                <Img
                  image={images.chocolateShake}
                  priority
                  width={900}
                  sizes="(min-width:1024px) 30vw, 70vw"
                  className="h-full w-full scale-105 object-cover"
                />
              </div>
              <span className="absolute -left-6 top-[34%] -rotate-6 rounded-full bg-orange px-4 py-2 text-xs font-bold tracking-[0.2em] text-choco uppercase shadow-lg">
                Thick & creamy
              </span>
            </div>
          </div>

          {/* supporting foods */}
          <div data-hero-support className="absolute bottom-[4%] left-[-2%] aspect-square w-[34%] overflow-hidden rounded-full border-[6px] border-cream shadow-xl">
            <Img image={images.pizzaTop} width={400} sizes="200px" priority className="h-full w-full object-cover" />
          </div>
          <div data-hero-support className="arch absolute top-[10%] right-[-2%] h-[28%] w-[20%] overflow-hidden border-[5px] border-cream shadow-xl">
            <Img image={images.coldCoffee} width={300} sizes="160px" priority className="h-full w-full object-cover" />
          </div>
          <div data-hero-support className="absolute right-[0%] bottom-[22%] aspect-square w-[26%] overflow-hidden rounded-full border-[5px] border-cream shadow-xl">
            <Img image={images.grilledSandwich} width={300} sizes="180px" priority className="h-full w-full object-cover" />
          </div>

          {/* floating ingredients */}
          <span data-hero-float className="absolute top-[4%] left-[4%]">
            <ChocoChunk size={54} />
          </span>
          <span data-hero-float className="absolute top-[44%] left-[-4%]">
            <ChocoChunk size={38} />
          </span>
          <span data-hero-float className="absolute top-[2%] right-[22%]">
            <CoffeeBean size={26} />
          </span>
          <span data-hero-float className="absolute right-[26%] bottom-[2%]">
            <ChocoChunk size={44} />
          </span>
          <span data-hero-float className="absolute top-[50%] right-[-3%]">
            <Basil size={40} />
          </span>
          <span data-hero-float className="absolute top-[30%] left-[10%] text-orange">
            <Sparkle size={22} />
          </span>
        </div>
      </div>

      {/* scroll indicator */}
      <a
        href="#cravings"
        data-hero-scroll
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-bold tracking-[0.3em] text-coffee uppercase"
        aria-label="Scroll to explore"
      >
        <span className="relative flex h-11 w-7 justify-center rounded-full border-2 border-coffee/50 pt-2">
          <span className="scroll-dot h-2 w-1.5 rounded-full bg-orange" />
        </span>
        <span className="hidden sm:inline">Scroll</span>
        <ArrowDown size={14} className="sm:hidden" />
      </a>
    </section>
  );
}
