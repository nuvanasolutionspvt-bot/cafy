/**
 * Hand-built SVG ingredient illustrations used as floating decorative
 * elements (chocolate chunks, coffee beans, ice, basil, tomato,
 * syrup drips, cheese pulls, steam). All are aria-hidden.
 */
import type { CSSProperties } from 'react';

interface P {
  className?: string;
  style?: CSSProperties;
  size?: number;
}

export function ChocoChunk({ className = '', style, size = 56 }: P) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} className={className} style={style} aria-hidden>
      <path d="M8 18 30 6l22 10-4 26-20 12L6 40z" fill="#3A1F16" />
      <path d="M8 18 30 6l22 10-22 11z" fill="#5A3324" />
      <path d="M30 27v27L6 40 8 18z" fill="#2B1712" />
      <path d="M14 20l16-8 15 7" stroke="#7A4A35" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function CoffeeBean({ className = '', style, size = 36 }: P) {
  return (
    <svg viewBox="0 0 40 52" width={size} height={size * 1.3} className={className} style={style} aria-hidden>
      <ellipse cx="20" cy="26" rx="17" ry="23" fill="#4A2A1C" />
      <ellipse cx="16" cy="20" rx="6" ry="10" fill="#6B3E2A" opacity=".55" />
      <path d="M20 5c-7 9 7 15 0 21s7 13 0 21" stroke="#22110B" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function IceCube({ className = '', style, size = 54 }: P) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} className={className} style={style} aria-hidden>
      <rect x="8" y="8" width="44" height="44" rx="9" fill="#ffffff" opacity=".28" />
      <rect x="8" y="8" width="44" height="44" rx="9" fill="none" stroke="#ffffff" strokeOpacity=".75" strokeWidth="2" />
      <path d="M16 18c4-4 10-5 15-4" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      <circle cx="40" cy="40" r="3" fill="#fff" opacity=".6" />
    </svg>
  );
}

export function Basil({ className = '', style, size = 52 }: P) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} className={className} style={style} aria-hidden>
      <path d="M8 52C8 24 28 8 54 6c-2 28-20 46-46 46z" fill="#2F7A35" />
      <path d="M10 50C22 36 34 24 52 8" stroke="#1E5A24" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M22 38l-6-10M30 30l-4-12M38 22l-2-8M26 34l12 2M34 26l10 2" stroke="#1E5A24" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function TomatoSlice({ className = '', style, size = 58 }: P) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} className={className} style={style} aria-hidden>
      <circle cx="30" cy="30" r="27" fill="#D2321F" />
      <circle cx="30" cy="30" r="21" fill="#E8553C" />
      <g fill="#F7C35A">
        <ellipse cx="30" cy="17" rx="3" ry="4" />
        <ellipse cx="42" cy="28" rx="4" ry="3" />
        <ellipse cx="36" cy="41" rx="3" ry="4" />
        <ellipse cx="22" cy="40" rx="3" ry="4" />
        <ellipse cx="18" cy="26" rx="4" ry="3" />
      </g>
      <circle cx="30" cy="30" r="4" fill="#F4A08F" />
    </svg>
  );
}

export function CheeseCube({ className = '', style, size = 46 }: P) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} className={className} style={style} aria-hidden>
      <path d="M6 22 30 10l24 12v22L30 56 6 44z" fill="#F6B73C" />
      <path d="M6 22 30 10l24 12-24 12z" fill="#FFD36B" />
      <circle cx="18" cy="38" r="3.5" fill="#E19A23" />
      <circle cx="40" cy="42" r="4.5" fill="#E19A23" />
      <circle cx="30" cy="20" r="3" fill="#F1B64A" />
    </svg>
  );
}

export function Lettuce({ className = '', style, size = 64 }: P) {
  return (
    <svg viewBox="0 0 80 40" width={size} height={size / 2} className={className} style={style} aria-hidden>
      <path d="M2 24c6-10 12 4 18-6s12 6 18-4 12 6 18-4 12 6 22-2v14c-6 8-14-2-20 6s-14-4-20 4-14-6-20 2-12-4-16 2z" fill="#4E9A3A" />
      <path d="M6 26c10-4 20 2 34-2s22 2 36-2" stroke="#7CC05A" strokeWidth="2" fill="none" />
    </svg>
  );
}

/** Dripping syrup band that hangs from the top edge of its container. */
export function SyrupDrips({ className = '', style, color = '#3A1F16' }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 400 120" preserveAspectRatio="none" className={className} style={style} aria-hidden>
      <path
        d="M0 0h400v26c-14 0-14 30-28 30s-12-24-26-24-10 70-26 70-14-58-30-58-12 22-26 22-14-40-30-40-12 82-28 82-14-74-30-74-14 30-28 30-14-24-30-24-12 46-26 46S98 46 84 46 72 64 58 64 44 30 30 30 14 50 0 50z"
        fill={color}
      />
    </svg>
  );
}

/** Stretchy cheese-pull strands; `data-cheese` paths animate via stroke-dashoffset. */
export function CheesePull({ className = '', style, ...rest }: P & { 'data-cheese-wrap'?: boolean }) {
  const strands = [
    'M60 0 C 58 60, 70 110, 64 180',
    'M110 0 C 112 70, 98 120, 104 210',
    'M160 0 C 158 50, 170 90, 162 150',
    'M205 0 C 210 80, 196 140, 202 230',
    'M250 0 C 246 60, 256 120, 250 170',
  ];
  return (
    <svg viewBox="0 0 310 240" className={className} style={style} aria-hidden fill="none" {...rest}>
      {strands.map((d, i) => (
        <path key={i} data-cheese d={d} stroke="#FFC94A" strokeWidth={i % 2 ? 9 : 12} strokeLinecap="round" />
      ))}
      {strands.map((d, i) => (
        <path key={`h${i}`} data-cheese d={d} stroke="#FFE7A3" strokeWidth={3} strokeLinecap="round" transform="translate(-3 0)" />
      ))}
    </svg>
  );
}

/** Rising steam wisps. */
export function Steam({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 120 160" className={className} style={style} aria-hidden fill="none">
      {[20, 55, 90].map((x, i) => (
        <path
          key={x}
          data-steam
          d={`M${x} 150 C ${x - 18} 120, ${x + 18} 95, ${x} 70 S ${x - 14} 30, ${x + 4} 6`}
          stroke="#FFF5E8"
          strokeOpacity={0.55 - i * 0.1}
          strokeWidth="7"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

export function Sparkle({ className = '', style, size = 28 }: P) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} style={style} aria-hidden>
      <path d="M20 0c2 12 8 18 20 20-12 2-18 8-20 20-2-12-8-18-20-20C12 18 18 12 20 0z" fill="currentColor" />
    </svg>
  );
}
