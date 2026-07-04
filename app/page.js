import Link from 'next/link';
import ProductCard from '../components/ProductCard';
import { products } from '../context/products';
import styles from './page.module.css';

const popular = products.filter(p => ['ХИТ', 'ТОП'].includes(p.badge) || p.reviews > 400).slice(0, 4);

export default function HomePage() {
  return (
    <div className={styles.page}>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroGrid} />
          <div className={styles.heroGlow} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroLeft}>
            <div className={styles.heroBadge}>
              <span className={styles.heroBadgeDot} />
              Работаем с 2018 года
            </div>
            <h1 className={styles.heroTitle}>
              Техника<br />
              <span className={styles.heroAccent}>нового</span><br />
              поколения
            </h1>
            <p className={styles.heroText}>
              Официальные дистрибьюторы Apple, Samsung, Sony и более 50 брендов в Кыргызстане. 
              Гарантия производителя, быстрая доставка по Бишкеку.
            </p>
            <div className={styles.heroBtns}>
              <Link href="/catalog" className="btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <rect x="2" y="3" width="7" height="7"/><rect x="15" y="3" width="7" height="7"/>
                  <rect x="2" y="14" width="7" height="7"/><rect x="15" y="14" width="7" height="7"/>
                </svg>
                Весь каталог
              </Link>
              <Link href="/contacts" className="btn-secondary">
                Связаться с нами
              </Link>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>5000+</span>
                <span className={styles.statLabel}>Клиентов</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statNum}>50+</span>
                <span className={styles.statLabel}>Брендов</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statNum}>6 лет</span>
                <span className={styles.statLabel}>На рынке</span>
              </div>
            </div>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.heroCard}>
              <div className={styles.heroCardInner}>
                <div className={styles.heroEmoji}>💻</div>
                <div className={styles.heroCardText}>
                  <span className={styles.heroCardBrand}>APPLE</span>
                  <span className={styles.heroCardName}>MacBook Pro M3</span>
                  <span className={styles.heroCardPrice}>149 990 сом</span>
                </div>
              </div>
              <div className={styles.heroCardBadge}>ПОПУЛЯРНОЕ</div>
            </div>
            <div className={styles.heroFloatBadge1}>
              <span>🛡️</span> Гарантия 1 год
            </div>
            <div className={styles.heroFloatBadge2}>
              <span>🚀</span> Доставка по Бишкеку
            </div>
          </div>
        </div>

        <div className={styles.heroScroll}>
          <div className={styles.heroScrollLine} />
          <span>Скролл</span>
          <div className={styles.heroScrollLine} />
        </div>
      </section>

      {/* FEATURES */}
      <section className={styles.features}>
        <div className="container">
          <div className={styles.featGrid}>
            {[
              { icon: '✓', title: 'Официальная гарантия', desc: 'Только оригинальные товары от официальных дистрибьюторов' },
              { icon: '⚡', title: 'Быстрая доставка', desc: 'Доставка по Бишкеку в день заказа, по Кыргызстану за 1-3 дня' },
              { icon: '↩', title: 'Возврат 14 дней', desc: 'Без вопросов вернём или обменяем товар в течение 14 дней' },
              { icon: '💬', title: 'Поддержка 24/7', desc: 'Консультируем по WhatsApp и Telegram круглосуточно' },
            ].map((f, i) => (
              <div key={i} className={styles.featItem}>
                <div className={styles.featIcon}>{f.icon}</div>
                <div>
                  <h3 className={styles.featTitle}>{f.title}</h3>
                  <p className={styles.featDesc}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR PRODUCTS */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <p className="section-label">// popular_items</p>
              <h2 className="section-title">Популярные<br />товары</h2>
            </div>
            <Link href="/catalog" className={`btn-secondary ${styles.seeAll}`}>
              Все товары →
            </Link>
          </div>
          <div className={styles.productsGrid}>
            {popular.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className={styles.about}>
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutLeft}>
              <p className="section-label">// about_us</p>
              <h2 className={`section-title ${styles.aboutTitle}`}>
                О компании<br />VOLTEX
              </h2>
              <div className={styles.aboutLine} />
            </div>
            <div className={styles.aboutRight}>
              <div className={styles.aboutText}>
                <p>
                  <strong>VOLTEX</strong> — ведущий интернет-магазин электроники и техники в Кыргызстане, 
                  основанный в 2018 году командой технических энтузиастов. Мы начинали с небольшого 
                  шоурума в центре Бишкека, а сегодня являемся официальными дистрибьюторами 
                  более 50 мировых брендов.
                </p>
                <p>
                  Наша миссия проста: сделать передовые технологии доступными для каждого жителя 
                  Кыргызстана. Мы не просто продаём гаджеты — мы помогаем людям находить технику, 
                  которая изменит их жизнь к лучшему.
                </p>
                <p>
                  За 6 лет работы мы обслужили более <strong>5000 клиентов</strong>, создали 
                  команду из 30 специалистов и открыли 2 шоурума в Бишкеке. Каждый товар 
                  в нашем ассортименте проходит строгий контроль качества.
                </p>
              </div>
              <div className={styles.aboutBrands}>
                {['Apple', 'Samsung', 'Sony', 'ASUS', 'DJI', 'Bose'].map(b => (
                  <span key={b} className={styles.brandTag}>{b}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaInner}>
            <div className={styles.ctaGlow} />
            <h2 className={styles.ctaTitle}>Готовы к покупке?</h2>
            <p className={styles.ctaText}>
              Оформите заказ онлайн и получите бесплатную доставку по Бишкеку
            </p>
            <div className={styles.ctaBtns}>
              <Link href="/catalog" className="btn-primary">
                Перейти в каталог
              </Link>
              <a href="https://wa.me/996700123456" target="_blank" rel="noopener" className="btn-secondary">
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
