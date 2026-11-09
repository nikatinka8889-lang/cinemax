import React from 'react'
import './Footer.scss'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <section>
          <a href="#" className="logo">
            CINE<span>MAX</span>
          </a>
          <p>
            Современный кинотеатр
            <br />
            для тех, кто любит кино.
          </p>
        </section>

        <nav className="nav">
          <h3>Навигация</h3>
          <ul>
            <li><a href="#">Фильмы</a></li>
            <li><a href="#">Расписание</a></li>
            <li><a href="#">О кинотеатре</a></li>
          </ul>
        </nav>

        <article>
          <h3>Покупателям</h3>
          <a href="#">Билеты и абонементы</a>
          <a href="#">Правила посещения</a>
          <a href="#">Акции и скидки</a>
          <a href="#">FAQ</a>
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