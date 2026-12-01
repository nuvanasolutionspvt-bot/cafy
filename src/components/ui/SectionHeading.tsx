import type { ReactNode } from 'react';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  id?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = 'left', tone = 'dark', id, className = '' }: Props) {
  const center = align === 'center';
  const text = tone === 'light' ? 'text-cream' : 'text-choco';
  const sub = tone === 'light' ? 'text-beige/80' : 'text-coffee';
  return (
    <header className={`${center ? 'mx-auto text-center' : ''} max-w-4xl ${className}`}>
      {eyebrow && (
        <p data-reveal className={`eyebrow mb-5 flex items-center gap-3 text-orange ${center ? 'justify-center' : ''}`}>
          <span className="h-px w-8 bg-orange" aria-hidden />
          {eyebrow}
        </p>
      )}
      <h2 id={id} data-reveal className={`display text-[clamp(2.9rem,8.5vw,7.5rem)] ${text}`}>
        {title}
      </h2>
      {description && (
        <p data-reveal className={`mt-6 max-w-xl text-lg leading-relaxed ${sub} ${center ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </header>
  );
}
