// src/components/ProductCard/ProductCard.jsx
import { useCart } from '../../context/CartContext';
import s from './ProductCard.module.css';

const SHOP = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || 'billynflex.myshopify.com';

export function ProductCard({ product }) {
  const { addItem } = useCart();

  const handleAdd = (e) => {
    e.stopPropagation();
    addItem({
      variantId: product.variants?.[0]?.id ?? product.id,
      title:     product.title,
      price:     product.price,
      image:     product.image,
      handle:    product.handle,
    });
  };

  return (
    <article
      className={s.card}
      onClick={() => window.open(`https://${SHOP}/products/${product.handle}`, '_blank')}
    >
      <div className={s.imgWrap}>
        {product.image
          ? <img src={product.image} alt={product.title} loading="lazy" className={s.img} />
          : <div className={s.placeholder}>📦</div>
        }
        {product.type && <span className={s.typeBadge}>{product.type}</span>}
        {!product.availableForSale && <span className={s.soldOut}>SOLD OUT</span>}
      </div>

      <div className={s.body}>
        <p className={s.name}>{product.title.replace(/\s—\s/g, ' · ')}</p>

        <div className={s.footer}>
          <div className={s.prices}>
            <span className={s.price}>${parseFloat(product.price).toFixed(2)}</span>
            {product.compareAtPrice && (
              <span className={s.compareAt}>${parseFloat(product.compareAtPrice).toFixed(2)}</span>
            )}
          </div>
          <button
            className={s.addBtn}
            onClick={handleAdd}
            disabled={!product.availableForSale}
            aria-label={`Add ${product.title} to cart`}
          >
            {product.availableForSale ? '+ ADD' : 'SOLD'}
          </button>
        </div>
      </div>
    </article>
  );
}
