
import { Link } from 'react-router'
import './NotFound.scss'

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found__content">
        <span className="not-found__label">CINEMAX ERROR</span>

        <h1>404</h1>

        <h2>Страница не найдена</h2>

        <p>
          Похоже, эта страница затерялась в кинопространстве.
          Возможно, адрес указан неправильно или страница была удалена.
        </p>

        <Link to="/" className="not-found__button">
          Вернуться на главную
        </Link>
      </div>
    </section>
  )
}
