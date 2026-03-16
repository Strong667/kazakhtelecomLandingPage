import { useState } from 'react'
import ktLogo from './assets/kazakhtelecom-logo.png'
import './App.css'

function App() {
  const [lang, setLang] = useState('ru')

  const t = translations[lang]

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="page">
      <header className="kt-header">
        <div className="kt-logo">
          <img src={ktLogo} alt="Kazakhtelecom logo" />
        </div>
        <nav className="kt-nav">
          <button onClick={() => scrollTo('hero')}>{t.nav.home}</button>
          <button onClick={() => scrollTo('tariffs')}>{t.nav.tariffs}</button>
          <button onClick={() => scrollTo('benefits')}>{t.nav.benefits}</button>
          <button onClick={() => scrollTo('connect')}>{t.nav.connect}</button>
          <button onClick={() => scrollTo('contacts')}>{t.nav.contacts}</button>
        </nav>
        <div className="kt-lang">
          <button
            className={lang === 'ru' ? 'active' : ''}
            onClick={() => setLang('ru')}
          >
            RU
          </button>
          <button
            className={lang === 'kk' ? 'active' : ''}
            onClick={() => setLang('kk')}
          >
            KZ
          </button>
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
          <h2>{t.tariffs.title}</h2>
          <p className="kt-section-subtitle">{t.tariffs.subtitle}</p>
          <div className="kt-tariff-grid">
            {t.tariffs.items.map((item) => (
              <article key={item.name} className="kt-card">
                <h3>{item.name}</h3>
                <p className="kt-tariff-speed">{item.speed}</p>
                <p className="kt-tariff-price">{item.price}</p>
                <ul className="kt-list">
                  {item.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <button className="kt-primary-small">
                  {t.common.chooseTariff}
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="benefits" className="kt-section kt-benefits">
          <h2>{t.benefits.title}</h2>
          <p className="kt-section-subtitle">{t.benefits.subtitle}</p>
          <div className="kt-benefit-grid">
            {t.benefits.items.map((item) => (
              <article key={item.title} className="kt-card kt-card-ghost">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="connect" className="kt-section kt-connect">
          <h2>{t.connect.title}</h2>
          <p className="kt-section-subtitle">{t.connect.subtitle}</p>
          <form
            className="kt-form"
            onSubmit={(e) => {
              e.preventDefault()
              alert(t.connect.formSuccess)
            }}
          >
            <div className="kt-form-row">
              <label>
                {t.connect.fullName}
                <input type="text" required placeholder={t.connect.fullNamePh} />
              </label>
              <label>
                {t.connect.phone}
                <input type="tel" required placeholder="+7 7XX XXX XX XX" />
              </label>
            </div>
            <div className="kt-form-row">
              <label>
                {t.connect.address}
                <input type="text" required placeholder={t.connect.addressPh} />
              </label>
            </div>
            <div className="kt-form-row">
              <label>
                {t.connect.tariff}
                <select defaultValue="">
                  <option value="" disabled>
                    {t.connect.tariffPlaceholder}
                  </option>
                  {t.tariffs.items.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <button type="submit" className="kt-primary">
              {t.connect.submit}
            </button>
          </form>
        </section>

        <section id="contacts" className="kt-section kt-contacts">
          <h2>{t.contacts.title}</h2>
          <p className="kt-section-subtitle">{t.contacts.subtitle}</p>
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
        </section>
      </main>

      <footer className="kt-footer">
        <span>© {new Date().getFullYear()} Kazakhtelecom</span>
        <span>{t.footer}</span>
      </footer>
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
          price: '4 990 ₸ / мес',
          features: ['Интернет для семьи', 'Wi‑Fi роутер', 'Поддержка 24/7'],
        },
        {
          name: 'Комфорт',
          speed: '300 Мбит/с',
          price: '7 990 ₸ / мес',
          features: [
            'Онлайн‑обучение и кино',
            'Стабильный пинг для игр',
            'Фирменный роутер',
          ],
        },
        {
          name: 'Премиум',
          speed: '1000 Мбит/с',
          price: '11 990 ₸ / мес',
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
        {
          title: 'Надёжная сеть',
          text: 'Магистральная оптическая инфраструктура по всей стране.',
        },
        {
          title: 'Поддержка 24/7',
          text: 'Круглосуточная техническая поддержка и онлайн‑каналы связи.',
        },
        {
          title: 'Простое подключение',
          text: 'Оставьте заявку и наш специалист свяжется с вами в удобное время.',
        },
      ],
    },
    connect: {
      title: 'Оставить заявку на подключение',
      subtitle:
        'Заполните простую форму — мы перезвоним, уточним детали и предложим лучший тариф.',
      fullName: 'ФИО',
      fullNamePh: 'Иванов Иван',
      phone: 'Телефон',
      address: 'Адрес подключения',
      addressPh: 'Город, улица, дом, квартира',
      tariff: 'Тариф',
      tariffPlaceholder: 'Выберите тариф',
      submit: 'Отправить заявку',
      formSuccess: 'Спасибо! Ваша заявка отправлена.',
    },
    contacts: {
      title: 'Контакты',
      subtitle: 'Мы всегда на связи',
      phone: 'Единый колл‑центр: 160',
      email: 'Эл. почта: info@telecom.kz',
      address: 'Офисы продаж: по всей территории Казахстана',
      support: 'Онлайн‑поддержка в личном кабинете и мобильном приложении.',
      worktime: 'График работы колл‑центра: круглосуточно.',
    },
    footer: 'Оператор связи. Внешний вид и условия тарифов могут отличаться.',
    common: {
      chooseTariff: 'Выбрать тариф',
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
          price: '4 990 ₸ / ай',
          features: ['Отбасыға арналған интернет', 'Wi‑Fi роутер', 'Қолдау 24/7'],
        },
        {
          name: 'Comfort',
          speed: '300 Мбит/с',
          price: '7 990 ₸ / ай',
          features: [
            'Онлайн оқу және кино',
            'Ойындарға тұрақты пинг',
            'Фирмалық роутер',
          ],
        },
        {
          name: 'Premium',
          speed: '1000 Мбит/с',
          price: '11 990 ₸ / ай',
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
        {
          title: 'Сенімді желі',
          text: 'Ел бойынша магистралдық талшықты-интернет инфрақұрылымы.',
        },
        {
          title: 'Қолдау 24/7',
          text: 'Тәулік бойы техникалық қолдау және онлайн-арналар.',
        },
        {
          title: 'Қарапайым қосылу',
          text: 'Өтінім қалдырыңыз, маман сізге ыңғайлы уақытта хабарласады.',
        },
      ],
    },
    connect: {
      title: 'Қосылуға өтінім қалтыру',
      subtitle:
        'Қысқа форманы толтырыңыз — біз қоңырау шалып, барлық мәліметті нақтылаймыз.',
      fullName: 'Аты-жөні',
      fullNamePh: 'Иванов Иван',
      phone: 'Телефон',
      address: 'Қосылатын мекенжай',
      addressPh: 'Қала, көше, үй, пәтер',
      tariff: 'Тариф',
      tariffPlaceholder: 'Тарифті таңдаңыз',
      submit: 'Өтінімді жіберу',
      formSuccess: 'Рахмет! Өтініміңіз жіберілді.',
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
    },
    footer:
      'Байланыс операторы. Тарифтердің сыртқы түрі мен шарттары өзгеруі мүмкін.',
    common: {
      chooseTariff: 'Тарифті таңдау',
    },
  },
}

export default App
