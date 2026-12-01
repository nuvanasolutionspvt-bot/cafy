import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ScrollFoodShowcase } from './components/ScrollFoodShowcase';
import { FoodCategories } from './components/FoodCategories';
import { SignatureProducts } from './components/SignatureProducts';
import { DigitalMenu, type MenuFilter } from './components/DigitalMenu';
import { About } from './components/About';
import { Offers } from './components/Offers';
import { Gallery } from './components/Gallery';
import { CafeExperience } from './components/CafeExperience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollTrigger, scrollToSection } from './hooks/useGSAPAnimations';

export default function App() {
  const [menuFilter, setMenuFilter] = useState<MenuFilter>('all');

  /** Used by category tiles and footer links: filter the menu, then scroll to it. */
  const openMenuCategory = useCallback((filter: MenuFilter) => {
    setMenuFilter(filter);
    requestAnimationFrame(() => scrollToSection('menu'));
  }, []);

  // Recalculate scroll positions once fonts & images have settled,
  // and honour an initial #hash after pinned sections are measured.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    // Content height changes (menu filtering, lazy images) shift every trigger
    // below them, so re-measure whenever the document height really changes.
    let lastHeight = document.body.scrollHeight;
    let timer: number | undefined;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - lastHeight) < 2) return;
      lastHeight = h;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        lastHeight = document.body.scrollHeight;
      }, 250);
    });
    ro.observe(document.body);
    const hash = window.location.hash;
    const t = hash ? window.setTimeout(() => scrollToSection(hash), 600) : undefined;
    return () => {
      window.removeEventListener('load', refresh);
      ro.disconnect();
      window.clearTimeout(timer);
      if (t) window.clearTimeout(t);
    };
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-orange px-5 py-3 font-bold text-choco focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <ScrollFoodShowcase />
        <FoodCategories onSelect={openMenuCategory} />
        <SignatureProducts />
        <DigitalMenu filter={menuFilter} onFilterChange={setMenuFilter} />
        <About />
        <Offers />
        <Gallery />
        <CafeExperience />
        <Contact />
      </main>
      <Footer onSelectCategory={openMenuCategory} />
    </>
  );
}
