'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../context/products';
import styles from './page.module.css';

export default function CartPage() {
  const { items, removeItem, updateQty, clearCart, totalItems, totalPrice } = useCart();
  const [orderDone, setOrderDone] = useState(false);

  const handleWhatsApp = () => {
    if (items.length === 0) return;

    const itemsList = items
      .map(i => `• ${i.name} × ${i.qty} = ${formatPrice(i.price * i.qty)}`)
      .join('\n');

    const text = `🛒 *Новый заказ с VOLTEX*\n\n${itemsList}\n\n💰 *Итого: ${formatPrice(totalPrice)}*\n\nПожалуйста, свяжитесь для подтверждения заказа.`;
    const encoded = encodeURIComponent(text);
    const phone = '996700123456';

    window.open(`https://wa.me/${phone}?text=${encoded}`, '_blank');
    setOrderDone(true);
    clearCart();
  };

  if (orderDone) {
    return (
      <div className={styles.page}>
        <div className="container">
          <div className={styles.success}>
            <div className={styles.successIcon}>✓</div>
            <h2 className={styles.successTitle}>Заказ отправлен!</h2>
            <p className={styles.successText}>
              Ваш заказ отправлен в WhatsApp. Наш менеджер свяжется с вами в ближайшее время для подтверждения.
            </p>
            <div className={styles.successBtns}>
              <Link href="/catalog" className="btn-primary">Продолжить покупки</Link>
              <Link href="/" className="btn-secondary">На главную</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={styles.page}>
        <div className="container">
          <div className={styles.header}>
            <p className="section-label">// cart</p>
            <h1 className="section-title">Корзина</h1>
          </div>
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🛒</div>
            <h2 className={styles.emptyTitle}>Корзина пуста</h2>
            <p className={styles.emptyText}>Добавьте товары из каталога, чтобы оформить заказ</p>
            <Link href="/catalog" className="btn-primary">
              Перейти в каталог
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const shipping = totalPrice >= 50000 ? 0 : 200;

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <p className="section-label">// cart</p>
          <h1 className="section-title">Корзина</h1>
          <span className={styles.itemCount}>{totalItems} {totalItems === 1 ? 'товар' : totalItems < 5 ? 'товара' : 'товаров'}</span>
        </div>

        <div className={styles.layout}>
          {/* Items */}
          <div className={styles.items}>
            <div className={styles.itemsHeader}>
              <span>Товар</span>
              <span>Количество</span>
              <span>Сумма</span>
            </div>
            {items.map(item => (
              <div key={item.id} className={styles.item}>
                {/* Product info */}
                <div className={styles.itemInfo}>
                  <div className={styles.itemEmoji}>{item.emoji}</div>
                  <div className={styles.itemDetails}>
                    <span className={styles.itemCategory}>{item.category}</span>
                    <span className={styles.itemName}>{item.name}</span>
                    <span className={styles.itemPriceUnit}>{formatPrice(item.price)} / шт.</span>
                  </div>
                </div>

                {/* Qty controls */}
                <div className={styles.qtyControls}>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => item.qty === 1 ? removeItem(item.id) : updateQty(item.id, item.qty - 1)}
                  >
                    {item.qty === 1 ? '🗑' : '−'}
                  </button>
                  <span className={styles.qty}>{item.qty}</span>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => updateQty(item.id, item.qty + 1)}
                  >
                    +
                  </button>
                </div>

                {/* Subtotal */}
                <div className={styles.itemSubtotal}>
                  <span className={styles.itemTotal}>{formatPrice(item.price * item.qty)}</span>
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeItem(item.id)}
                    title="Удалить"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}

            <button className={styles.clearBtn} onClick={clearCart}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
              </svg>
              Очистить корзину
            </button>
          </div>

          {/* Summary */}
          <div className={styles.summary}>
            <div className={styles.summaryCard}>
              <h3 className={styles.summaryTitle}>Итог заказа</h3>

              <div className={styles.summaryLines}>
                <div className={styles.summaryLine}>
                  <span>Товары ({totalItems} шт.)</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className={styles.summaryLine}>
                  <span>Доставка</span>
                  <span className={shipping === 0 ? styles.free : ''}>
                    {shipping === 0 ? 'Бесплатно' : formatPrice(shipping)}
                  </span>
                </div>
                {shipping > 0 && (
                  <div className={styles.freeShipHint}>
                    До бесплатной доставки: {formatPrice(50000 - totalPrice)}
                  </div>
                )}
              </div>

              <div className={styles.summaryDivider} />

              <div className={styles.summaryTotal}>
                <span>Итого</span>
                <span className={styles.totalPrice}>{formatPrice(totalPrice + shipping)}</span>
              </div>

              <button
                className={styles.orderBtn}
                onClick={handleWhatsApp}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                </svg>
                Оформить через WhatsApp
              </button>

              <p className={styles.orderNote}>
                После нажатия откроется WhatsApp с деталями заказа. Менеджер подтвердит заказ и согласует доставку.
              </p>

              <div className={styles.contactLinks}>
                <a href="tel:+996700123456" className={styles.contactLink}>
                  📞 +996 700 123 456
                </a>
                <a href="https://t.me/voltex_kg" target="_blank" rel="noopener" className={styles.contactLink}>
                  ✈️ Telegram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
