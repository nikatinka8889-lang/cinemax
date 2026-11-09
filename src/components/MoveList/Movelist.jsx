import React from 'react'
import './Movelist.scss'
import { useState } from 'react';
import Card from '../Card/Card';
export default function MoveList({isDate}) {
    const [movies, setMovies] = useState([
    {
      id: 1,
      image: "/images/джокер безумие на двоих.jpeg",
      title: "Джокер: Безумие на двоих",
      genre: "Драма, Триллер",
      rating: "8.1",
      age: "18+",
      date: "19 декабря",
    },
    {
      id: 2,
      image: "/images/dune.jpeg",
      title: "Дюна: Часть вторая",
      genre: "Фантастика, Приключения",
      rating: "8.8",
      age: "12+",
      date: "25 декабря",
    },
    {
      id: 3,
      image: "/images/venom.jpeg",
      title: "Веном: Последний танец",
      genre: "Боевик, Фантастика",
      rating: "7.4",
      age: "16+",
      date: "15 января",
    },
    {
      id: 4,
      image: "/images/gladiator.jpeg",
      title: "Гладиатор II",
      genre: "Боевик, Драма",
      rating: "7.6",
      age: "18+",
      date: "16 января",
    },
    {
      id: 5,
      image: "/images/interstellar.jpeg",
      title: "Интерстеллар",
      genre: "Фантастика, Драма",
      rating: "8.7",
      age: "12+",
      date: "30 января",
    },
  ]);
  return (
    <section className="movie-list">
            {movies.map((item) => {
              const {image, title, genre, rating, age, date} = item
              return (
                <article key={item.id}  className="movie-card" >
                  <Card
                  image={image}
                  title={title}
                  genre={genre}
                  rating={rating}
                  age={age}
                  date= {isDate? date : '' }
                  />
                </article>
              );
            })}
          </section>
  )
}
