import { Fragment } from 'react';

interface MarqueeStripProps {
  items: string[];
  dotted?: boolean;
}

export function MarqueeStrip({ items, dotted = true }: MarqueeStripProps) {
  const content = (
    <span className="soda-marquee-item">
      {items.map((it, i) => (
        <Fragment key={i}>
          <span>{it}</span>
          {dotted && <span className="soda-marquee-dot" aria-hidden="true" />}
        </Fragment>
      ))}
    </span>
  );

  return (
    <div className="soda-marquee" role="presentation">
      <div className="soda-marquee-track">
        {content}
        {content}
      </div>
    </div>
  );
}
