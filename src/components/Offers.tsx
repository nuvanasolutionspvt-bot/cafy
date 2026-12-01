import { useRef } from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { Img } from './ui/Img';
import { Button } from './ui/Button';
import { Sparkle } from './ui/Ingredients';
import { InstagramIcon } from './ui/SocialIcons';
import { offers, offerPlaceholderImages } from '../data/offers';
import { links } from '../data/business';
import { gsap, useGsap, useSectionReveal } from '../hooks/useGSAPAnimations';

const MARQUEE = ['Thick shakes', 'Cheesy pizza', 'Cold coffee', 'Grilled sandwiches', 'Crispy fries', 'Sweet desserts'];

export function Offers() {
  const root = useRef<HTMLElement>(null);
  useSectionReveal(root);

  useGsap(root, () => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-fan]', {
        rotate: 0,
        x: 0,
        y: 60,
        autoAlpha: 0,
        stagger: 0.12,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '[data-fan-wrap]', start: 'top 80%', once: true },
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={root} id="offers" aria-labelledby="offers-title" className="relative overflow-hidden bg-orange text-choco">
      {/* animated typography band */}
      <div className="border-y border-choco/15 bg-choco py-5 text-cream" aria-hidden>
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="display flex items-center gap-10 text-3xl md:text-5xl">
              {i % 2 ? <span className="font-serif font-semibold normal-case italic text-orange">{m}</span> : m}
              <Sparkle size={22} className="text-orange" />
            </span>
          ))}
        </div>
      </div>

      <div className="grain">
        <div className="container-x grid items-center gap-14 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p data-reveal className="eyebrow mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-choco" aria-hidden />
              Special offers
            </p>
            <h2 id="offers-title" data-reveal className="display text-[clamp(3rem,8vw,7.5rem)]">
              A little something <span className="font-serif font-semibold normal-case italic text-cream">extra.</span>
            </h2>
            <p data-reveal className="mt-6 max-w-md font-serif text-2xl italic">
              Good food makes every moment better.
            </p>

            {offers.length === 0 && (
              <div data-reveal className="mt-10 max-w-md rounded-[1.75rem] bg-cream/90 p-7 shadow-[0_30px_60px_-30px_rgba(43,23,18,0.5)]">
                <p className="eyebrow text-coffee">Coming soon</p>
                <p className="mt-3 font-serif text-2xl font-semibold">Fresh offers are on their way.</p>
                <p className="mt-2 text-coffee">
                  {links.instagram
                    ? 'Follow us on Instagram to be the first to hear about new treats and offers.'
                    : 'Ask our team in the café about anything new on the menu.'}
                </p>
                <div className="mt-6">
                  {links.instagram ? (
                    <Button href={links.instagram} external variant="dark" icon={<InstagramIcon size={16} />}>
                      Follow on Instagram
                    </Button>
                  ) : (
                    <Button href="#menu" variant="dark" icon={<ArrowRight size={16} />}>
                      Explore the menu
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>

          {offers.length === 0 ? (
            <div data-fan-wrap className="relative mx-auto h-[420px] w-full max-w-[520px] md:h-[520px] lg:col-span-6" aria-hidden>
              {offerPlaceholderImages.map((img, i) => {
                const pos = [
                  'left-[2%] top-[12%] -rotate-[10deg]',
                  'left-1/2 top-0 -translate-x-1/2 rotate-[2deg] z-10',
                  'right-[2%] top-[16%] rotate-[12deg]',
                ][i];
                return (
                  <div
                    key={img.src}
                    data-fan
                    className={`arch absolute h-[78%] w-[44%] overflow-hidden border-[7px] border-cream shadow-2xl ${pos}`}
                  >
                    <Img image={img} width={600} sizes="(min-width:1024px) 22vw, 45vw" className="h-full w-full object-cover" />
                  </div>
                );
              })}
              <div className="absolute bottom-0 left-1/2 z-20 grid h-32 w-32 -translate-x-1/2 rotate-[-8deg] place-items-center rounded-full bg-choco text-center text-cream md:h-40 md:w-40">
                <span className="display text-2xl leading-none md:text-3xl">
                  Stay
                  <br />
                  <span className="font-serif text-xl normal-case italic text-orange md:text-2xl">tuned</span>
                </span>
              </div>
            </div>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
              {offers.map((o) => (
                <li key={o.id} data-reveal className="group overflow-hidden rounded-[1.75rem] bg-cream shadow-xl">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Img image={o.image} width={700} sizes="(min-width:640px) 30vw, 90vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    {o.badge && (
                      <span className="absolute top-4 left-4 rounded-full bg-orange px-3 py-1 text-xs font-bold tracking-[0.18em] uppercase">{o.badge}</span>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-2xl font-semibold">{o.title}</h3>
                    <p className="mt-2 text-coffee">{o.description}</p>
                    {o.validUntil && (
                      <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-coffee">
                        <CalendarDays size={16} aria-hidden /> Valid until {o.validUntil}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
