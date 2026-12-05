// src/App.jsx
import { useState, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar/Navbar';
import { CartDrawer } from './components/CartDrawer/CartDrawer';
import { MatrixRain } from './components/MatrixRain/MatrixRain';
import s from './App.module.css';

const Home    = lazy(() => import('./pages/Home'));
const Catalog = lazy(() => import('./pages/Catalog'));
const SHOP = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || 'billynflex.myshopify.com';

function PageFallback() {
  return (
    <div style={{ padding: '80px 20px', textAlign: 'center', color: 'var(--text-dim)', letterSpacing: 2 }}>
      &gt; loading<span className="cursor">|</span>
    </div>
  );
}

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    // basename keeps routes working under /billynflex/ on GitHub Pages
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <CartProvider>
        <MatrixRain />
        <div className={s.layout}>
          <Navbar onCartOpen={() => setCartOpen(true)} />

          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/"        element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="*"        element={<Home />} />
            </Routes>
          </Suspense>

          <div className={s.disclaimer}>AI-assisted store. Exclusive AI-Free collection coming soon.</div>

          <footer className={s.footer}>
            <div className={s.footerInner}>
              <img className={s.footerLogo} src={`${import.meta.env.BASE_URL}logo-shield.png`} alt="" aria-hidden="true" />
              <span className={s.footerBrand}>billynFLEX</span>
              <div className={s.footerLinks}>
                <a href={`https://${SHOP}/pages/contact`} target="_blank" rel="noreferrer">Contact</a>
                <a href={`https://${SHOP}/policies/refund-policy`} target="_blank" rel="noreferrer">Return policy</a>
                <a href={`https://${SHOP}/policies/privacy-policy`} target="_blank" rel="noreferrer">Privacy</a>
                <a href={`https://${SHOP}`} target="_blank" rel="noreferrer">Shopify Store</a>
              </div>
              <span className={s.footerCopy}>&copy; 2026 billynFLEX · CODED CLOTHING</span>
            </div>
          </footer>
        </div>

        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      </CartProvider>
    </BrowserRouter>
  );
}
