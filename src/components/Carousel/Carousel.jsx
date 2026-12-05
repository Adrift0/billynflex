// src/components/Carousel/Carousel.jsx
// Promo slideshow framed as a retro OS window. Autoplay, pause, arrows, dots, swipe, keyboard.
import { useEffect, useRef, useState, useCallback } from 'react';
import s from './Carousel.module.css';

const SHOP = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || 'billynflex.myshopify.com';

export function Carousel({ slides, title = 'PROMO.EXE', interval = 5000 }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef(null);
  const n = slides.length;

  const go = useCallback((d) => setI(x => (x + d + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2) return;
    const t = setTimeout(() => go(1), interval);
    return () => clearTimeout(t);
  }, [i, paused, go, interval, n]);

  const onKey = (e) => {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
    if (e.key === ' ') { e.preventDefault(); setPaused(p => !p); }
  };

  return (
    <section className={s.window} aria-roledescription="carousel" aria-label="Featured series" tabIndex={0} onKeyDown={onKey}>
      <header className={s.titleBar}>
        <span className={s.titleText}>{title}</span>
        <span className={s.titleMeta}>Mudflaps, Thrillbilly &amp; Gator Series</span>
        <span className={s.winBtns} aria-hidden="true"><i /><i /><i /></span>
      </header>

      <div
        className={s.viewport}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={e => (touch.current = e.touches[0].clientX)}
        onTouchEnd={e => {
          if (touch.current == null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <div className={s.track} style={{ transform: `translateX(-${i * 100}%)` }}>
          {slides.map((sl, k) => (
            <a
              key={sl.src}
              className={s.slide}
              href={`https://${SHOP}${sl.href}`}
              target="_blank"
              rel="noreferrer"
              aria-hidden={k !== i}
              tabIndex={k === i ? 0 : -1}
            >
              <img src={sl.src} alt={sl.alt.replace(/\s—\s/g, ': ')} loading={k === 0 ? 'eager' : 'lazy'} />
              <span className={s.cta}>&gt; click to shop_</span>
            </a>
          ))}
        </div>
        <button className={`${s.arrow} ${s.left}`} onClick={() => go(-1)} aria-label="Previous slide">&lt;</button>
        <button className={`${s.arrow} ${s.right}`} onClick={() => go(1)} aria-label="Next slide">&gt;</button>
        <div className={s.scan} aria-hidden="true" />
      </div>

      <footer className={s.statusBar}>
        <button className={s.pause} onClick={() => setPaused(p => !p)} aria-pressed={paused}>
          {paused ? '▶ PLAY' : '❚❚ PAUSE'}
        </button>
        <div className={s.dots}>
          {slides.map((_, k) => (
            <button key={k} className={`${s.dot} ${k === i ? s.on : ''}`} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} />
          ))}
        </div>
        <span className={s.count}>{String(i + 1).padStart(2, '0')}/{String(n).padStart(2, '0')}</span>
      </footer>
    </section>
  );
}
