'use client';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../context/products';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addItem, items } = useCart();
  const [adding, setAdding] = useState(false);
  const inCart = items.some(i => i.id === product.id);

  const handleAdd = () => {
    setAdding(true);
    addItem(product);
    setTimeout(() => setAdding(false), 600);
  };

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  return (
    <div className={styles.card}>
      {/* Badge */}
      {product.badge && (
        <div className={styles.badge}>{product.badge}</div>
      )}
      {discount && (
        <div className={styles.discount}>−{discount}%</div>
      )}

      {/* Image area */}
      <div className={styles.imageArea} style={{ '--product-color': product.color }}>
        <div className={styles.emoji}>{product.emoji}</div>
        <div className={styles.imageBrand}>{product.brand}</div>
      </div>

      {/* Info */}
      <div className={styles.info}>
        <div className={styles.category}>{product.category}</div>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.desc}>{product.description}</p>

        {/* Rating */}
        <div className={styles.rating}>
          <span className={styles.stars}>{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}</span>
          <span className={styles.ratingNum}>{product.rating}</span>
          <span className={styles.reviews}>({product.reviews})</span>
        </div>

        {/* Price & Button */}
        <div className={styles.bottom}>
          <div className={styles.prices}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className={styles.oldPrice}>{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <button
            className={`${styles.addBtn} ${inCart ? styles.inCart : ''} ${adding ? styles.adding : ''}`}
            onClick={handleAdd}
          >
            {adding ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            ) : inCart ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                В корзине
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                В корзину
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
