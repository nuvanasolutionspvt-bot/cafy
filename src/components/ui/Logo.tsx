import { business } from '../../data/business';

/**
 * Brand logo. Uses `business.logoUrl` when provided, otherwise a
 * typographic wordmark. Replace the logo from src/data/business.ts.
 */
export function Logo({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  if (business.logoUrl) {
    return <img src={business.logoUrl} alt={`${business.name} logo`} className={`h-10 w-auto ${className}`} />;
  }
  const main = tone === 'light' ? 'text-cream' : 'text-choco';
  return (
    <span className={`inline-flex items-baseline gap-1 leading-none select-none ${className}`} aria-label={business.name}>
      <span className={`display text-[1.65rem] tracking-wide ${main}`}>Softy</span>
      <span className="font-serif text-[1.35rem] font-bold italic text-orange">Crunch</span>
    </span>
  );
}
