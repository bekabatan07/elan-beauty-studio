interface MarqueeProps {
  items: string[];
}

export function Marquee({ items }: MarqueeProps) {
  const group = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((item) => (
        <span key={item} className="flex items-center gap-10 whitespace-nowrap">
          <span>{item}</span>
          <span aria-hidden="true" className="text-bronze">
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee overflow-hidden border-y border-ink/10 py-4">
      <div className="marquee-track text-[9px] uppercase tracking-[0.34em] text-ink/65">
        {group}
        <div aria-hidden="true" className="flex shrink-0 items-center">
          {group}
        </div>
      </div>
    </div>
  );
}
