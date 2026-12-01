import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu as MenuIcon, X } from 'lucide-react';
import { Logo } from './ui/Logo';
import { Button } from './ui/Button';
import { orderLink, links } from '../data/business';
import { scrollToSection } from '../hooks/useGSAPAnimations';
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './ui/SocialIcons';

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  // solid background after leaving the top of the hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // highlight the section currently in view
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // lock scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    // let the overlay close before scrolling
    window.setTimeout(() => scrollToSection(id), open ? 280 : 0);
  };

  const orderExternal = orderLink.external;

  return (
    <>
      <motion.header
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled && !open ? 'bg-cream/90 shadow-[0_8px_30px_-12px_rgba(43,23,18,0.25)] backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <nav aria-label="Main" className="container-x flex h-[72px] items-center justify-between gap-6">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go('home');
            }}
            className="relative z-50 shrink-0"
            aria-label="Softy Crunch — back to top"
          >
            <Logo tone={open ? 'light' : 'dark'} />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(n.id);
                  }}
                  aria-current={active === n.id ? 'true' : undefined}
                  className="group relative px-4 py-2 text-sm font-semibold tracking-[0.14em] text-choco uppercase"
                >
                  {n.label}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-[2px] origin-left rounded-full bg-orange transition-transform duration-500 ease-[var(--ease-premium)] ${
                      active === n.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <Button
                href={orderLink.href}
                external={orderExternal}
                variant="dark"
                className="!min-h-11 !px-5"
                icon={<ArrowUpRight size={16} />}
              >
                Order Now
              </Button>
            </span>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`relative z-50 grid h-12 w-12 place-items-center rounded-full transition-colors lg:hidden ${
                open ? 'bg-orange text-choco' : 'bg-choco text-cream'
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? 'x' : 'm'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {open ? <X size={22} /> : <MenuIcon size={22} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 36px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grain fixed inset-0 z-40 flex flex-col bg-choco px-6 pt-28 pb-10 text-cream lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(n.id);
                    }}
                    className="display flex items-baseline gap-4 py-1 text-[clamp(3rem,15vw,5.5rem)] transition-colors hover:text-orange"
                  >
                    <span className="font-sans text-sm font-bold tracking-widest text-orange">0{i + 1}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-auto flex flex-col gap-6"
            >
              <Button href={orderLink.href} external={orderExternal} onClick={() => setOpen(false)} icon={<ArrowUpRight size={16} />}>
                Order Now
              </Button>
              <div className="flex items-center gap-3">
                {links.instagram && (
                  <a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 hover:bg-cream hover:text-choco">
                    <InstagramIcon />
                  </a>
                )}
                {links.facebook && (
                  <a href={links.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 hover:bg-cream hover:text-choco">
                    <FacebookIcon />
                  </a>
                )}
                {links.whatsapp && (
                  <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 hover:bg-cream hover:text-choco">
                    <WhatsAppIcon />
                  </a>
                )}
                <p className="font-serif text-lg text-beige/70 italic">Good food. Great mood.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
