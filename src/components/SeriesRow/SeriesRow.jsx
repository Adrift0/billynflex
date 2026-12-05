// src/components/SeriesRow/SeriesRow.jsx
// One "series" shelf: header + horizontally scrolling, snap-aligned product row.
import { useRef } from 'react';
import { ProductCard } from '../ProductCard/ProductCard';
import s from './SeriesRow.module.css';

const SHOP = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || 'billynflex.myshopify.com';

// Shopify CDN can resize on the fly; 2048px originals are overkill for cards.
const sized = (url, w = 600) => (url ? url + (url.includes('?') ? '&' : '?') + `width=${w}` : null);

export function SeriesRow({ series, index }) {
  const track = useRef(null);
  const scroll = (dir) => {
    const el = track.current;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  return (
    <section className={s.row} aria-labelledby={`series-${series.key}`}>
      <header className={s.head}>
        <h2 id={`series-${series.key}`} className={s.title}>
          <span className={s.idx}>{String(index + 1).padStart(2, '0')}</span>
          &gt; {series.label.replace(/\s/g, '_')}
          <span className="cursor">_</span>
        </h2>
        <div className={s.controls}>
          <button className={s.arrow} onClick={() => scroll(-1)} aria-label={`Scroll ${series.label} left`}>&lt;</button>
          <button className={s.arrow} onClick={() => scroll(1)} aria-label={`Scroll ${series.label} right`}>&gt;</button>
          <a className={s.viewAll} href={`https://${SHOP}${series.viewAll}`} target="_blank" rel="noreferrer">
            VIEW ALL →
          </a>
        </div>
      </header>

      <div className={s.track} ref={track}>
        {series.items.map(p => (
          <div className={s.cell} key={p.handle}>
            <ProductCard
              product={{
                id: p.handle,
                handle: p.handle,
                title: p.title,
                price: p.price,
                compareAtPrice: p.compare,
                image: sized(p.image),
                type: p.type,
                availableForSale: p.available,
                variants: [{ id: p.variantId }],
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
