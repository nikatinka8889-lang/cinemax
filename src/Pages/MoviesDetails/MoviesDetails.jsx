import { useState, useMemo, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { movies } from '../../data/movies'
import './MoviesDetails.scss'

const FALLBACK_BACKDROP =
  'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1600&q=80'

const FALLBACK_POSTER =
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=900&q=80'

const FALLBACK_AVATAR =
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'

const CINEMAS = [
  {
    id: 'mega-alma',
    name: 'CINEMAX Mega Alma-Ata',
    address: 'ул. Розыбакиева, 247А',
    features: 'IMAX • Dolby Atmos • VIP',
    sessions: [
      { format: 'IMAX 3D', hall: 'Зал 1 IMAX', price: 2800, times: ['14:20', '17:30', '20:45'] },
      { format: 'Dolby Atmos', hall: 'Зал 2 Atmos', price: 2400, times: ['15:00', '18:40', '21:50'] },
      { format: 'VIP', hall: 'Зал 3 VIP', price: 4500, times: ['19:00', '22:15'] }
    ]
  },
  {
    id: 'dostyk-plaza',
    name: 'CINEMAX Dostyk Plaza',
    address: 'мкр. Самал-2, 111',
    features: 'Laser 4K • Dolby Atmos',
    sessions: [
      { format: 'Dolby Atmos', hall: 'Зал 1 Premier', price: 2600, times: ['13:15', '16:10', '19:20', '22:30'] },
      { format: '2D Laser', hall: 'Зал 4 Comfort', price: 2100, times: ['14:50', '18:00', '21:10'] }
    ]
  },
  {
    id: 'esentai-mall',
    name: 'CINEMAX Esentai Mall',
    address: 'пр. Аль-Фараби, 77/8',
    features: 'IMAX • Deluxe • Lounge',
    sessions: [
      { format: 'IMAX 3D', hall: 'Зал 1 IMAX', price: 3200, times: ['15:30', '18:45', '22:00'] },
      { format: 'VIP', hall: 'Зал 2 Deluxe', price: 5200, times: ['17:00', '20:15', '23:10'] }
    ]
  }
]

const DATES = [
  { id: '15-dec', label: 'Вт, 15 дек', tag: 'Сегодня' },
  { id: '16-dec', label: 'Ср, 16 дек', tag: 'Завтра' },
  { id: '17-dec', label: 'Чт, 17 дек', tag: '' },
  { id: '18-dec', label: 'Пт, 18 дек', tag: '' },
  { id: '19-dec', label: 'Сб, 19 дек', tag: 'Выходной' },
  { id: '20-dec', label: 'Вс, 20 дек', tag: 'Выходной' },
  { id: '21-dec', label: 'Пн, 21 дек', tag: '' },
  { id: '22-dec', label: 'Вт, 22 дек', tag: '' },
  { id: '23-dec', label: 'Ср, 23 дек', tag: '' },
  { id: '24-dec', label: 'Чт, 24 дек', tag: '' }
]

const HALL_LAYOUT = [
  { row: 1, left: [3, 4], center: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], right: [15, 16] },
  { row: 2, left: [2, 3, 4], center: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], right: [15, 16, 17] },
  { row: 3, left: [1, 2, 3, 4], center: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], right: [15, 16, 17, 18] },
  { row: 4, left: [1, 2, 3, 4], center: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], right: [15, 16, 17, 18] },
  { row: 5, left: [1, 2, 3, 4], center: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], right: [15, 16, 17, 18, 19] },
  { row: 6, left: [1, 2, 3, 4], center: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], right: [15, 16, 17, 18, 19] },
  { row: 7, left: [1, 2, 3, 4], center: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], right: [15, 16, 17, 18, 19] },
  { row: 8, left: [1, 2, 3, 4], center: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], right: [15, 16, 17, 18, 19] },
  { row: 9, left: [1, 2, 3, 4], center: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], right: [15, 16, 17, 18] },
  { row: 10, left: [1, 2, 3, 4], center: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], right: [15, 16, 17, 18] },
  { row: 11, left: [2, 3, 4], center: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], right: [15, 16, 17] },
  { row: 12, isVipRow: true, sofas: ['1-2', '3-4', '5-6', '7-8', '9-10', '11-12'] }
]

const OCCUPIED_SEATS = [
  '2-8', '2-9', '4-10', '4-11', '6-6', '6-7',
  '8-15', '8-16', '9-9', '9-10', '10-12'
]

