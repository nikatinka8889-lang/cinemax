import React from 'react'
import './Hero.scss'

export default function Hero() {
  return (
    <section className="hero">
      <button className="hero-arrow prev" aria-label="Previous slide">
        ‹
      </button>

      <article className="hero-content">
        <p>ПРЕМИАЛЬНЫЙ КИНОТЕАТР</p>

        <h1>
          CINE<span>MAX</span>
        </h1>

        <h2>Больше, чем кино</h2>

        <p className="description">
          Погрузитесь в мир кино с максимальным
          комфортом и качеством изображения
        </p>

        <div className="hero-buttons">
          <button className="red-button">
            <span>▶</span> Смотреть афишу
          </button>
          <button className="outline-button">
            Узнать больше <span>˅</span>
          </button>
        </div>
      </article>

      <button className="hero-arrow next" aria-label="Next slide">
        ›
      </button>

      <div className="hero-dots">
        <span className="active"></span>
        <span></span>
        <span></span>
      </div>
    </section>
  )
}