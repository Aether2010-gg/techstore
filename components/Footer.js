import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span>⚡</span>
            <span className={styles.logoText}>VOLTEX</span>
          </div>
          <p className={styles.tagline}>
            Лучшая техника<br />по честным ценам
          </p>
          <div className={styles.social}>
            <a href="https://wa.me/996700123456" target="_blank" rel="noopener" className={styles.socialLink}>WhatsApp</a>
            <a href="https://t.me/voltex_kg" target="_blank" rel="noopener" className={styles.socialLink}>Telegram</a>
            <a href="https://instagram.com/voltex_kg" target="_blank" rel="noopener" className={styles.socialLink}>Instagram</a>
          </div>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Навигация</h4>
          <Link href="/" className={styles.link}>Главная</Link>
          <Link href="/catalog" className={styles.link}>Каталог</Link>
          <Link href="/cart" className={styles.link}>Корзина</Link>
          <Link href="/contacts" className={styles.link}>Контакты</Link>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Категории</h4>
          <Link href="/catalog?cat=Ноутбуки" className={styles.link}>Ноутбуки</Link>
          <Link href="/catalog?cat=Смартфоны" className={styles.link}>Смартфоны</Link>
          <Link href="/catalog?cat=Наушники" className={styles.link}>Наушники</Link>
          <Link href="/catalog?cat=Планшеты" className={styles.link}>Планшеты</Link>
          <Link href="/catalog?cat=Телевизоры" className={styles.link}>Телевизоры</Link>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Контакты</h4>
          <span className={styles.link}>ул. Чуй 123, Бишкек</span>
          <a href="tel:+996700123456" className={styles.link}>+996 700 123 456</a>
          <a href="mailto:info@voltex.kg" className={styles.link}>info@voltex.kg</a>
          <span className={styles.hours}>Пн–Сб: 09:00–20:00</span>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <span>© 2024 VOLTEX. Все права защищены.</span>
            <span className={styles.made}>Бишкек, Кыргызстан</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
