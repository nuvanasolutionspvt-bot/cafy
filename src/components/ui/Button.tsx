import { motion } from 'framer-motion';
import type { ReactNode, MouseEvent } from 'react';
import { scrollToSection } from '../../hooks/useGSAPAnimations';

type Variant = 'primary' | 'dark' | 'light' | 'outline-light' | 'outline-dark';

const styles: Record<Variant, string> = {
  primary: 'bg-orange text-choco hover:bg-cream',
  dark: 'bg-choco text-cream hover:bg-orange hover:text-choco',
  light: 'bg-cream text-choco hover:bg-orange',
  'outline-light': 'border border-cream/40 text-cream hover:bg-cream hover:text-choco',
  'outline-dark': 'border border-choco/30 text-choco hover:bg-choco hover:text-cream',
};

interface Props {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

/**
 * Pill button rendered as a real link. In-page hashes (#menu) scroll
 * smoothly; external links open in a new tab.
 */
export function Button({ href, children, variant = 'primary', icon, external, className = '', onClick, ariaLabel }: Props) {
  const isHash = href.startsWith('#');

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (isHash) {
      e.preventDefault();
      scrollToSection(href);
    }
  };

  return (
    <motion.a
      href={href}
      onClick={handle}
      aria-label={ariaLabel}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`group relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-bold tracking-[0.12em] uppercase transition-colors duration-300 ${styles[variant]} ${className}`}
    >
      <span className="relative">{children}</span>
      {icon && <span className="relative transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
    </motion.a>
  );
}
