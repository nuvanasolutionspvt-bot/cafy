import { ArrowUp } from 'lucide-react';
import { Logo } from './ui/Logo';
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './ui/SocialIcons';
import { business, links } from '../data/business';
import { categories, type CategoryId } from '../data/categories';
import { scrollToSection } from '../hooks/useGSAPAnimations';

const QUICK = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onSelectCategory }: { onSelectCategory: (id: CategoryId) => void }) {
  const socials = [
    links.instagram && { href: links.instagram, label: 'Instagram', Icon: InstagramIcon },
    links.facebook && { href: links.facebook, label: 'Facebook', Icon: FacebookIcon },
    links.whatsapp && { href: links.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof InstagramIcon }[];

  const contactLines = [
    business.address,
    business.phone && { href: links.call!, text: business.phone },
    business.email && { href: links.email!, text: business.email },
  ].filter(Boolean) as (string | { href: string; text: string })[];

  return (
    <footer className="grain relative overflow-hidden bg-choco text-cream" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Softy Crunch footer
      </h2>
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" className="scale-125 origin-left" />
            <p className="mt-6 max-w-xs text-beige/75">{business.shortDescription}</p>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 transition-colors hover:border-orange hover:bg-orange hover:text-choco"
                    >
                      <Icon size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h3 className="eyebrow mb-5 text-orange">Explore</h3>
            <ul className="space-y-3">
              {QUICK.map((q) => (
                <li key={q.id}>
                  <a
                    href={`#${q.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(q.id);
                    }}
                    className="text-beige/80 transition-colors hover:text-orange"
                  >
                    {q.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="eyebrow mb-5 text-orange">Menu</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
              {categories.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => onSelectCategory(c.id)} className="text-left text-beige/80 transition-colors hover:text-orange">
                    {c.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow mb-5 text-orange">Contact</h3>
            {contactLines.length > 0 || business.openingHours.length > 0 ? (
              <ul className="space-y-3 text-beige/80">
                {contactLines.map((l, i) =>
                  typeof l === 'string' ? (
                    <li key={i}>{l}</li>
                  ) : (
                    <li key={i}>
                      <a href={l.href} className="hover:text-orange">
                        {l.text}
                      </a>
                    </li>
                  ),
                )}
                {business.openingHours.map((h) => (
                  <li key={h.days} className="text-sm">
                    {h.days}: {h.hours}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-beige/60">Contact details coming soon.</p>
            )}
          </div>
        </div>

        <p className="display mt-20 text-[clamp(3.5rem,17vw,17rem)] leading-[0.8] text-cream/95" aria-hidden>
          Softy <span className="font-serif font-semibold normal-case italic text-orange">Crunch</span>
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-cream/15 pt-6 text-sm text-beige/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="inline-flex items-center gap-2 self-start font-semibold tracking-[0.18em] uppercase transition-colors hover:text-orange sm:self-auto"
          >
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
