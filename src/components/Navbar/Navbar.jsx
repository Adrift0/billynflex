// src/components/Navbar/Navbar.jsx
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Btn } from '../ui/Btn';
import s from './Navbar.module.css';

export function Navbar({ onCartOpen }) {
  const { totalQty } = useCart();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const close = () => setMenuOpen(false);

  return (
    <>
      <nav className={s.nav}>
        <div className={s.inner}>
          {/* Logo */}
          <Link to="/" className={s.logo}>
            <img className={s.logoImg} src={`${import.meta.env.BASE_URL}logo-shield.png`} alt="" aria-hidden="true" />
            <div className={s.logoText}>
              <span className={s.logoTitle}>billynFLEX</span>
              <span className={s.logoSub}>C:\&gt; ENCRYPTED_APPAREL_</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className={s.links}>
            <li><Link to="/" className={pathname === '/' ? s.active : ''}>Home</Link></li>
            <li><Link to="/catalog" className={pathname.startsWith('/catalog') ? s.active : ''}>Catalog</Link></li>
            <li><a href="https://billynflex.myshopify.com/pages/contact" target="_blank" rel="noreferrer">Contact</a></li>
          </ul>

          {/* Actions */}
          <div className={s.actions}>
            <Btn as="a" href="https://billynflex.myshopify.com/pages/contact" target="_blank" rel="noreferrer" className={s.hideOnMobile}>+ CUSTOM REQUEST</Btn>
            <div className={s.cartBtn}>
              <Btn onClick={onCartOpen}>🛒 CART</Btn>
              {totalQty > 0 && <span className={s.cartBadge}>{totalQty}</span>}
            </div>
            <button className={s.hamburger} onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      <div className={`${s.mobileMenu} ${menuOpen ? s.open : ''}`}>
        <button className={s.mobileClose} onClick={close}>[ X ]</button>
        <Link to="/"         onClick={close}>HOME</Link>
        <Link to="/catalog"  onClick={close}>CATALOG</Link>
        <a href="https://billynflex.myshopify.com/pages/contact" target="_blank" rel="noreferrer" onClick={close}>CONTACT</a>
        <Btn style={{ marginTop: 16 }} onClick={() => { close(); onCartOpen(); }}>
          🛒 CART ({totalQty})
        </Btn>
      </div>
    </>
  );
}
