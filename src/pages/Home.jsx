// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { Btn } from '../components/ui/Btn';
import s from './Home.module.css';

const CATEGORIES = [
  { label: 'T-SHIRTS',    count: '880+', slug: 'T-Shirts' },
  { label: 'LONG SLEEVE', count: '87',   slug: 'Long-sleeve' },
  { label: 'HOODIES',     count: '90',   slug: 'Hoodie' },
  { label: 'TANK & CROP', count: '100+', slug: 'Tank Top' },
  { label: 'STICKERS',    count: '62+',  slug: 'Stickers' },
  { label: 'HATS',        count: '55',   slug: 'Hats' },
  { label: 'BLANKETS',    count: '71',   slug: 'All Over Prints' },
  { label: 'TOTE BAGS',   count: '156+', slug: 'Tote Bags' },
];

export default function Home() {
  return (
    <main className={s.main}>
      {/* Grid bg */}
      <div className={s.gridBg} aria-hidden="true" />

      {/* Hero */}
      <section className={s.hero}>
        <div className={s.heroContent}>
          <div className={s.heroLabel}>&gt; C:\BILLYNFLEX\CATALOG — 791 ITEMS LOADED</div>
          <h1 className={`${s.heroTitle} flicker`}>billynFLEX</h1>
          <p className={s.heroSub}>CODED CLOTHING / PRINT ON DEMAND / CUSTOM MERCH</p>
          <div className={s.heroActions}>
            <Btn as={Link} to="/catalog" variant="primary">BROWSE CATALOG →</Btn>
            <Btn as="a" href="https://billynflex.myshopify.com" target="_blank" rel="noreferrer">
              CUSTOM REQUEST
            </Btn>
          </div>
        </div>
      </section>

      {/* Terminal catalog menu — matches the existing site's directory listing UI */}
      <section className={s.terminal}>
        <div className={s.terminalInner}>
          <div className={s.termPath}># c:\billynflex\products</div>
          <div className={s.termSub}>791 items in Products — click a category to browse</div>

          <ul className={s.catList}>
            {CATEGORIES.map(cat => (
              <li key={cat.slug}>
                <Link to={`/catalog?type=${encodeURIComponent(cat.slug)}`} className={s.catRow}>
                  <span className={s.catBracket}>[+]</span>
                  <span className={s.catLabel}>{cat.label}</span>
                  <span className={s.catCount}>&lt;{cat.count}&gt;</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className={s.termFooter}>
            <span>showing: <span className={s.termHighlight}>ALL PRODUCTS</span></span>
            <Link to="/catalog" className={s.showAll}>[x] show all</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
