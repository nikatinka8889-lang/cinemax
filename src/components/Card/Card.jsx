import React from 'react'
import './Card.scss'
export default function Card({image, title, genre, rating, age, date}) {
  return (
    <>
        <img src={image} alt={title} />
              <h3>{title}</h3>
              <p>{genre}</p>
              <div className="rating">★ {rating} <span>{age}+</span></div>
              {date === '' ? <button>Купить билет</button> : <p className="date">▣ {date}</p>}
    </>
  )
}
