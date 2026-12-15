import { useState } from 'react'
import { Link } from 'react-router-dom'
import './About.scss'

const techBadges = [
  { id: 'imax', label: 'Зал IMAX', icon: 'IMAX' },
  { id: 'atmos', label: 'Объёмный звук Dolby Atmos', icon: ')))' },
  { id: 'seats', label: 'Комфортные кресла', icon: '▣' },
  { id: 'bar', label: 'Вкусный кинобар', icon: '🍿' }
]

const stats = [
  { value: '8', label: 'залов', sub: 'в кинотеатре' },
  { value: '1500+', label: 'посадочных', sub: 'мест' },
  { value: '100%', label: 'комфорт', sub: 'и качество' }
]

const reviews = [
  {
    name: 'Алина Петрова',
    avatar: '/images/avatars/alina.jpg',
    rating: 5,
    text: '«Лучший кинотеатр в городе! Отличный звук и атмосфера.»'
  },
  {
    name: 'Дмитрий Иванов',
    avatar: '/images/avatars/dmitry.jpg',
    rating: 5,
    text: '«Современный, стильный и очень комфортный кинотеатр.»'
  },
  {
    name: 'Екатерина Смирнова',
    avatar: '/images/avatars/ekaterina.jpg',
    rating: 5,
    text: '«Хожу только в CINEMAX. Всегда высокое качество!»'
  },
  {
    name: 'Артём Соколов',
    avatar: '/images/avatars/artem.jpg',
    rating: 5,
    text: '«IMAX-зал сносит крышу: картинка и бас на максимум.»'
  }
]

export default function About() {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0)

  const visibleReviews = [
    reviews[activeReviewIndex % reviews.length],
    reviews[(activeReviewIndex + 1) % reviews.length],
    reviews[(activeReviewIndex + 2) % reviews.length]
  ]

  const handlePrev = () => {
    setActiveReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  const handleNext = () => {
    setActiveReviewIndex((prev) => (prev + 1) % reviews.length)
  }

  const scrollToPhilosophy = (e) => {
    e.preventDefault()
    const target = document.getElementById('philosophy')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <main className="about">
      {/* 1. HERO */}
      <section className="about__hero">
        <div className="about__hero-bg" />
        <div className="about__hero-overlay" />

        <div className="about__container about__hero-inner">
          <div className="about__tag">
            <span className="about__tag-line" />
            <span>О КИНОТЕАТРЕ</span>
          </div>

          <h1>
            CINEMAX —
            <br />
            больше, чем <span>кино</span>
          </h1>

          <p className="about__hero-desc">
            Современный кинотеатр с премиальным уровнем комфорта, передовыми
            технологиями и атмосферой настоящего кинематографа.
          </p>

          <div className="about__hero-actions">
            <a
              href="#philosophy"
              onClick={scrollToPhilosophy}
              className="about__btn-primary"
            >
              <span className="about__play-icon">▶</span>
              <span>Узнать больше о нас</span>
            </a>

            <Link to="/schedule" className="about__btn-ghost">
              Расписание сеансов <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. НАШ КИНОТЕАТР + ТЕХНОЛОГИИ */}
      <section id="philosophy" className="about__section about__showcase">
        <div className="about__container about__showcase-grid">
          <div className="about__media-card">
            <img
              src="/images/hall-imax.jpg"
              alt="Зал IMAX в кинотеатре CINEMAX"
            />
            <div className="about__media-badge">HALL 01 • LASER 4K</div>
          </div>

          <div className="about__showcase-content">
            <div className="about__tag">
              <span className="about__tag-line" />
              <span>НАШ КИНОТЕАТР</span>
            </div>

            <h2>
              Премиальный
              <br />
              кинотеатр в городе
            </h2>

            <p>
              CINEMAX — это современный кинотеатр, где технологии встречаются с
              комфортом. Мы создаём идеальные условия для просмотра фильмов: от
              новейших блокбастеров до авторского кино.
            </p>

            <div className="about__tech-grid">
              {techBadges.map((item) => (
                <div className="about__tech-card" key={item.id}>
                  <span className="about__tech-icon">{item.icon}</span>
                  <span className="about__tech-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. В ЦИФРАХ + КИНОБАР / ФОЙЕ */}
      <section className="about__section about__stats-section">
        <div className="about__container about__stats-grid">
          <div className="about__stats-left">
            <div className="about__tag">
              <span className="about__tag-line" />
              <span>В ЦИФРАХ</span>
            </div>

            <div className="about__stats-list">
              {stats.map((stat) => (
                <div className="about__stat-item" key={stat.value}>
                  <div className="about__stat-number">{stat.value}</div>
                  <div className="about__stat-caption">
                    <strong>{stat.label}</strong>
                    <span>{stat.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about__media-card about__media-card--wide">
            <img
              src="/images/concession-bar.jpg"
              alt="Кинобар и лаунж-зона CINEMAX"
            />
            <div className="about__media-badge">LOUNGE & CONCESSION</div>
          </div>
        </div>
      </section>

      {/* 4. ОТЗЫВЫ ГОСТЕЙ */}
      <section className="about__section about__reviews">
        <div className="about__container">
          <div className="about__reviews-header">
            <div>
              <div className="about__tag">
                <span className="about__tag-line" />
                <span>ОТЗЫВЫ НАШИХ ГОСТЕЙ</span>
              </div>
              <h2>Нам доверяют</h2>
            </div>

            <div className="about__carousel-controls">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Предыдущий отзыв"
                className="about__arrow-btn"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Следующий отзыв"
                className="about__arrow-btn"
              >
                ›
              </button>
            </div>
          </div>

          <div className="about__reviews-grid">
            {visibleReviews.map((review, idx) => (
              <article
                className="about__review-card"
                key={`${review.name}-${idx}`}
              >
                <div className="about__review-top">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="about__avatar"
                  />
                  <div>
                    <h3>{review.name}</h3>
                    <div className="about__stars" aria-label="Оценка 5 из 5">
                      {'★'.repeat(review.rating)}
                    </div>
                  </div>
                </div>
                <p className="about__review-text">{review.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. КОНТАКТЫ */}
      <section className="about__section about__contacts">
        <div className="about__container about__contacts-grid">
          <div className="about__contacts-info">
            <div className="about__tag">
              <span className="about__tag-line" />
              <span>КОНТАКТЫ</span>
            </div>

            <h2>
              Мы всегда
              <br />
              на связи
            </h2>

            <p className="about__contacts-sub">
              Есть вопросы? Напишите нам или позвоните — мы поможем!
            </p>

            <ul className="about__contact-list">
              <li>
                <span className="about__contact-icon">📞</span>
                <a href="tel:+77001234567">+7 (700) 123-45-67</a>
              </li>
              <li>
                <span className="about__contact-icon">📍</span>
                <span>ул. Кинолюбителей, 1</span>
              </li>
              <li>
                <span className="about__contact-icon">✉</span>
                <a href="mailto:info@cinemax.kz">info@cinemax.kz</a>
              </li>
            </ul>

            <Link to="/contacts" className="about__btn-primary about__btn-write">
              <span>✈</span>
              <span>Написать нам</span>
              <span>✈</span>
            </Link>
          </div>

          <div className="about__map-box">
            <div className="about__map-bg" />
            <div className="about__map-pin">
              <div className="about__pin-badge">C</div>
              <div className="about__pin-card">
                <strong>CINEMAX</strong>
                <span>ул. Кинолюбителей, 1</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}