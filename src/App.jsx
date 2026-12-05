// src/App.jsx
import { useState, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar/Navbar';
import { CartDrawer } from './components/CartDrawer/CartDrawer';
import s from './App.module.css';

const Home    = lazy(() => import('./pages/Home'));
const Catalog = lazy(() => import('./pages/Catalog'));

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
    <BrowserRouter>
      <CartProvider>
        <div className={s.layout}>
          <Navbar onCartOpen={() => setCartOpen(true)} />

          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/"        element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="*"        element={<Home />} />
            </Routes>
          </Suspense>

          <footer className={s.footer}>
            <div className={s.footerInner}>
              <span className={s.footerBrand}>billynFLEX</span>
              <div className={s.footerLinks}>
                <a href="https://billynflex.myshopify.com/policies/privacy-policy" target="_blank" rel="noreferrer">Privacy</a>
                <a href="https://billynflex.myshopify.com/policies/refund-policy"  target="_blank" rel="noreferrer">Refunds</a>
                <a href="https://billynflex.myshopify.com" target="_blank" rel="noreferrer">Shopify Store</a>
              </div>
              <span className={s.footerCopy}>&copy; 2025 billynFLEX / CODED CLOTHING - Powered by Printify</span>
            </div>
          </footer>
        </div>

        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      </CartProvider>
    </BrowserRouter>
  );
}
