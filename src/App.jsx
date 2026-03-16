import { useEffect, useState } from 'react'
import ktLogo from './assets/kazakhtelecom-logo.png'
import ktLogoScrolled from './assets/kazakhtelecom-logo-scrolled.png'
import './App.css'

function App() {
  const [lang, setLang] = useState('ru')
  const [headerScrolled, setHeaderScrolled] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [logoSrc, setLogoSrc] = useState(null)
  const [logoSrcScrolled, setLogoSrcScrolled] = useState(null)

  const t = translations[lang]

  useEffect(() => {
    const onScroll = () => {
      setHeaderScrolled(window.scrollY > 0)
      setShowScrollTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    let cancelled = false

    const img = new Image()
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth || img.width
        canvas.height = img.naturalHeight || img.height

        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        if (!ctx) return

        ctx.drawImage(img, 0, 0)
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const data = imageData.data

        // Делает "почти чёрный" фон прозрачным (у текущего PNG чёрный фон зашит в пиксели).
        const threshold = 22
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i]
          const g = data[i + 1]
          const b = data[i + 2]
          if (r <= threshold && g <= threshold && b <= threshold) {
            data[i + 3] = 0
          }
        }

        ctx.putImageData(imageData, 0, 0)
        const url = canvas.toDataURL('image/png')
        if (!cancelled) setLogoSrc(url)
      } catch {
        // Если canvas недоступен/ошибка чтения, просто оставляем исходный логотип.
      }
    }

    img.src = ktLogo

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    const img = new Image()
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth || img.width
        canvas.height = img.naturalHeight || img.height
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        if (!ctx) return
        ctx.drawImage(img, 0, 0)
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const data = imageData.data
        const threshold = 22
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i]
          const g = data[i + 1]
          const b = data[i + 2]
          if (r <= threshold && g <= threshold && b <= threshold) {
            data[i + 3] = 0
          }
        }
        ctx.putImageData(imageData, 0, 0)
        if (!cancelled) setLogoSrcScrolled(canvas.toDataURL('image/png'))
      } catch {}
    }
    img.src = ktLogoScrolled
    return () => { cancelled = true }
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="page">
      <header className={`kt-header ${headerScrolled ? 'kt-header--scrolled' : ''}`}>
        <div className="kt-logo">
          <img
            src={headerScrolled ? (logoSrcScrolled || ktLogoScrolled) : logoSrc || ktLogo}
            alt="Kazakhtelecom logo"
          />
        </div>
        <nav className="kt-nav">
          <button onClick={() => scrollTo('hero')}>{t.nav.home}</button>
          <button onClick={() => scrollTo('tariffs')}>{t.nav.tariffs}</button>
          <button onClick={() => scrollTo('benefits')}>{t.nav.benefits}</button>
          <button onClick={() => scrollTo('connect')}>{t.nav.connect}</button>
          <button onClick={() => scrollTo('contacts')}>{t.nav.contacts}</button>
        </nav>
        <div className="kt-controls">
          <div className="kt-lang">
            <button
              type="button"
              className={lang === 'ru' ? 'active' : ''}
              onClick={() => setLang('ru')}
            >
              RU
            </button>
            <button
              type="button"
              className={lang === 'kk' ? 'active' : ''}
              onClick={() => setLang('kk')}
            >
              KZ
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="hero" className="kt-section kt-hero">
          <div className="kt-hero-text">
            <h1>{t.hero.title}</h1>
            <p>{t.hero.subtitle}</p>
            <div className="kt-hero-actions">
              <button
                className="kt-primary"
                onClick={() => scrollTo('connect')}
              >
                {t.hero.primaryCta}
              </button>
              <button
                className="kt-secondary"
                onClick={() => scrollTo('tariffs')}
              >
                {t.hero.secondaryCta}
              </button>
            </div>
          </div>
          <div className="kt-hero-card">
            <div className="kt-hero-speed">{t.hero.speed}</div>
            <div className="kt-hero-label">{t.hero.speedLabel}</div>
          </div>
        </section>

        <section id="tariffs" className="kt-section kt-tariffs">
          <div className="kt-tariffs-bg" aria-hidden="true">
            <span className="kt-tariffs-bg__ball kt-tariffs-bg__ball--1" />
            <span className="kt-tariffs-bg__ball kt-tariffs-bg__ball--2" />
            <span className="kt-tariffs-bg__ball kt-tariffs-bg__ball--3" />
            <span className="kt-tariffs-bg__line kt-tariffs-bg__line--1" />
            <span className="kt-tariffs-bg__line kt-tariffs-bg__line--2" />
            <span className="kt-tariffs-bg__cube kt-tariffs-bg__cube--1" />
            <span className="kt-tariffs-bg__cube kt-tariffs-bg__cube--2" />
          </div>
          <div className="kt-tariffs-inner">
          <h2>{t.tariffs.title}</h2>
          <p className="kt-section-subtitle">{t.tariffs.subtitle}</p>
          <div className="kt-tariff-grid">
            {t.tariffs.items.map((item, index) => (
              <article
                key={item.name}
                className={`kt-tariff-card ${index === 1 ? 'kt-tariff-card--featured' : ''}`}
              >
                <div className="kt-tariff-banner">
                  ★ {t.common.discountBanner}
                </div>
                <div className="kt-tariff-card-body">
                  <h3 className="kt-tariff-title">{item.name}</h3>
                  <ul className="kt-tariff-list">
                    {item.features.map((f) => (
                      <li key={f}><span className="kt-tariff-icon">📶</span>{f}</li>
                    ))}
                  </ul>
                  <a href="#connect" className="kt-tariff-more">{t.common.moreDetails}</a>
                  <div className="kt-tariff-price-block">
                    <span className="kt-tariff-price-main">{item.price}</span>
                    <span className="kt-tariff-price-period">{item.pricePeriod}</span>
                    {item.priceAfter && (
                      <p className="kt-tariff-price-after">{item.priceAfter}</p>
                    )}
                  </div>
                  <button type="button" className="kt-tariff-cta">
                    {t.common.connectTariff}
                  </button>
                </div>
              </article>
            ))}
          </div>
          </div>
        </section>

        <section id="benefits" className="kt-section kt-benefits">
          <div className="kt-benefits-back" aria-hidden="true">
            <img src="/advantages2.png" alt="" className="kt-benefits-back__left" />
            <img src="/advantages.png" alt="" className="kt-benefits-back__right" />
          </div>
          <div className="kt-benefits-front">
            <h2>{t.benefits.title}</h2>
            <p className="kt-section-subtitle">{t.benefits.subtitle}</p>
            <div className="kt-benefit-grid">
              {t.benefits.items.map((item) => (
                <article key={item.title} className="kt-card kt-card-ghost">
                  <span className="kt-benefit-icon" aria-hidden="true">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="connect" className="kt-section kt-connect">
          <div className="kt-connect-bg" aria-hidden="true">
            <span className="kt-connect-bg__circle kt-connect-bg__circle--1" />
            <span className="kt-connect-bg__circle kt-connect-bg__circle--2" />
            <span className="kt-connect-bg__diamond kt-connect-bg__diamond--1" />
            <span className="kt-connect-bg__diamond kt-connect-bg__diamond--2" />
            <span className="kt-connect-bg__square kt-connect-bg__square--1" />
            <span className="kt-connect-bg__square kt-connect-bg__square--2" />
          </div>
          <div className="kt-connect-inner">
          <h2>{t.connect.title}</h2>
          <div className="kt-connect-flow">
            {t.connect.steps.map((text, index) => (
              <span key={text} className="kt-connect-flow-step">
                <div className="kt-connect-flow-item">
                  <div className="kt-connect-flow-icon">{t.connect.stepIcons[index]}</div>
                  <p className="kt-connect-flow-text">{text}</p>
                </div>
                {index < t.connect.steps.length - 1 && (
                  <div className="kt-connect-flow-arrow">→</div>
                )}
              </span>
            ))}
          </div>
          </div>
        </section>

        <section id="contacts" className="kt-section kt-contacts">
          <div className="kt-contacts-bg" aria-hidden="true">
            <span className="kt-contacts-bg__circle kt-contacts-bg__circle--1" />
            <span className="kt-contacts-bg__circle kt-contacts-bg__circle--2" />
            <span className="kt-contacts-bg__circle kt-contacts-bg__circle--3" />
            <span className="kt-contacts-bg__diamond kt-contacts-bg__diamond--1" />
            <span className="kt-contacts-bg__diamond kt-contacts-bg__diamond--2" />
            <span className="kt-contacts-bg__icon kt-contacts-bg__icon--1">📞</span>
            <span className="kt-contacts-bg__icon kt-contacts-bg__icon--2">📶</span>
            <span className="kt-contacts-bg__icon kt-contacts-bg__icon--3">✆</span>
          </div>
          <div className="kt-contacts-layout">
            <div className="kt-contacts-image">
              <img src="/manager.jpg" alt="" />
            </div>
            <div className="kt-contacts-content">
              <h2>{t.contacts.title}</h2>
              <p className="kt-section-subtitle">{t.contacts.subtitle}</p>
              <div className="kt-contacts-cta">
                <p className="kt-contacts-cta-text">{t.contacts.cta}</p>
                <form
                  className="kt-contacts-form"
                  onSubmit={(e) => {
                    e.preventDefault()
                    alert(t.connect.formSuccess)
                  }}
                >
                  <input
                    type="tel"
                    required
                    placeholder={t.contacts.ctaPlaceholder}
                  />
                  <button type="submit" className="kt-contacts-btn">
                    {t.contacts.ctaButton}
                  </button>
                </form>
              </div>
              <div className="kt-contact-grid">
                <div>
                  <p>{t.contacts.phone}</p>
                  <p>{t.contacts.email}</p>
                  <p>{t.contacts.address}</p>
                </div>
                <div className="kt-contact-extra">
                  <p>{t.contacts.support}</p>
                  <p>{t.contacts.worktime}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="kt-footer">
        <span>© {new Date().getFullYear()} Kazakhtelecom</span>
        <span>{t.footer}</span>
      </footer>

      <button
        type="button"
        className={`kt-scroll-top ${showScrollTop ? 'kt-scroll-top--visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Наверх"
      >
        ↑
      </button>
    </div>
  )
}

const translations = {
  ru: {
    nav: {
      home: 'Главная',
      tariffs: 'Тарифы',
      benefits: 'Преимущества',
      connect: 'Подключение',
      contacts: 'Контакты',
    },
    hero: {
      title: 'Высокоскоростной интернет от Казахтелеком',
      subtitle:
        'Надёжное подключение для дома и бизнеса по всей территории Казахстана.',
      primaryCta: 'Подключить интернет',
      secondaryCta: 'Смотреть тарифы',
      speed: 'до 1000 Мбит/с',
      speedLabel: 'Оптика в вашу квартиру',
    },
    tariffs: {
      title: 'Тарифы',
      subtitle: 'Выберите решение под ваши задачи',
      items: [
        {
          name: 'Старт',
          speed: '100 Мбит/с',
          price: '4 990 ₸',
          pricePeriod: '/ 30 дней',
          priceAfter: 'с 7-го месяца — 5 990 ₸/30 дней',
          features: ['Интернет для семьи', 'Wi‑Fi роутер', 'Поддержка 24/7'],
        },
        {
          name: 'Комфорт',
          speed: '300 Мбит/с',
          price: '7 990 ₸',
          pricePeriod: '/ 30 дней',
          priceAfter: 'с 7-го месяца — 8 990 ₸/30 дней',
          features: [
            'Онлайн‑обучение и кино',
            'Стабильный пинг для игр',
            'Фирменный роутер',
          ],
        },
        {
          name: 'Премиум',
          speed: '1000 Мбит/с',
          price: '11 990 ₸',
          pricePeriod: '/ 30 дней',
          priceAfter: 'с 7-го месяца — 12 990 ₸/30 дней',
          features: [
            'Максимальная скорость',
            'Приоритетная поддержка',
            'Подходит для умного дома',
          ],
        },
      ],
    },
    benefits: {
      title: 'Почему Казахтелеком',
      subtitle: 'Ключевые преимущества для наших абонентов',
      items: [
        { title: 'Быстрое подключение', text: 'Оставьте заявку — специалист подключит в удобное время.', icon: '⚡' },
        { title: 'Выгодные тарифы', text: 'Выберите подходящий тариф под свой бюджет.', icon: '💰' },
        { title: 'Роутер', text: 'Современное оборудование для стабильного Wi‑Fi.', icon: '📶' },
        { title: 'Дополнительные цифровые сервисы', text: 'Доступные нашим клиентам: онлайн-кино, ТВ, умный дом.', icon: '📺' },
        { title: 'Техническая поддержка абонентов', text: 'Круглосуточная помощь по телефону и в личном кабинете.', icon: '🎧' },
        { title: 'Мобильная связь', text: 'Телефония и мобильный интернет от одного оператора.', icon: '📱' },
      ],
    },
    connect: {
      title: 'Подключение',
      fullName: 'ФИО',
      fullNamePh: 'Иванов Иван',
      phone: 'Телефон',
      address: 'Адрес подключения',
      addressPh: 'Город, улица, дом, квартира',
      tariff: 'Тариф',
      tariffPlaceholder: 'Выберите тариф',
      submit: 'Отправить заявку',
      formSuccess: 'Спасибо! Ваша заявка отправлена.',
      stepIcons: ['📧', '📞', '📶', '🚐'],
      steps: [
        'Вы оставляете заявку на сайте',
        'Наш специалист связывается с вами',
        'Подбираем вам подходящий тариф',
        'К вам выезжает техник для подключения',
      ],
    },
    contacts: {
      title: 'Контакты',
      subtitle: 'Мы всегда на связи',
      phone: 'Единый колл‑центр: 160',
      email: 'Эл. почта: info@telecom.kz',
      address: 'Офисы продаж: по всей территории Казахстана',
      support: 'Онлайн‑поддержка в личном кабинете и мобильном приложении.',
      worktime: 'График работы колл‑центра: круглосуточно.',
      cta: 'Остались вопросы? Задайте их нашему консультанту прямо сейчас.',
      ctaPlaceholder: 'Ваш телефон...',
      ctaButton: 'Получить быструю консультацию',
    },
    footer: 'Оператор связи. Внешний вид и условия тарифов могут отличаться.',
    common: {
      chooseTariff: 'Выбрать тариф',
      discountBanner: 'Скидка на 6 месяцев',
      moreDetails: 'Подробнее о тарифе',
      connectTariff: 'Подключить тариф',
    },
  },
  kk: {
    nav: {
      home: 'Басты бет',
      tariffs: 'Тарифтер',
      benefits: 'Артықшылықтар',
      connect: 'Қосылу',
      contacts: 'Байланыс',
    },
    hero: {
      title: 'Kazakhtelecom-нан жылдам интернет',
      subtitle:
        'Қазақстан бойынша үй мен бизнеске арналған сенімді байланыс.',
      primaryCta: 'Интернетке қосылу',
      secondaryCta: 'Тарифтерді көру',
      speed: '1000 Мбит/с дейін',
      speedLabel: 'Пәтеріңізге дейін оптика',
    },
    tariffs: {
      title: 'Тарифтер',
      subtitle: 'Сіздің қажеттіліктеріңізге сай шешім',
      items: [
        {
          name: 'Start',
          speed: '100 Мбит/с',
          price: '4 990 ₸',
          pricePeriod: '/ 30 күн',
          priceAfter: '7-айдан бастап — 5 990 ₸/30 күн',
          features: ['Отбасыға арналған интернет', 'Wi‑Fi роутер', 'Қолдау 24/7'],
        },
        {
          name: 'Comfort',
          speed: '300 Мбит/с',
          price: '7 990 ₸',
          pricePeriod: '/ 30 күн',
          priceAfter: '7-айдан бастап — 8 990 ₸/30 күн',
          features: [
            'Онлайн оқу және кино',
            'Ойындарға тұрақты пинг',
            'Фирмалық роутер',
          ],
        },
        {
          name: 'Premium',
          speed: '1000 Мбит/с',
          price: '11 990 ₸',
          pricePeriod: '/ 30 күн',
          priceAfter: '7-айдан бастап — 12 990 ₸/30 күн',
          features: [
            'Максималды жылдамдық',
            'Бірінші кезектегі қолдау',
            'Ақылды үйге ыңғайлы',
          ],
        },
      ],
    },
    benefits: {
      title: 'Неліктен Kazakhtelecom',
      subtitle: 'Абоненттер үшін негізгі артықшылықтар',
      items: [
        { title: 'Жылдам қосылу', text: 'Өтінім қалдырыңыз — маман ыңғайлы уақытта қосылады.', icon: '⚡' },
        { title: 'Тұрарлық тарифтер', text: 'Бюджетіңізге сәйкес тарифті таңдаңыз.', icon: '💰' },
        { title: 'Роутер', text: 'Тұрақты Wi‑Fi үшін заманауи жабдық.', icon: '📶' },
        { title: 'Қосымша сандық қызметтер', text: 'Клиенттерге қолжетім: онлайн-кино, ТВ, ақылды үй.', icon: '📺' },
        { title: 'Абоненттерге техникалық қолдау', text: 'Телефон және жеке кабинетте тәулік бойы көмек.', icon: '🎧' },
        { title: 'Ұялы байланыс', text: 'Телефония және мобильді интернет бір оператордан.', icon: '📱' },
      ],
    },
    connect: {
      title: 'Қосылу',
      fullName: 'Аты-жөні',
      fullNamePh: 'Иванов Иван',
      phone: 'Телефон',
      address: 'Қосылатын мекенжай',
      addressPh: 'Қала, көше, үй, пәтер',
      tariff: 'Тариф',
      tariffPlaceholder: 'Тарифті таңдаңыз',
      submit: 'Өтінімді жіберу',
      formSuccess: 'Рахмет! Өтініміңіз жіберілді.',
      stepIcons: ['📧', '📞', '📶', '🚐'],
      steps: [
        'Сайтта өтінім қалдырасыз',
        'Мамандар сізбен байланысады',
        'Сізге ыңғайлы тарифті таңдаймыз',
        'Қосуға техник келеді',
      ],
    },
    contacts: {
      title: 'Байланыс',
      subtitle: 'Біз әрдайым байланыстамыз',
      phone: 'Бірыңғай call-орталық: 160',
      email: 'Эл. пошта: info@telecom.kz',
      address: 'Сату кеңселері: Қазақстанның барлық өңірлерінде',
      support:
        'Жеке кабинет пен мобильді қосымшада онлайн-қолдау қолжетімді.',
      worktime: 'Call-орталық жұмысы: тәулік бойы.',
      cta: 'Сұрақтарыңыз қалды ма? Қазір кеңесшіге жазыңыз.',
      ctaPlaceholder: 'Сіздің телефон нөміріңіз...',
      ctaButton: 'Жылдам кеңес алу',
    },
    footer:
      'Байланыс операторы. Тарифтердің сыртқы түрі мен шарттары өзгеруі мүмкін.',
    common: {
      chooseTariff: 'Тарифті таңдау',
      discountBanner: '6 айға жеңілдік',
      moreDetails: 'Тариф туралы толығырақ',
      connectTariff: 'Тарифті қосу',
    },
  },
}

export default App
