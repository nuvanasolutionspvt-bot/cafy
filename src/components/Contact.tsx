import { useRef, type ComponentType, type ReactNode } from 'react';
import { ArrowRight, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { Img } from './ui/Img';
import { Button } from './ui/Button';
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './ui/SocialIcons';
import { business, links, hasContactDetails } from '../data/business';
import { images } from '../data/images';
import { useSectionReveal } from '../hooks/useGSAPAnimations';

export function Contact() {
  const root = useRef<HTMLElement>(null);
  useSectionReveal(root);

  const info = [
    business.address && { icon: MapPin, label: 'Find us', value: business.address, href: links.directions },
    business.phone && { icon: Phone, label: 'Call', value: business.phone, href: links.call },
    business.whatsapp && { icon: WhatsAppIcon, label: 'WhatsApp', value: `+${business.whatsapp.replace(/\D/g, '')}`, href: links.whatsapp },
  ].filter(Boolean) as { icon: ComponentType<{ size?: number; className?: string }>; label: string; value: string; href: string | null }[];

  const actions = [
    links.directions && { href: links.directions, label: 'Get Directions', icon: <Navigation size={16} />, external: true, variant: 'dark' as const },
    links.call && { href: links.call, label: 'Call Now', icon: <Phone size={16} />, external: false, variant: 'outline-dark' as const },
    links.whatsapp && { href: links.whatsapp, label: 'WhatsApp Us', icon: <WhatsAppIcon size={16} />, external: true, variant: 'outline-dark' as const },
    links.instagram && { href: links.instagram, label: 'Follow on Instagram', icon: <InstagramIcon size={16} />, external: true, variant: 'outline-dark' as const },
  ].filter(Boolean) as { href: string; label: string; icon: ReactNode; external: boolean; variant: 'dark' | 'outline-dark' }[];

  return (
    <section ref={root} id="contact" aria-labelledby="contact-title" className="grain relative overflow-hidden bg-beige py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p data-reveal className="eyebrow mb-5 flex items-center gap-3 text-orange">
            <span className="h-px w-8 bg-orange" aria-hidden />
            Visit us
          </p>
          <h2 id="contact-title" data-reveal className="display text-[clamp(3rem,8vw,7.5rem)] text-choco">
            Come for the <span className="font-serif font-semibold normal-case italic text-orange">cravings.</span>
          </h2>
          <p data-reveal className="mt-6 font-serif text-2xl text-coffee italic">
            Your next delicious moment is waiting.
          </p>

          {hasContactDetails ? (
            <>
              {info.length > 0 && (
                <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                  {info.map(({ icon: Icon, label, value, href }) => (
                    <li key={label} data-reveal>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="flex h-full gap-4 rounded-[1.5rem] bg-cream p-5 transition-colors hover:bg-white"
                        >
                          <InfoInner Icon={Icon} label={label} value={value} />
                        </a>
                      ) : (
                        <div className="flex h-full gap-4 rounded-[1.5rem] bg-cream p-5">
                          <InfoInner Icon={Icon} label={label} value={value} />
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {business.openingHours.length > 0 && (
                <div data-reveal className="mt-4 rounded-[1.5rem] bg-cream p-5">
                  <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-coffee uppercase">
                    <Clock size={16} className="text-orange" aria-hidden /> Opening hours
                  </p>
                  <dl className="grid gap-2">
                    {business.openingHours.map((h) => (
                      <div key={h.days} className="flex justify-between gap-4 border-b border-choco/10 pb-2 last:border-0 last:pb-0">
                        <dt className="font-semibold text-choco">{h.days}</dt>
                        <dd className="text-coffee">{h.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {actions.length > 0 && (
                <div data-reveal className="mt-8 flex flex-wrap gap-3">
                  {actions.map((a) => (
                    <Button key={a.label} href={a.href} external={a.external} variant={a.variant} icon={a.icon}>
                      {a.label}
                    </Button>
                  ))}
                </div>
              )}

              {links.facebook && (
                <a
                  href={links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-coffee underline-offset-4 hover:text-choco hover:underline"
                >
                  <FacebookIcon size={18} /> Find us on Facebook
                </a>
              )}
            </>
          ) : (
            <div data-reveal className="mt-10 max-w-lg rounded-[1.75rem] bg-cream p-7">
              <p className="eyebrow text-coffee">Location & contact</p>
              <p className="mt-3 font-serif text-2xl font-semibold text-choco">Our address, hours and contact details will appear here soon.</p>
              {import.meta.env.DEV && (
                <p className="mt-3 rounded-xl bg-orange/15 p-3 font-mono text-xs text-coffee">
                  Developer note: add the café details in <strong>src/data/business.ts</strong> — buttons for directions,
                  calls, WhatsApp and Instagram appear automatically.
                </p>
              )}
              <div className="mt-6">
                <Button href="#menu" variant="dark" icon={<ArrowRight size={16} />}>
                  Explore the menu
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Map or visual */}
        <div className="relative min-h-[420px] lg:col-span-6">
          {business.googleMapsEmbedUrl ? (
            <div data-reveal-mask className="h-full min-h-[420px] overflow-hidden rounded-[2rem] shadow-2xl">
              <iframe
                title={`Map showing ${business.name}`}
                src={business.googleMapsEmbedUrl}
                className="h-full min-h-[420px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          ) : (
            <div data-reveal-mask className="arch relative h-full min-h-[460px] overflow-hidden bg-coffee">
              <div data-parallax="8" className="absolute -inset-y-[12%] inset-x-0">
                <Img image={images.cafeInterior2} width={1000} sizes="(min-width:1024px) 45vw, 100vw" className="h-full w-full object-cover" />
              </div>
              <span className="absolute inset-0 bg-gradient-to-t from-choco/70 via-transparent to-transparent" />
              <p className="display absolute right-8 bottom-8 left-8 text-[clamp(2rem,4vw,3.5rem)] text-cream">
                See you <span className="font-serif font-semibold normal-case italic text-orange">soon.</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function InfoInner({
  Icon,
  label,
  value,
}: {
  Icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange text-choco">
        <Icon size={20} />
      </span>
      <span>
        <span className="block text-xs font-bold tracking-[0.22em] text-coffee uppercase">{label}</span>
        <span className="mt-1 block font-semibold text-choco">{value}</span>
      </span>
    </>
  );
}
