// src/components/CartDrawer/CartDrawer.jsx
import { useCart } from '../../context/CartContext';
import { Btn } from '../ui/Btn';
import s from './CartDrawer.module.css';

const SHOP = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || 'billynflex.myshopify.com';

export function CartDrawer({ open, onClose }) {
  const { items, removeItem, increment, decrement, totalPrice, totalQty } = useCart();

  return (
    <>
      <div className={`${s.overlay} ${open ? s.open : ''}`} onClick={onClose} />
      <aside className={`${s.drawer} ${open ? s.open : ''}`} aria-label="Shopping cart">
        <div className={s.head}>
          <h2>CART.EXE</h2>
          <button className={s.close} onClick={onClose}>[ X ]</button>
        </div>

        <div className={s.pathBar}>&gt; {totalQty} item(s) in cart_<span className="cursor">|</span></div>

        <div className={s.items}>
          {items.length === 0 ? (
            <div className={s.empty}>
              <div>&gt; cart is empty_<span className="cursor">|</span></div>
              <div style={{ marginTop: 12, fontSize: 11, color: 'var(--text-dim)' }}>
                browse catalog to add items
              </div>
            </div>
          ) : items.map((item, i) => (
            <div className={s.item} key={i}>
              <div className={s.itemImg}>
                {item.image
                  ? <img src={item.image} alt={item.title} />
                  : <span>📦</span>
                }
              </div>
              <div className={s.itemInfo}>
                <p className={s.itemName}>{item.title}</p>
                <p className={s.itemPrice}>${(parseFloat(item.price) * item.qty).toFixed(2)}</p>
                <div className={s.itemControls}>
                  <button onClick={() => decrement(i)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increment(i)}>+</button>
                  <button className={s.removeBtn} onClick={() => removeItem(i)}>[remove]</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className={s.foot}>
            <div className={s.total}>
              <span className={s.totalLabel}>TOTAL:</span>
              <span className={s.totalVal}>${totalPrice}</span>
            </div>
            <Btn
              variant="primary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => window.open(`https://${SHOP}/cart`, '_blank')}
            >
              CHECKOUT →
            </Btn>
            <div className={s.note}>redirects to billynflex.myshopify.com</div>
          </div>
        )}
      </aside>
    </>
  );
}
