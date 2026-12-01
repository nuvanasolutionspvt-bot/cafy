import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Img } from './ui/Img';
import { Button } from './ui/Button';
import {
  ChocoChunk,
  CoffeeBean,
  IceCube,
  Basil,
  TomatoSlice,
  CheeseCube,
  Lettuce,
  SyrupDrips,
  CheesePull,
  Steam,
  Sparkle,
} from './ui/Ingredients';
import { images, type ImageAsset } from '../data/images';
import { gsap, useGsap, useReducedMotion } from '../hooks/useGSAPAnimations';

/* ------------------------------------------------------------------
   Scene content
   ------------------------------------------------------------------ */
interface Scene {
  key: 'shake' | 'pizza' | 'coffee' | 'sandwich';
  label: string;
  word: string;
  lines: string[];
  description: string;
  image: ImageAsset;
  bg: string;
  fg: string;
}

const SCENES: Scene[] = [
  {
    key: 'shake',
    label: 'Thick Shakes',
    word: 'Shake',
    lines: ['Thick.', 'Creamy.', 'Irresistible.'],
    description: 'Every sip is a little moment of happiness.',
    image: images.chocolateShake,
    bg: '#2B1712',
    fg: '#FFF5E8',
  },
  {
    key: 'pizza',
    label: 'Pizza',
    word: 'Pizza',
    lines: ['Cheesy', 'goodness in', 'every bite.'],
    description: 'Hot, delicious and loaded with flavour.',
    image: images.pizzaTop,
    bg: '#F28C28',
    fg: '#2B1712',
  },
  {
    key: 'coffee',
    label: 'Coffee',
    word: 'Coffee',
    lines: ['Your perfect', 'coffee', 'moment.'],
    description: 'Take a break. Sip something amazing.',
    image: images.coldCoffee,
    bg: '#70452E',
    fg: '#FFF5E8',
  },
  {
    key: 'sandwich',
    label: 'Sandwiches',
    word: 'Sandwich',
    lines: ['Fresh bites.', 'Big', 'flavour.'],
    description: 'Every layer brings something delicious.',
    image: images.grilledSandwich,
    bg: '#EAD7C0',
    fg: '#2B1712',
  },
];

const FINAL = { bg: '#FFF5E8', fg: '#2B1712' };
const SANDWICH_LAYERS = ['Toasted bread', 'Melted cheese', 'Fresh veggies', 'Golden crunch'];

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
export function ScrollFoodShowcase() {
  const reduced = useReducedMotion();
  return reduced ? <StaticShowcase /> : <PinnedShowcase />;
}

