import React from 'react'
import './Header.scss'
import { NavLink } from 'react-router-dom'
export default function Header() {
  return (
    <header className="header">
        <NavLink to="/" end className="logo">
          CINE<span>MAX</span>
        </NavLink>

        <nav className="nav">
          <ul>
            <li><NavLink to="/" >Главная</NavLink></li>
            <li><NavLink to="#">Фильмы</NavLink></li>
            <li><NavLink to="#">Расписание</NavLink></li>
            <li><NavLink to="about">О кинотеатре</NavLink></li>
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
