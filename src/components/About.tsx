import { useRef } from 'react';
import { CupSoda, Pizza, Smile } from 'lucide-react';
import { Img } from './ui/Img';
import { images } from '../data/images';
import { gsap, useGsap, useSectionReveal } from '../hooks/useGSAPAnimations';

const PILLARS = [
  { icon: CupSoda, title: 'Made to crave', text: 'Shakes, coffee and coolers blended to be savoured.' },
  { icon: Pizza, title: 'Big on flavour', text: 'Pizzas, sandwiches and bites for every kind of hunger.' },
  { icon: Smile, title: 'Happy vibes', text: 'A relaxed spot for friends, family and catch-ups.' },
];

export function About() {
  const root = useRef<HTMLElement>(null);
  useSectionReveal(root);

  // staggered word reveal for the statement
  useGsap(root, () => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-about-word]', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '[data-about-statement]', start: 'top 85%', once: true },
      });
    });
    return () => mm.revert();
  });

  const statement = ['Good food.', 'Great vibes.', 'Happy moments.'];

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="grain relative overflow-x-clip bg-cream py-24 md:py-36">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Text */}
        <div className="lg:col-span-6 lg:pr-10">
          <p data-reveal className="eyebrow mb-5 flex items-center gap-3 text-orange">
            <span className="h-px w-8 bg-orange" aria-hidden />
            About Softy Crunch
          </p>
          <h2 id="about-title" data-reveal className="display text-[clamp(3rem,7.5vw,7rem)] text-choco">
            More than just a <span className="font-serif font-semibold normal-case italic text-orange">café.</span>
          </h2>

          <p data-about-statement className="display mt-8 text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.1] text-coffee">
            {statement.map((w) => (
              <span key={w} className="mr-3 inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span data-about-word className="inline-block">
                  {w}
                </span>
              </span>
            ))}
          </p>

          <div className="mt-10 space-y-5 text-lg leading-relaxed text-coffee">
            <p data-reveal>
              Softy Crunch is a place built around cravings — the thick, creamy shake you think about all week, the
              cheesy slice you can't stop at one of, the coffee that turns a busy day around.
            </p>
            <p data-reveal>
              Pull up a chair with friends, grab a quick bite between plans, or settle in with something sweet. Whatever
              brings you in, we want you to leave a little happier than you arrived.
            </p>
            <p data-reveal className="font-serif text-xl text-choco italic">
              Our philosophy is simple: good food, made to be enjoyed, in a place that feels good to be.
            </p>
          </div>

          <ul className="mt-12 grid gap-6 sm:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} data-reveal data-reveal-delay={i * 0.1} className="border-t border-choco/15 pt-5">
                <Icon className="mb-3 text-orange" size={26} strokeWidth={1.8} aria-hidden />
                <h3 className="font-serif text-lg font-semibold text-choco">{title}</h3>
                <p className="mt-1 text-sm text-coffee">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Imagery */}
        <div className="relative lg:col-span-6">
          <div data-reveal-mask className="relative ml-auto aspect-[4/5] w-[88%] overflow-hidden rounded-[2.5rem] bg-coffee">
            <div data-parallax="8" className="absolute -inset-y-[12%] inset-x-0">
              <Img image={images.cafeInterior} width={1100} sizes="(min-width:1024px) 45vw, 90vw" className="h-full w-full object-cover" />
            </div>
          </div>
          <div
            data-reveal
            className="arch absolute bottom-[-6%] left-0 aspect-[3/4] w-[42%] overflow-hidden border-[8px] border-cream shadow-2xl"
          >
            <Img image={images.oreoShake} width={600} sizes="(min-width:1024px) 20vw, 40vw" className="h-full w-full object-cover" />
          </div>
          <div
            data-reveal
            className="absolute top-[6%] -left-2 grid h-28 w-28 rotate-[-12deg] place-items-center rounded-full bg-orange text-center md:h-36 md:w-36"
            aria-hidden
          >
            <span className="display text-xl leading-none text-choco md:text-2xl">
              Good
              <br />
              <span className="font-serif text-lg normal-case italic md:text-xl">vibes</span>
              <br />
              only
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
