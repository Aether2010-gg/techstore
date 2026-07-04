import styles from './page.module.css';

export const metadata = {
  title: 'Контакты — VOLTEX',
};

export default function ContactsPage() {
  return (
    <div className={styles.page}>

      {/* Header */}
      <div className={styles.header}>
        <div className="container">
          <p className="section-label">// contacts</p>
          <h1 className="section-title">Свяжитесь<br />с нами</h1>
          <p className={styles.headerText}>
            Мы готовы помочь с выбором техники, оформлением заказа и любыми вопросами.
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>

          {/* Contact cards */}
          <div className={styles.contactsGrid}>
            {[
              {
                icon: '📍',
                title: 'Адрес',
                lines: ['ул. Чуй 123, Бишкек', 'Кыргызстан, 720001'],
                hint: 'ТЦ Бета Сторес, 2 этаж',
                link: 'https://maps.google.com',
                linkText: 'Показать на карте',
              },
              {
                icon: '📞',
                title: 'Телефон',
                lines: ['+996 700 123 456', '+996 555 987 654'],
                hint: 'Звонки пн–сб: 09:00–20:00',
                link: 'tel:+996700123456',
                linkText: 'Позвонить сейчас',
              },
              {
                icon: '✉️',
                title: 'Email',
                lines: ['info@voltex.kg', 'support@voltex.kg'],
                hint: 'Ответим в течение 2 часов',
                link: 'mailto:info@voltex.kg',
                linkText: 'Написать письмо',
              },
              {
                icon: '🕐',
                title: 'Режим работы',
                lines: ['Пн – Пт: 09:00 – 20:00', 'Суббота: 10:00 – 18:00'],
                hint: 'Воскресенье: выходной',
                link: null,
                linkText: null,
              },
            ].map((c, i) => (
              <div key={i} className={styles.contactCard}>
                <div className={styles.cardIcon}>{c.icon}</div>
                <div>
                  <h3 className={styles.cardTitle}>{c.title}</h3>
                  {c.lines.map((l, j) => (
                    <p key={j} className={styles.cardLine}>{l}</p>
                  ))}
                  <p className={styles.cardHint}>{c.hint}</p>
                  {c.link && (
                    <a href={c.link} target={c.link.startsWith('http') ? '_blank' : undefined}
                      rel="noopener" className={styles.cardLink}>
                      {c.linkText} →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Messengers + Map */}
          <div className={styles.right}>
            {/* Messengers */}
            <div className={styles.messengersCard}>
              <h3 className={styles.messengersTitle}>Мессенджеры</h3>
              <p className={styles.messengersText}>
                Самый быстрый способ получить ответ — написать нам в мессенджер. Отвечаем в течение нескольких минут.
              </p>
              <div className={styles.messengers}>
                <a
                  href="https://wa.me/996700123456?text=Здравствуйте! Хочу узнать о товарах."
                  target="_blank"
                  rel="noopener"
                  className={`${styles.messengerBtn} ${styles.whatsapp}`}
                >
                  <span className={styles.messengerIcon}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.49"/>
                    </svg>
                  </span>
                  <div>
                    <span className={styles.messengerName}>WhatsApp</span>
                    <span className={styles.messengerSub}>Быстрый ответ</span>
                  </div>
                </a>

                <a
                  href="https://t.me/voltex_kg"
                  target="_blank"
                  rel="noopener"
                  className={`${styles.messengerBtn} ${styles.telegram}`}
                >
                  <span className={styles.messengerIcon}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.48 13.695l-2.95-.924c-.642-.204-.657-.642.136-.954l11.57-4.461c.534-.194 1.003.131.658 1.865z"/>
                    </svg>
                  </span>
                  <div>
                    <span className={styles.messengerName}>Telegram</span>
                    <span className={styles.messengerSub}>@voltex_kg</span>
                  </div>
                </a>

                <a
                  href="https://instagram.com/voltex_kg"
                  target="_blank"
                  rel="noopener"
                  className={`${styles.messengerBtn} ${styles.instagram}`}
                >
                  <span className={styles.messengerIcon}>📸</span>
                  <div>
                    <span className={styles.messengerName}>Instagram</span>
                    <span className={styles.messengerSub}>@voltex_kg</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Map placeholder */}
            <div className={styles.mapCard}>
              <div className={styles.mapPlaceholder}>
                <div className={styles.mapPin}>📍</div>
                <div className={styles.mapText}>
                  <strong>VOLTEX</strong>
                  <span>ул. Чуй 123, ТЦ Бета Сторес, 2 этаж</span>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Бишкек+ул.Чуй+123"
                target="_blank"
                rel="noopener"
                className={styles.mapLink}
              >
                Открыть в Google Maps →
              </a>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className={styles.faq}>
          <p className="section-label">// faq</p>
          <h2 className={`section-title ${styles.faqTitle}`}>Частые вопросы</h2>
          <div className={styles.faqGrid}>
            {[
              {
                q: 'Как оформить заказ?',
                a: 'Добавьте товары в корзину и нажмите "Оформить через WhatsApp". Наш менеджер свяжется с вами для подтверждения и согласования доставки.',
              },
              {
                q: 'Какие способы оплаты?',
                a: 'Принимаем наличные, перевод на Mbank/Optima Bank, а также оплату картой при получении. Рассрочка от 0% через партнёрские банки.',
              },
              {
                q: 'Доставка по Бишкеку?',
                a: 'Бесплатная доставка при заказе от 50 000 сом. При меньшей сумме — 200 сом. Доставка в день заказа при оформлении до 14:00.',
              },
              {
                q: 'Гарантия на товары?',
                a: 'Все товары имеют официальную гарантию производителя от 1 до 2 лет. Мы являемся авторизованными дилерами всех представленных брендов.',
              },
            ].map((item, i) => (
              <div key={i} className={styles.faqItem}>
                <h4 className={styles.faqQ}>{item.q}</h4>
                <p className={styles.faqA}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