function PinnedShowcase() {
  const root = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useGsap(
    root,
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
          mobile: '(max-width: 767.98px) and (prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const { desktop } = context.conditions as { desktop: boolean; mobile: boolean };
          const q = gsap.utils.selector(root);
          const vw = (n: number) => () => (window.innerWidth * n) / 100;
          const vh = (n: number) => () => (window.innerHeight * n) / 100;

          /* ---------- initial states ---------- */
          gsap.set(q('[data-scene]'), { autoAlpha: 0 });
          gsap.set(q('[data-cheese-wrap]'), { autoAlpha: 0 });
          gsap.set(q('[data-text] [data-line]'), { yPercent: 110 });
          gsap.set(q('[data-text] [data-desc]'), { autoAlpha: 0, y: 24 });
          gsap.set(q('[data-text] [data-clip]'), { clipPath: 'inset(0% 100% 0% 0%)' });
          gsap.set(q('[data-word]'), { autoAlpha: 0, xPercent: 12 });

          gsap.set(q('[data-visual="shake"]'), { y: vh(desktop ? 75 : 60), scale: 0.32, rotate: -14 });
          gsap.set(q('[data-visual="pizza"]'), { x: vw(desktop ? 80 : 110), rotate: 200, scale: 0.55, autoAlpha: 0 });
          gsap.set(q('[data-visual="coffee"]'), { y: vh(110), rotate: 10, scale: 0.7, autoAlpha: 0 });
          gsap.set(q('[data-visual="sandwich"]'), {
            clipPath: 'inset(50% 50% 50% 50% round 2.5rem)',
            scale: 1.25,
            rotate: -10,
            autoAlpha: 0,
          });

          gsap.set(q('[data-drips]'), { scaleY: 0, transformOrigin: '50% 0%' });
          gsap.set(q('[data-float="shake"]'), { autoAlpha: 0, scale: 0.3, y: 120 });
          gsap.set(q('[data-float="pizza"]'), { autoAlpha: 0, scale: 0.2 });
          gsap.set(q('[data-float="coffee"]'), { autoAlpha: 0, scale: 0.4 });
          gsap.set(q('[data-orbit]'), { rotate: -40 });
          gsap.set(q('[data-steam-wrap]'), { autoAlpha: 0, y: 30 });
          gsap.set(q('[data-layer]'), { autoAlpha: 0, x: 60 });
          gsap.set(q('[data-final-word]'), { yPercent: 120 });
          gsap.set(q('[data-final-fade]'), { autoAlpha: 0, y: 30 });

          // cheese strands: draw via stroke-dashoffset
          const cheese = q('[data-cheese]') as unknown as SVGPathElement[];
          cheese.forEach((p) => {
            const len = p.getTotalLength();
            gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          });
          const steam = q('[data-steam]') as unknown as SVGPathElement[];
          steam.forEach((p) => {
            const len = p.getTotalLength();
            gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          });

          /* ---------- master timeline ---------- */
          const tl = gsap.timeline({
            defaults: { ease: 'power2.inOut', duration: 1 },
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * (desktop ? 6.5 : 5.2)}`,
              scrub: desktop ? 1 : 0.6,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                const idx = p < 0.04 ? 0 : p < 0.22 ? 1 : p < 0.43 ? 2 : p < 0.64 ? 3 : p < 0.85 ? 4 : 5;
                const label = idx === 0 ? 'Intro' : idx === 5 ? 'Your turn' : SCENES[idx - 1].label;
                if (counterRef.current) counterRef.current.textContent = `0${Math.min(Math.max(idx, 1), 4)}`;
                if (labelRef.current) labelRef.current.textContent = label;
              },
            },
          });

          const textIn = (key: string, at: number) => {
            tl.set(q(`[data-text="${key}"]`), { autoAlpha: 1 }, at);
            tl.to(q(`[data-text="${key}"] [data-line]`), { yPercent: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out' }, at);
            tl.to(q(`[data-text="${key}"] [data-clip]`), { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.out' }, at);
            tl.to(q(`[data-text="${key}"] [data-desc]`), { autoAlpha: 1, y: 0, duration: 0.6 }, at + 0.35);
            tl.to(q(`[data-word="${key}"]`), { autoAlpha: 1, xPercent: 0, duration: 1.2, ease: 'power2.out' }, at);
          };
          const textOut = (key: string, at: number) => {
            tl.to(q(`[data-text="${key}"] [data-line]`), { yPercent: -110, stagger: 0.06, duration: 0.6, ease: 'power2.in' }, at);
            tl.to(q(`[data-text="${key}"] [data-desc]`), { autoAlpha: 0, y: -20, duration: 0.4 }, at);
            tl.to(q(`[data-text="${key}"] [data-clip]`), { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.5, ease: 'power2.in' }, at);
            tl.to(q(`[data-word="${key}"]`), { autoAlpha: 0, xPercent: -14, duration: 0.8 }, at);
            tl.set(q(`[data-text="${key}"]`), { autoAlpha: 0 }, at + 0.9);
          };
          const colors = (bg: string, fg: string, at: number) => {
            tl.to(q('[data-bg]'), { backgroundColor: bg, duration: 1 }, at);
            tl.to(q('[data-fg]'), { color: fg, duration: 1 }, at);
          };

          /* Intro → Scene 1: Chocolate thick shake */
          tl.to(q('[data-intro]'), { yPercent: -60, autoAlpha: 0, duration: 0.8, ease: 'power2.in' }, 0.1);
          tl.to(
            q('[data-visual="shake"]'),
            { y: 0, scale: 1, rotate: 5, duration: 1.4, ease: 'power3.out' },
            0.2,
          );
          tl.to(q('[data-float="shake"]'), { autoAlpha: 1, scale: 1, y: 0, stagger: 0.06, duration: 1.1, ease: 'back.out(1.4)' }, 0.5);
          tl.to(q('[data-drips]'), { scaleY: 1, duration: 1.1, ease: 'power2.out' }, 0.7);
          textIn('shake', 0.9);
          // hold & drift
          tl.to(q('[data-visual="shake"]'), { rotate: -3, y: vh(-2), duration: 1.2, ease: 'none' }, 2.1);
          tl.to(q('[data-float="shake"]'), { y: (i: number) => (i % 2 ? -50 : 40), rotate: (i: number) => (i % 2 ? 40 : -35), duration: 1.6, ease: 'none' }, 1.8);

          /* Scene 1 → Scene 2: Pizza */
          const s2 = 3.4;
          textOut('shake', s2);
          tl.to(q('[data-visual="shake"]'), { x: vw(desktop ? -75 : -110), rotate: -28, scale: 0.7, autoAlpha: 0, duration: 1.1, ease: 'power3.in' }, s2);
          tl.to(q('[data-float="shake"]'), { autoAlpha: 0, x: vw(-40), duration: 0.9, stagger: 0.03, ease: 'power2.in' }, s2);
          tl.to(q('[data-drips]'), { scaleY: 0, duration: 0.7, ease: 'power2.in' }, s2);
          colors(SCENES[1].bg, SCENES[1].fg, s2 + 0.3);
          tl.to(q('[data-visual="pizza"]'), { x: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 1.5, ease: 'power3.out' }, s2 + 0.5);
          tl.to(q('[data-float="pizza"]'), { autoAlpha: 1, scale: 1, stagger: 0.07, duration: 1, ease: 'back.out(1.6)' }, s2 + 1);
          tl.to(q('[data-cheese-wrap]'), { autoAlpha: 1, duration: 0.2 }, s2 + 1.4);
          tl.to(q('[data-cheese]'), { strokeDashoffset: 0, duration: 1.2, stagger: 0.05, ease: 'power2.out' }, s2 + 1.4);
          textIn('pizza', s2 + 1.1);
          tl.to(q('[data-visual="pizza"]'), { rotate: 40, scale: 1.06, duration: 1.4, ease: 'none' }, s2 + 2);
          tl.to(q('[data-float="pizza"]'), { y: (i: number) => (i % 2 ? -36 : 30), rotate: (i: number) => (i % 2 ? 50 : -40), duration: 1.4, ease: 'none' }, s2 + 2);

          /* Scene 2 → Scene 3: Coffee */
          const s3 = 6.9;
          textOut('pizza', s3);
          tl.to(q('[data-cheese]'), { strokeDashoffset: (_i: number, el: SVGPathElement) => -el.getTotalLength(), duration: 0.7, ease: 'power2.in' }, s3);
          tl.to(q('[data-cheese-wrap]'), { autoAlpha: 0, duration: 0.3 }, s3 + 0.5);
          tl.to(q('[data-visual="pizza"]'), { y: vh(-110), rotate: 160, scale: 0.6, autoAlpha: 0, duration: 1.2, ease: 'power3.in' }, s3);
          tl.to(q('[data-float="pizza"]'), { autoAlpha: 0, y: vh(-60), duration: 0.9, stagger: 0.03, ease: 'power2.in' }, s3);
          colors(SCENES[2].bg, SCENES[2].fg, s3 + 0.3);
          tl.to(q('[data-visual="coffee"]'), { y: 0, rotate: -4, scale: 1, autoAlpha: 1, duration: 1.5, ease: 'power3.out' }, s3 + 0.5);
          tl.to(q('[data-float="coffee"]'), { autoAlpha: 1, scale: 1, stagger: 0.06, duration: 1, ease: 'back.out(1.5)' }, s3 + 0.9);
          tl.to(q('[data-orbit]'), { rotate: 70, duration: 3, ease: 'none' }, s3 + 0.6);
          tl.to(q('[data-steam-wrap]'), { autoAlpha: 1, y: 0, duration: 0.8 }, s3 + 1.2);
          tl.to(q('[data-steam]'), { strokeDashoffset: 0, stagger: 0.12, duration: 1.2, ease: 'none' }, s3 + 1.3);
          textIn('coffee', s3 + 1.1);
          tl.to(q('[data-visual="coffee"]'), { rotate: 3, y: vh(-2), duration: 1.4, ease: 'none' }, s3 + 2);

          /* Scene 3 → Scene 4: Sandwich */
          const s4 = 10.4;
          textOut('coffee', s4);
          tl.to(q('[data-visual="coffee"]'), { x: vw(desktop ? 70 : 110), rotate: 24, scale: 0.65, autoAlpha: 0, duration: 1.1, ease: 'power3.in' }, s4);
          tl.to(q('[data-float="coffee"]'), { autoAlpha: 0, scale: 0.3, duration: 0.8, stagger: 0.03, ease: 'power2.in' }, s4);
          tl.to(q('[data-steam-wrap]'), { autoAlpha: 0, y: -40, duration: 0.6 }, s4);
          colors(SCENES[3].bg, SCENES[3].fg, s4 + 0.3);
          tl.to(
            q('[data-visual="sandwich"]'),
            { clipPath: 'inset(0% 0% 0% 0% round 2.5rem)', scale: 1, rotate: -4, autoAlpha: 1, duration: 1.5, ease: 'power3.out' },
            s4 + 0.5,
          );
          tl.to(q('[data-layer]'), { autoAlpha: 1, x: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out' }, s4 + 1.2);
          textIn('sandwich', s4 + 1.1);
          tl.to(q('[data-visual="sandwich"]'), { rotate: 3, scale: 1.04, duration: 1.4, ease: 'none' }, s4 + 2);
          tl.to(q('[data-layer]'), { y: (i: number) => (i - 1.5) * (desktop ? 14 : 8), duration: 1.4, ease: 'none' }, s4 + 2);

          /* Scene 4 → Final */
          const s5 = 13.9;
          textOut('sandwich', s5);
          tl.to(q('[data-layer]'), { autoAlpha: 0, x: -40, stagger: 0.05, duration: 0.5, ease: 'power2.in' }, s5);
          tl.to(q('[data-visual="sandwich"]'), { scale: 0.4, y: vh(-70), rotate: -20, autoAlpha: 0, duration: 1.1, ease: 'power3.in' }, s5);
          colors(FINAL.bg, FINAL.fg, s5 + 0.3);
          tl.to(q('[data-final-word]'), { yPercent: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out' }, s5 + 0.7);
          tl.to(q('[data-final-fade]'), { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.7 }, s5 + 1.3);
          tl.to({}, { duration: 0.8 }); // breathing room before unpinning

          /* progress bar */
          tl.fromTo(q('[data-progress]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: tl.duration() }, 0);
        },
      );

      return () => mm.revert();
    },
    [],
  );

  return (
    <section
      id="cravings"
      ref={root}
      aria-labelledby="cravings-title"
      className="relative h-[100svh] w-full overflow-hidden"
    >
      <div data-bg className="grain absolute inset-0" style={{ backgroundColor: SCENES[0].bg }} />
      <div data-fg className="absolute inset-0" style={{ color: SCENES[0].fg }}>
        {/* giant background words */}
        {SCENES.map((s) => (
          <p
            key={s.key}
            data-word={s.key}
            aria-hidden
            className="display text-outline pointer-events-none absolute top-1/2 left-0 w-full -translate-y-1/2 text-center text-[26vw] whitespace-nowrap md:text-[22vw]"
          >
            <span className="opacity-20">{s.word}</span>
          </p>
        ))}

        {/* chocolate syrup drips (scene 1) */}
        <div data-drips aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[18vh]">
          <SyrupDrips color="#5A3324" className="h-full w-full" />
        </div>

        {/* Intro */}
        <div data-intro className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
          <p className="eyebrow mb-6 text-orange">Scroll to taste</p>
          <h2 id="cravings-title" className="display text-[clamp(3.2rem,11vw,10rem)]">
            Made for your
            <br />
            <span className="font-serif font-semibold normal-case italic text-orange">cravings</span>
          </h2>
          <p className="mt-6 font-serif text-xl italic opacity-80 md:text-2xl">One scroll. Endless cravings.</p>
        </div>

        {/* ---------- visuals ---------- */}
        <div className="pointer-events-none absolute inset-x-0 top-[9vh] bottom-[38vh] md:top-0 md:bottom-0 md:left-[36%]">
          {/* Shake */}
          <div className="absolute inset-0 grid place-items-center">
            <div data-visual="shake" className="relative h-[min(46vh,520px)] w-[min(32vh,360px)] md:h-[min(72vh,640px)] md:w-[min(48vh,430px)]">
              <div className="arch absolute inset-0 overflow-hidden bg-coffee shadow-[0_50px_120px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
                <Img image={SCENES[0].image} width={900} sizes="(min-width:768px) 32vw, 60vw" className="h-full w-full scale-110 object-cover" />
              </div>
              <span data-float="shake" className="absolute top-[6%] -left-[22%]"><ChocoChunk size={70} /></span>
              <span data-float="shake" className="absolute top-[40%] -right-[24%]"><ChocoChunk size={56} /></span>
              <span data-float="shake" className="absolute bottom-[8%] -left-[16%]"><ChocoChunk size={48} /></span>
              <span data-float="shake" className="absolute -top-[6%] right-[0%]"><ChocoChunk size={40} /></span>
              <span data-float="shake" className="absolute right-[-10%] bottom-[18%] text-orange"><Sparkle size={30} /></span>
              <span data-float="shake" className="absolute top-[24%] left-[-30%] text-beige"><Sparkle size={20} /></span>
            </div>
          </div>

          {/* Pizza */}
          <div className="absolute inset-0 grid place-items-center">
            <div data-visual="pizza" className="relative aspect-square w-[min(78vw,40vh)] md:w-[min(46vw,70vh)]">
              <div className="absolute inset-0 overflow-hidden rounded-full shadow-[0_50px_100px_-30px_rgba(43,23,18,0.65)] ring-[10px] ring-choco/10">
                <Img image={SCENES[1].image} width={1000} sizes="(min-width:768px) 46vw, 80vw" className="h-full w-full scale-110 object-cover" />
              </div>
            </div>
          </div>
          <div className="absolute inset-0 grid place-items-center">
            <div className="relative aspect-square w-[min(78vw,40vh)] md:w-[min(46vw,70vh)]">
              <CheesePull data-cheese-wrap className="absolute top-[78%] left-[20%] w-[60%] drop-shadow-[0_6px_8px_rgba(43,23,18,0.25)]" />
              <span data-float="pizza" className="absolute -top-[4%] left-[2%]"><TomatoSlice size={64} /></span>
              <span data-float="pizza" className="absolute top-[8%] -right-[8%]"><Basil size={58} /></span>
              <span data-float="pizza" className="absolute -bottom-[2%] -left-[8%]"><CheeseCube size={54} /></span>
              <span data-float="pizza" className="absolute top-[46%] -right-[12%]"><TomatoSlice size={44} /></span>
              <span data-float="pizza" className="absolute top-[38%] -left-[14%]"><Basil size={42} /></span>
            </div>
          </div>

          {/* Coffee */}
          <div className="absolute inset-0 grid place-items-center">
            <div data-visual="coffee" className="relative h-[min(46vh,520px)] w-[min(32vh,360px)] md:h-[min(72vh,640px)] md:w-[min(48vh,430px)]">
              <div className="arch absolute inset-0 overflow-hidden bg-choco shadow-[0_50px_120px_-30px_rgba(0,0,0,0.6)]">
                <Img image={SCENES[2].image} width={900} sizes="(min-width:768px) 32vw, 60vw" className="h-full w-full scale-110 object-cover" />
              </div>
              {/* hot coffee companion with steam */}
              <div className="absolute -bottom-[4%] -left-[34%] aspect-square w-[52%]">
                <div data-steam-wrap className="absolute bottom-[78%] left-[18%] w-[64%]">
                  <Steam className="w-full" />
                </div>
                <div data-float="coffee" className="h-full w-full overflow-hidden rounded-full border-[6px] border-cream/90 shadow-xl">
                  <Img image={images.classicCoffee} width={400} sizes="200px" className="h-full w-full object-cover" />
                </div>
              </div>
              {/* orbiting beans & ice */}
              <div data-orbit className="absolute top-1/2 left-1/2 aspect-square w-[175%] -translate-x-1/2 -translate-y-1/2">
                <span data-float="coffee" className="absolute top-0 left-1/2"><CoffeeBean size={34} /></span>
                <span data-float="coffee" className="absolute top-1/2 right-0"><IceCube size={58} /></span>
                <span data-float="coffee" className="absolute bottom-[6%] left-[64%]"><CoffeeBean size={28} /></span>
                <span data-float="coffee" className="absolute top-[20%] left-[8%]"><IceCube size={46} /></span>
                <span data-float="coffee" className="absolute top-[12%] right-[16%]"><CoffeeBean size={24} /></span>
                <span data-float="coffee" className="absolute bottom-[20%] right-[6%]"><IceCube size={38} /></span>
              </div>
            </div>
          </div>

          {/* Sandwich */}
          <div className="absolute inset-0 grid place-items-center">
            <div className="relative">
              <div
                data-visual="sandwich"
                className="relative aspect-[4/5] w-[min(62vw,36vh)] overflow-hidden rounded-[2.5rem] shadow-[0_50px_100px_-30px_rgba(43,23,18,0.55)] md:w-[min(34vw,58vh)]"
              >
                <Img image={SCENES[3].image} width={1000} sizes="(min-width:768px) 36vw, 64vw" className="h-full w-full scale-105 object-cover" />
              </div>
              <ul aria-hidden className="absolute top-1/2 -right-[6%] flex -translate-y-1/2 translate-x-1/2 flex-col gap-2 md:-right-[2%] md:gap-3">
                {SANDWICH_LAYERS.map((l, i) => (
                  <li
                    key={l}
                    data-layer
                    className="flex items-center gap-2 rounded-full bg-choco py-1.5 pr-4 pl-1.5 text-[11px] font-bold tracking-[0.14em] whitespace-nowrap text-cream uppercase shadow-lg md:py-2 md:text-xs"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-cream md:h-8 md:w-8">
                      {i === 0 && <span className="block h-3 w-5 rounded-t-full bg-[#D9A15B]" />}
                      {i === 1 && <CheeseCube size={20} />}
                      {i === 2 && <Lettuce size={26} />}
                      {i === 3 && <TomatoSlice size={18} />}
                    </span>
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ---------- scene copy ---------- */}
        {SCENES.map((s, i) => (
          <div
            key={s.key}
            data-scene
            data-text={s.key}
            className="pointer-events-none absolute inset-x-0 bottom-[6vh] z-10 px-6 md:top-1/2 md:bottom-auto md:left-[5vw] md:max-w-[40vw] md:-translate-y-1/2 md:px-0 lg:left-[7vw]"
          >
            <p data-clip className="eyebrow mb-4 flex items-center gap-3 text-orange" style={i === 1 ? { color: '#2B1712' } : undefined}>
              <span className="h-px w-8 bg-current" />
              0{i + 1} — {s.label}
            </p>
            <h3 className="display text-[clamp(2.6rem,11vw,4rem)] md:text-[clamp(3rem,6.2vw,6.5rem)]">
              {s.lines.map((line, li) => (
                <span key={line} className="block overflow-hidden pb-[0.05em]">
                  <span data-line className={`block ${li === 1 ? 'font-serif font-semibold normal-case italic' : ''}`}>
                    {line}
                  </span>
                </span>
              ))}
            </h3>
            <p data-desc className="mt-4 max-w-sm font-serif text-lg italic opacity-85 md:mt-6 md:text-2xl">
              {s.description}
            </p>
          </div>
        ))}

        {/* ---------- final statement ---------- */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
          <p data-final-fade className="eyebrow mb-6 text-orange">
            Softy Crunch
          </p>
          <p className="display text-[clamp(3.2rem,12vw,11rem)]">
            {["What's", 'your next'].map((w) => (
              <span key={w} className="block overflow-hidden">
                <span data-final-word className="block">
                  {w}
                </span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-final-word className="block font-serif font-semibold normal-case italic text-orange">
                craving?
              </span>
            </span>
          </p>
          <div data-final-fade className="pointer-events-auto mt-10">
            <Button href="#menu" variant="dark" icon={<ArrowRight size={16} />}>
              Explore the menu
            </Button>
          </div>
        </div>

        {/* ---------- HUD ---------- */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden items-end justify-between px-[5vw] pb-6 md:flex">
          <p className="flex items-baseline gap-3 text-xs font-bold tracking-[0.25em] uppercase">
            <span ref={counterRef} className="display text-3xl tracking-normal">01</span>
            <span className="opacity-60">/ 04</span>
            <span ref={labelRef} className="ml-2">Intro</span>
          </p>
          <div className="h-[3px] w-[28vw] overflow-hidden rounded-full bg-current/20">
            <div data-progress className="h-full w-full origin-left bg-orange" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   Reduced-motion version: the same story as calm, static panels.
   ------------------------------------------------------------------ */
function StaticShowcase() {
  return (
    <section id="cravings" aria-labelledby="cravings-title-static">
      <div className="bg-choco px-6 py-24 text-center text-cream">
        <h2 id="cravings-title-static" className="display text-[clamp(3rem,10vw,8rem)]">
          Made for your <span className="font-serif font-semibold normal-case italic text-orange">cravings</span>
        </h2>
        <p className="mt-4 font-serif text-xl italic opacity-80">One scroll. Endless cravings.</p>
      </div>
      {SCENES.map((s, i) => (
        <div key={s.key} style={{ backgroundColor: s.bg, color: s.fg }} className="grain">
          <div className="container-x grid items-center gap-10 py-20 md:grid-cols-2">
            <div className={i % 2 ? 'md:order-2' : ''}>
              <p className="eyebrow mb-4">0{i + 1} — {s.label}</p>
              <h3 className="display text-[clamp(2.6rem,7vw,6rem)]">{s.lines.join(' ')}</h3>
              <p className="mt-4 font-serif text-xl italic opacity-85">{s.description}</p>
            </div>
            <div className="mx-auto aspect-square w-full max-w-md overflow-hidden rounded-full">
              <Img image={s.image} width={800} sizes="(min-width:768px) 40vw, 90vw" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      ))}
      <div className="bg-cream px-6 py-24 text-center text-choco">
        <p className="display text-[clamp(3rem,10vw,8rem)]">What's your next craving?</p>
        <div className="mt-8">
          <Button href="#menu" variant="dark" icon={<ArrowRight size={16} />}>
            Explore the menu
          </Button>
        </div>
      </div>
    </section>
  );
}
