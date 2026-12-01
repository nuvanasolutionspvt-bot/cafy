/** Indian-style veg / non-veg indicator. Renders nothing when unknown. */
export function VegMark({ vegetarian, className = '' }: { vegetarian?: boolean; className?: string }) {
  if (vegetarian === undefined) return null;
  const color = vegetarian ? '#1F8A3B' : '#B3261E';
  const label = vegetarian ? 'Vegetarian' : 'Non-vegetarian';
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center border-2 bg-white ${className}`}
      style={{ borderColor: color }}
    >
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
    </span>
  );
}
