"use client";

import { movies } from "@/data/movies";
import Link from "next/link";
import { useState, useEffect } from "react";
import styles from "./HeroCarousel.module.css";

export default function HeroCarousel() {

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % movies.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const movie = movies[index];

  const prevSlide = () => {
    setIndex((index - 1 + movies.length) % movies.length);
  };

  const nextSlide = () => {
    setIndex((index + 1) % movies.length);
  };

  return (
    <section className={styles.hero}>

      <img
        src={movie.poster}
        className={styles.background}
      />

      <div className={styles.overlay}></div>

      <button className={styles.left} onClick={prevSlide}>
        ‹
      </button>

      <button className={styles.right} onClick={nextSlide}>
        ›
      </button>

      <div className={styles.content}>

        <h1>{movie.title}</h1>

        <p>
          {movie.genre} ⭐ {movie.rating}
        </p>

        <div className={styles.buttons}>

          <Link href={`/movie/${movie.id}`}>
            <button className={styles.watch}>
              ▶ Смотреть трейлер
            </button>
          </Link>

          <Link href="/booking">
            <button className={styles.ticket}>
              🎟 Купить билет
            </button>
          </Link>

        </div>

      </div>

    </section>
  );
}