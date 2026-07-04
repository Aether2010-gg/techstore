'use client';
import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import ProductCard from '../../components/ProductCard';
import { products, categories } from '../../context/products';
import styles from './page.module.css';

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('cat') || 'Все';
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');

  const filtered = useMemo(() => {
    let result = [...products];
    if (activeCategory !== 'Все') {
      result = result.filter(p => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'reviews') result.sort((a, b) => b.reviews - a.reviews);
    return result;
  }, [activeCategory, search, sortBy]);

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className="container">
          <div className={styles.headerInner}>
            <div>
              <p className="section-label">// catalog</p>
              <h1 className={`section-title`}>Каталог</h1>
            </div>
            <div className={styles.controls}>
              <div className={styles.searchWrap}>
                <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
                </svg>
                <input
                  type="text"
                  placeholder="Поиск товаров..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className={styles.search}
                />
                {search && (
                  <button className={styles.clearSearch} onClick={() => setSearch('')}>✕</button>
                )}
              </div>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className={styles.sort}
              >
                <option value="default">Сортировка</option>
                <option value="price-asc">Цена: от низкой</option>
                <option value="price-desc">Цена: от высокой</option>
                <option value="rating">По рейтингу</option>
                <option value="reviews">По отзывам</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <h3 className={styles.sidebarTitle}>Категории</h3>
              <div className={styles.categoryList}>
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`${styles.catBtn} ${activeCategory === cat ? styles.catActive : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    <span>{cat}</span>
                    <span className={styles.catCount}>
                      {cat === 'Все' ? products.length : products.filter(p => p.category === cat).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className={styles.main}>
            <div className={styles.resultsBar}>
              <span className={styles.resultsCount}>
                Найдено: <strong>{filtered.length}</strong> товаров
              </span>
              {(activeCategory !== 'Все' || search) && (
                <button
                  className={styles.resetBtn}
                  onClick={() => { setActiveCategory('Все'); setSearch(''); }}
                >
                  Сбросить фильтры ✕
                </button>
              )}
            </div>
            {filtered.length > 0 ? (
              <div className={styles.grid}>
                {filtered.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className={styles.empty}>
                <div className={styles.emptyIcon}>🔍</div>
                <h3>Ничего не найдено</h3>
                <p>Попробуйте изменить запрос или категорию</p>
                <button className="btn-primary" onClick={() => { setActiveCategory('Все'); setSearch(''); }}>
                  Сбросить фильтры
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<div style={{padding:'80px',textAlign:'center',color:'var(--text2)'}}>Загрузка...</div>}>
      <CatalogContent />
    </Suspense>
  );
}
