import React from 'react'
import './Header.scss'
export default function Header() {
  return (
    <header className="header">
        <a href="#" className="logo">
          CINE<span>MAX</span>
        </a>

        <nav className="nav">
          <ul>
            <li><a href="#" className="active">Главная</a></li>
            <li><a href="#">Фильмы</a></li>
            <li><a href="#">Расписание</a></li>
            <li><a href="#">О кинотеатре</a></li>
          </ul>
        </nav>

        <section className="header-actions">
          <button>⌕</button>
          <button>♡</button>
          <button className="login">Войти</button>
        </section>
      </header>
  )
}
