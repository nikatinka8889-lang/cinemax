import React from "react";
import MoveList from "../../components/MoveList/MoveList";
import './Home.scss'
export default function Home() {
  return (
    <>
    
      <section className="movies">
        <article className="section-heading">
          <h2>Сейчас в кино</h2>
          <a href="#">Все фильмы →</a>
        </article>
        <MoveList isDate={false} />
      </section>

      <section className="comfort">
        <img src="/images/imax-hall.JPG" alt="Зал IMAX" />

        <article className="comfort-content">
          <h2>
            Премиальный
            <br />
            комфорт
          </h2>
          <p>Удобные кресла, кристально чистый звук и большой экран IMAX</p>
          <button className="red-button">Узнать больше</button>
        </article>
      </section>

      <section className="movies upcoming">
        <section className="section-heading">
          <h2>Скоро в прокате</h2>
          <a href="#">Все премьеры →</a>
        </section>

        <MoveList isDate={true} />
      </section>
    </>
  );
}
