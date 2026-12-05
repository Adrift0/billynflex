// src/pages/Catalog.jsx
import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { useProducts } from '../hooks/useProducts';
import s from './Catalog.module.css';

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch]   = useState(searchParams.get('q') || '');
  const [input, setInput]     = useState(searchParams.get('q') || '');
  const [filter, setFilter]   = useState(searchParams.get('type') || 'All');
  const inputRef              = useRef(null);

  // sync URL params when arriving from the homepage search box
  useEffect(() => {
    const t = searchParams.get('type');
    const q = searchParams.get('q');
    if (t) setFilter(t);
    if (q !== null) { setSearch(q); setInput(q); }
  }, [searchParams]);

  const { products, types, loading, error } = useProducts({ search, filter });

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(input.trim());
  };

  const handleFilter = (type) => {
    setFilter(type);
    setSearchParams(type !== 'All' ? { type } : {}, { replace: true });
  };

  return (
    <main className={s.main}>
      {/* Terminal search bar */}
      <div className={s.searchBar}>
        <form className={s.searchForm} onSubmit={handleSearch}>
          <span className={s.prompt}># c:\billynflex\products&gt;</span>
          <input
            ref={inputRef}
            className={s.searchInput}
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="find item..."
            aria-label="Search products"
          />
          <button className={s.searchBtn} type="submit">[ SEARCH ]</button>
          {search && (
            <button className={s.clearBtn} type="button" onClick={() => { setSearch(''); setInput(''); }}>
              [clear]
            </button>
          )}
          <span className={s.status}>
            {loading ? 'LOADING...' : `${products.length} item(s)${filter !== 'All' ? ` · ${filter}` : ''}`}
          </span>
        </form>
      </div>

      <div className={s.inner}>
        {/* Sidebar: category list (matches existing site's left panel) */}
        <aside className={s.sidebar}>
          <div className={s.sideTitle}>791 items in Products</div>
          <ul className={s.catList}>
            {types.map(type => (
              <li key={type}>
                <button
                  className={`${s.catRow} ${filter === type ? s.active : ''}`}
                  onClick={() => handleFilter(type)}
                >
                  <span className={s.catBracket}>[{filter === type ? 'x' : '+'}]</span>
                  <span className={s.catLabel}>{type.toUpperCase()}</span>
                </button>
              </li>
            ))}
          </ul>
          <button className={s.showAll} onClick={() => handleFilter('All')}>
            [x] show all
          </button>
        </aside>

        {/* Product grid */}
        <section className={s.gridSection}>
          {error && (
            <div className={s.error}>&gt; ERROR: {error}. try again in a sec</div>
          )}

          {loading ? (
            <div className={s.loading}>
              &gt; loading{'.'.repeat(3)}<span className="cursor">|</span>
            </div>
          ) : products.length === 0 ? (
            <div className={s.empty}>
              &gt; no results for &quot;{search || filter}&quot;<span className="cursor">|</span>
            </div>
          ) : (
            <div className={s.grid} role="list">
              {products.map(p => (
                <div key={p.id} role="listitem" className="fade-slide-up">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
