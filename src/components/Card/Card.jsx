import React from 'react'
import './Card.scss'
import {useNavigate} from 'react-router-dom'
export default function Card({image, title, genre, rating, age, date, id}) {
  const navigate = useNavigate()
  return (
    <>
        <img src={image} alt={title} />
              <h3>{title}</h3>
              <p>{genre}</p>
              <div className="rating">★ {rating} <span>{age}+</span></div>
              {date === '' ? <button onClick={()=> navigate(`movie/${id}`)}>Купить билет</button> : <p className="date">▣ {date}</p>}
    </>
  )
}