function SafeImg({ src, fallback = FALLBACK_POSTER, alt, className = '', style }) {
  const [currentSrc, setCurrentSrc] = useState(src || fallback)

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (currentSrc !== fallback) {
          setCurrentSrc(fallback)
        }
      }}
    />
  )
}

export default function MovieDetails() {
  const { id } = useParams()
  const movie = movies.find((item) => item.id === Number(id)) || movies[0]

  // Выбор кинотеатра
  const [selectedCinema, setSelectedCinema] = useState(CINEMAS[0])

  // Слайдер дат: сколько карточек видно на экране и текущий сдвиг
  const [visibleDatesCount, setVisibleDatesCount] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth <= 680 ? 3 : 5
  )
  const [dateOffset, setDateOffset] = useState(0)
  const [selectedDate, setSelectedDate] = useState(DATES[0])

  const [selectedSession, setSelectedSession] = useState({
    format: CINEMAS[0].sessions[0].format,
    hall: CINEMAS[0].sessions[0].hall,
    time: CINEMAS[0].sessions[0].times[1] || CINEMAS[0].sessions[0].times[0],
    price: CINEMAS[0].sessions[0].price
  })

  const [selectedSeats, setSelectedSeats] = useState(['7-12', '7-13', '7-14'])
  const [withCombo, setWithCombo] = useState(false)
  const [checkoutSuccess, setCheckoutSuccess] = useState(false)
  const [trailerOpen, setTrailerOpen] = useState(false)

  // Адаптивное количество видимых дат при изменении ширины окна
  useEffect(() => {
    function handleResize() {
      const count = window.innerWidth <= 680 ? 3 : 5
      setVisibleDatesCount(count)
      setDateOffset((prev) => Math.min(prev, Math.max(0, DATES.length - count)))
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const maxOffset = Math.max(0, DATES.length - visibleDatesCount)
  const visibleDates = DATES.slice(dateOffset, dateOffset + visibleDatesCount)

  function handlePrevDates() {
    setDateOffset((prev) => Math.max(0, prev - 1))
  }

  function handleNextDates() {
    setDateOffset((prev) => Math.min(maxOffset, prev + 1))
  }

  function handleSelectCinema(cinema) {
    setSelectedCinema(cinema)
    const firstGroup = cinema.sessions[0]
    setSelectedSession({
      format: firstGroup.format,
      hall: firstGroup.hall,
      time: firstGroup.times[0],
      price: firstGroup.price
    })
    setSelectedSeats([])
    setCheckoutSuccess(false)
  }

  const backdrop = movie?.backdrop || movie?.image || FALLBACK_BACKDROP
  const poster = movie?.image || movie?.backdrop || FALLBACK_POSTER
  const duration = movie?.duration || '166 мин.'
  const director = movie?.director || 'Дени Вильнёв'
  const description =
    movie?.description ||
    'Адаптация культового научно-фантастического романа. Герой объединяется с союзниками в эпической борьбе за будущее своего мира.'
  const imdbRating = movie?.imdb || movie?.rating || '8.9'
  const kpRating = movie?.kp || '9.2'
  const cast = movie?.cast || [
    {
      name: 'Тимоти Шаламе',
      role: 'Пол Атрейдес',
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80'
    },
    {
      name: 'Зендея',
      role: 'Чани',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    },
    {
      name: 'Остин Батлер',
      role: 'Фейд-Раута',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80'
    },
    {
      name: 'Ребекка Фергюсон',
      role: 'Леди Джессика',
      photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80'
    }
  ]

  const comboPrice = 2200

  function toggleSeat(seatId) {
    if (OCCUPIED_SEATS.includes(seatId)) return
    setCheckoutSuccess(false)

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((item) => item !== seatId)
        : [...prev, seatId]
    )
  }

  const totalPrice = useMemo(() => {
    const seatsSum = selectedSeats.reduce((acc, seatId) => {
      const isVip = seatId.startsWith('12-')
      return acc + (isVip ? selectedSession.price + 1700 : selectedSession.price)
    }, 0)
    return seatsSum + (withCombo && selectedSeats.length > 0 ? comboPrice : 0)
  }, [selectedSeats, selectedSession.price, withCombo])

  const formattedSeatsSummary = useMemo(() => {
    if (!selectedSeats.length) return 'Места не выбраны'

    const grouped = {}
    selectedSeats.forEach((seatId) => {
      const [row, ...seatParts] = seatId.split('-')
      const seatNum = seatParts.join('-')
      if (!grouped[row]) grouped[row] = []
      grouped[row].push(seatNum)
    })

    const lines = Object.entries(grouped).map(
      ([row, seats]) =>
        `Ряд ${row}, места ${seats
          .sort((a, b) => parseInt(a, 10) - parseInt(b, 10))
          .join(', ')}`
    )

    const count = selectedSeats.length
    const word = count === 1 ? 'билет' : count < 5 ? 'билета' : 'билетов'
    return `${lines.join(' • ')} (${count} ${word})`
  }, [selectedSeats])

  if (!movie) {
    return <div className="movie-not-found">Фильм не найден</div>
  }

  return (
    <div className="movie-details">
      {/* 1. HERO SECTION */}
      <section className="movie-hero">
        <SafeImg
          src={backdrop}
          fallback={FALLBACK_BACKDROP}
          alt={movie.title}
          className="movie-hero__bg-img"
        />
        <div className="movie-hero__overlay" />

        <div className="movie-details__container movie-hero__content">
          <div className="movie-hero__main">
            <div className="movie-hero__premiere-badge">
              ПРЕМЬЕРА • СЕГОДНЯ В КИНО
            </div>

            <h1 className="movie-hero__title">{movie.title}</h1>

            <div className="movie-hero__meta">
              <span>{movie.genre}</span>
              <span className="dot">•</span>
              <span>{duration}</span>
              <span className="dot">•</span>
              <span>{movie.age}</span>
            </div>

            <div className="movie-hero__badges">
              <span className="tech-pill">IMAX 3D</span>
              <span className="tech-pill">Dolby Atmos</span>
              <span className="rating-pill">
                <i className="star">★</i> <strong>{imdbRating}</strong> IMDb
              </span>
              <span className="rating-pill">
                <i className="kp-badge">КП</i> <strong>{kpRating}</strong> Кинопоиск
              </span>
            </div>

            <p className="movie-hero__desc">{description}</p>

            <div className="movie-hero__credits">
              <div>
                <span className="label">Режиссёр</span>
                <span className="value">{director}</span>
              </div>
              <div>
                <span className="label">В ролях</span>
                <span className="value">
                  {cast.map((actor) => actor.name).join(', ')}
                </span>
              </div>
            </div>

            <div className="movie-hero__actions">
              <button
                type="button"
                className="btn-trailer"
                onClick={() => setTrailerOpen(true)}
              >
                <span className="play-icon">▶</span>
                Смотреть трейлер
              </button>

              <div className="mini-ratings">
                <span>
                  <i className="star">★</i> {imdbRating}
                </span>
                <span>
                  <i className="kp-badge">КП</i> {kpRating}
                </span>
              </div>
            </div>
          </div>

          <div className="movie-hero__poster-box">
            <SafeImg
              src={poster}
              fallback={FALLBACK_POSTER}
              alt={`Постер ${movie.title}`}
              className="movie-hero__poster"
            />
          </div>
        </div>
      </section>

      {/* 2. BOOKING SECTION */}
      <section className="movie-details__container movie-booking">
        <div className="movie-booking__header">
          <span className="red-bar" />
          <h2>ПОКУПКА БИЛЕТОВ</h2>
        </div>

        <div className="movie-booking__layout">
          <div className="movie-booking__left">
            {/* ВЫБОР КИНОТЕАТРА */}
            <div className="cinema-selector">
              <div className="cinema-selector__label">Выберите кинотеатр</div>
              <div className="cinema-selector__grid">
                {CINEMAS.map((cinema) => {
                  const isActive = selectedCinema.id === cinema.id
                  return (
                    <button
                      key={cinema.id}
                      type="button"
                      className={`cinema-card ${isActive ? 'active' : ''}`}
                      onClick={() => handleSelectCinema(cinema)}
                    >
                      <div className="cinema-card__top">
                        <strong>{cinema.name}</strong>
                        {isActive && <span className="cinema-card__dot" />}
                      </div>
                      <span className="cinema-card__address">📍 {cinema.address}</span>
                      <span className="cinema-card__features">{cinema.features}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* СЛАЙДЕР ДАТ И ВЫБОР ВРЕМЕНИ */}
            <div className="session-panel">
              <div className="date-carousel">
                <button
                  type="button"
                  className="nav-arrow"
                  aria-label="Предыдущие даты"
                  disabled={dateOffset === 0}
                  onClick={handlePrevDates}
                >
                  ‹
                </button>

                <div
                  className="date-carousel__list"
                  style={{ gridTemplateColumns: `repeat(${visibleDatesCount}, 1fr)` }}
                >
                  {visibleDates.map((d) => {
                    const isActive = selectedDate.id === d.id
                    return (
                      <button
                        key={d.id}
                        type="button"
                        className={`date-card ${isActive ? 'active' : ''}`}
                        onClick={() => {
                          setSelectedDate(d)
                          setSelectedSeats([])
                          setCheckoutSuccess(false)
                        }}
                      >
                        <span className="date-card__text">{d.label}</span>
                        {d.tag && <span className="date-card__tag">{d.tag}</span>}
                      </button>
                    )
                  })}
                </div>

                <button
                  type="button"
                  className="nav-arrow"
                  aria-label="Следующие даты"
                  disabled={dateOffset >= maxOffset}
                  onClick={handleNextDates}
                >
                  ›
                </button>
              </div>

              <div className="time-groups">
                {selectedCinema.sessions.map((group) => (
                  <div className="time-group" key={group.format}>
                    <span className="time-group__label">{group.format} —</span>
                    <div className="time-group__buttons">
                      {group.times.map((time) => {
                        const isSelected =
                          selectedSession.format === group.format &&
                          selectedSession.time === time

                        return (
                          <button
                            key={time}
                            type="button"
                            className={`time-btn ${isSelected ? 'active' : ''}`}
                            onClick={() => {
                              setSelectedSession({
                                format: group.format,
                                hall: group.hall,
                                time,
                                price: group.price
                              })
                              setSelectedSeats([])
                              setCheckoutSuccess(false)
                            }}
                          >
                            {time}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* СХЕМА ЗАЛА */}
            <div className="hall-card">
              <div className="hall-card__title">
                СХЕМА ЗАЛА - {selectedSession.hall.toUpperCase()} ({selectedCinema.name})
              </div>

              <div className="imax-screen">
                <svg viewBox="0 0 600 54" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="screenGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#a7b8d6" stopOpacity="0.25" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 15 36 Q 300 0 585 36 L 568 48 Q 300 16 32 48 Z"
                    fill="url(#screenGlow)"
                  />
                </svg>
                <span>ЭКРАН {selectedSession.format.toUpperCase()}</span>
              </div>

              <div className="hall-grid">
                {HALL_LAYOUT.map((rowObj) => (
                  <div className="hall-row" key={rowObj.row}>
                    <span className="hall-row__num">Ряд {rowObj.row}</span>

                    {rowObj.isVipRow ? (
                      <div className="hall-row__vip-group">
                        {rowObj.sofas.map((sofaNum) => {
                          const seatId = `12-${sofaNum}`
                          const isSelected = selectedSeats.includes(seatId)
                          return (
                            <button
                              key={seatId}
                              type="button"
                              className={`vip-sofa ${isSelected ? 'selected' : ''}`}
                              onClick={() => toggleSeat(seatId)}
                              title={`VIP Ряд 12, места ${sofaNum}`}
                            >
                              <span />
                              <span />
                            </button>
                          )
                        })}
                      </div>
                    ) : (
                      <div className="hall-row__sectors">
                        <div className="sector sector--left">
                          {rowObj.left.map((num) => {
                            const seatId = `${rowObj.row}-${num}`
                            const isOccupied = OCCUPIED_SEATS.includes(seatId)
                            const isSelected = selectedSeats.includes(seatId)
                            return (
                              <button
                                key={seatId}
                                type="button"
                                disabled={isOccupied}
                                className={`seat ${isOccupied ? 'occupied' : ''} ${
                                  isSelected ? 'selected' : ''
                                }`}
                                onClick={() => toggleSeat(seatId)}
                              >
                                {num}
                              </button>
                            )
                          })}
                        </div>

                        <div className="sector sector--center">
                          {rowObj.center.map((num) => {
                            const seatId = `${rowObj.row}-${num}`
                            const isOccupied = OCCUPIED_SEATS.includes(seatId)
                            const isSelected = selectedSeats.includes(seatId)
                            const showTooltip =
                              isSelected &&
                              selectedSeats[selectedSeats.length - 1] === seatId

                            return (
                              <div className="seat-wrap" key={seatId}>
                                {showTooltip && (
                                  <div className="seat-tooltip">Выбрано</div>
                                )}
                                <button
                                  type="button"
                                  disabled={isOccupied}
                                  className={`seat ${isOccupied ? 'occupied' : ''} ${
                                    isSelected ? 'selected' : ''
                                  }`}
                                  onClick={() => toggleSeat(seatId)}
                                >
                                  {num}
                                </button>
                              </div>
                            )
                          })}
                        </div>

                        <div className="sector sector--right">
                          {rowObj.right.map((num) => {
                            const seatId = `${rowObj.row}-${num}`
                            const isOccupied = OCCUPIED_SEATS.includes(seatId)
                            const isSelected = selectedSeats.includes(seatId)
                            return (
                              <button
                                key={seatId}
                                type="button"
                                disabled={isOccupied}
                                className={`seat ${isOccupied ? 'occupied' : ''} ${
                                  isSelected ? 'selected' : ''
                                }`}
                                onClick={() => toggleSeat(seatId)}
                              >
                                {num}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="hall-legend">
                <span className="legend-item legend-item--free">Свободно</span>
                <span className="legend-item legend-item--occupied">Занято</span>
                <span className="legend-item legend-item--selected">Выбрано</span>
                <span className="legend-item legend-item--vip">VIP-места</span>
              </div>
            </div>
          </div>

          {/* ПРАВАЯ КОЛОНКА ЗАКАЗА */}
          <aside className="movie-booking__right">
            <div className="order-card">
              <h3 className="order-card__title">{movie.title}</h3>
              <p className="order-card__cinema">{selectedCinema.name}</p>
              <p className="order-card__meta">
                {selectedSession.hall} • {selectedDate.label.replace(/^[^,]+,\s*/, '')},{' '}
                {selectedSession.time}
              </p>

              <div className="order-card__seats">
                <span className="label">Места:</span>
                <p className="value">{formattedSeatsSummary}</p>
              </div>

              {withCombo && selectedSeats.length > 0 && (
                <div className="order-card__combo-line">
                  <span>Комбо-набор (Попкорн L + 2 колы)</span>
                  <span>+{comboPrice.toLocaleString('ru-RU')} ₸</span>
                </div>
              )}

              <div className="order-card__total">
                <span>Итого:</span>
                <strong>{totalPrice.toLocaleString('ru-RU')} ₸</strong>
              </div>

              <button
                type="button"
                className="order-card__submit"
                disabled={selectedSeats.length === 0}
                onClick={() => setCheckoutSuccess(true)}
              >
                <span className="ticket-icon">🎟</span>
                Купить билеты за {totalPrice.toLocaleString('ru-RU')} ₸
              </button>

              {checkoutSuccess && (
                <div className="order-card__success">
                  Билеты забронированы! Переходим к оплате...
                </div>
              )}

              <div className="order-card__payments">
                <span className="pay-badge pay-visa">VISA</span>
                <span className="pay-badge pay-mc">
                  <i />
                  <i />
                </span>
                <span className="pay-badge pay-kaspi">Kaspi</span>
                <span className="pay-badge pay-apple"> Pay</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. CAST CARDS */}
      <section className="movie-details__container movie-cast">
        <div className="movie-cast__grid">
          {cast.map((actor) => (
            <div className="cast-card" key={actor.name}>
              <SafeImg
                src={actor.photo}
                fallback={FALLBACK_AVATAR}
                alt={actor.name}
                className="cast-card__avatar"
              />
              <div className="cast-card__info">
                <strong>{actor.name}</strong>
                <span>{actor.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. COMBO PROMO BANNER */}
      <section className="movie-details__container movie-combo">
        <div className={`combo-banner ${withCombo ? 'selected' : ''}`}>
          <div className="combo-banner__text">
            <h3>Добавить комбо-набор в заказ?</h3>
            <p>Большой карамельный попкорн + два напитка на выбор со скидкой 20%</p>
          </div>

          <button
            type="button"
            className="combo-banner__btn"
            onClick={() => setWithCombo((prev) => !prev)}
          >
            {withCombo
              ? '✓ Комбо добавлено'
              : `+ Добавить за ${comboPrice.toLocaleString('ru-RU')} ₸`}
          </button>
        </div>
      </section>

      {trailerOpen && (
        <div className="trailer-modal" onClick={() => setTrailerOpen(false)}>
          <div className="trailer-modal__box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="trailer-modal__close"
              onClick={() => setTrailerOpen(false)}
            >
              ✕
            </button>
            <h3>{movie.title} — Официальный трейлер</h3>
            <div className="trailer-modal__placeholder">
              Здесь воспроизводится трейлер фильма «{movie.title}»
            </div>
          </div>
        </div>
      )}
    </div>
  )
}