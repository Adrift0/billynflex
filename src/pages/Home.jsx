// src/pages/Home.jsx
// Mirrors Billy's live homepage order: logo hero + CATALOG file window, promo slideshow,
// then the five series shelves. Same bones, sharper execution.
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Carousel } from '../components/Carousel/Carousel';
import { SeriesRow } from '../components/SeriesRow/SeriesRow';
import home from '../data/home.json';
import s from './Home.module.css';

const SHOP = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || 'billynflex.myshopify.com';
const BOOT = 'C:\\> boot billynFLEX.sys ... 791 items mounted ... ACCESS GRANTED';

function useTypewriter(text, speed = 28) {
  const [out, setOut] = useState('');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setOut(text); return; }
    let i = 0;
    const id = setInterval(() => { i++; setOut(text.slice(0, i)); if (i >= text.length) clearInterval(id); }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
}

export default function Home() {
  const typed = useTypewriter(BOOT);
  const [q, setQ] = useState('');
  const nav = useNavigate();

  const search = (e) => {
    e.preventDefault();
    nav(q.trim() ? `/catalog?q=${encodeURIComponent(q.trim())}` : '/catalog');
  };

  return (
    <main className={s.main}>
      {/* HERO */}
      <section className={s.hero}>
        <div className={s.shieldWrap}>
          <img className={s.shield} src={`${import.meta.env.BASE_URL}logo-shield.png`} alt="Coded Clothing shield logo" width="250" height="191" />
        </div>

        <div className={s.fileWin}>
          <div className={s.winBar}>
            <span className={s.winIcon} aria-hidden="true">▣</span>
            <span className={s.winTitle}>C:\BILLYNFLEX\CATALOG</span>
            <span className={s.winBtns} aria-hidden="true"><i /><i /><i /></span>
          </div>

          <div className={s.winBody}>
            <p className={s.boot}>{typed}<span className="cursor">█</span></p>
            <h1 className={`${s.title} flicker`}>billynFLEX</h1>
            <p className={s.tag}>CODED CLOTHING · gamer memes · cyber girls · mud club chaos</p>

            <form className={s.search} onSubmit={search} role="search">
              <label htmlFor="hero-q" className={s.prompt}>C:\&gt;</label>
              <input id="hero-q" value={q} onChange={e => setQ(e.target.value)} placeholder="search 791 items..." autoComplete="off" />
              <button type="submit">SEARCH</button>
            </form>

            <div className={s.actions}>
              <Link to="/catalog" className={s.primary}>BROWSE CATALOG →</Link>
              <a href={`https://${SHOP}/pages/contact`} target="_blank" rel="noreferrer" className={s.ghost}>
                + CUSTOM REQUEST
              </a>
            </div>
            <p className={s.hint}>request a custom image or design</p>
          </div>

          <div className={s.winStatus}>
            <span><i className={s.led} /> ready</span>
            <span>LNK 5.25&quot; FLOPPY</span>
          </div>
        </div>
      </section>

      {/* PROMO SLIDESHOW */}
      <div className={s.section}>
        <Carousel slides={home.carousel} />
      </div>

      {/* SERIES SHELVES */}
      <div className={`${s.section} ${s.shelves}`}>
        {home.series.map((series, i) => (
          <SeriesRow key={series.key} series={series} index={i} />
        ))}
      </div>

      {/* DIRECTORY CTA */}
      <section className={s.section}>
        <Link to="/catalog" className={s.dirCta}>
          <span className={s.dirPath}>C:\BILLYNFLEX\PRODUCTS&gt; dir /all</span>
          <span className={s.dirText}>791 items. hoodies, tees, stickers, blankets, totes. open the full catalog →</span>
        </Link>
      </section>
    </main>
  );
}
