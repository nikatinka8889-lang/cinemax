import React from 'react'
import { NavLink } from 'react-router-dom'
import './Footer.scss'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <section>
          <NavLink to="/" className="logo">
            CINE<span>MAX</span>
          </NavLink>
          <p>
            Современный кинотеатр
            <br />
            для тех, кто любит кино.
          </p>
        </section>

        <nav className="nav">
          <h3>Навигация</h3>
          <ul>
            <li><NavLink to="#">Фильмы</NavLink></li>
            <li><NavLink to="#">Расписание</NavLink></li>
            <li><NavLink to="about">О кинотеатре</NavLink></li>
          </ul>
        </nav>

        <article>
          <h3>Покупателям</h3>
          <NavLink to="#">Билеты и абонементы</NavLink>
          <NavLink to="#">Правила посещения</NavLink>
          <NavLink to="#">Акции и скидки</NavLink>
          <NavLink to="faq">FAQ</NavLink>
        </article>

        <article>
          <h3>Контакты</h3>
          <p>☎ +7 (700) 123-45-67</p>
          <p>⌖ ул. Кинолюбителей, 1</p>
          <p>✉ info@cinemax.kz</p>
        </article>

        <article>
          <h3>Будьте в курсе</h3>
          <p>
            Подпишитесь на новости
            <br />и акции
          </p>
          <div className="subscribe-form">
            <input type="email" placeholder="Ваш email" />
            <button type="submit">›</button>
          </div>
        </article>
      </div>

      <div className="copyright">© 2026 CINEMAX. Все права защищены.</div>
    </footer>
  )
}