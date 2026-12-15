import React from 'react'
import './Movelist.scss'
import { useState } from 'react';

import Card from '../Card/Card';
import { useGetApiQuery } from '../../Api/moviesApi/movies';
export default function MoveList({isDate}) {
  const {data} = useGetApiQuery()
  console.log(data)
  return (
    <section className="movie-list">
            {data?.map((item) => {
              const {image, title, genre, rating, age, date, id} = item
              return (
                <article key={item.id}  className="movie-card" >
                  <Card
                  id={id}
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
