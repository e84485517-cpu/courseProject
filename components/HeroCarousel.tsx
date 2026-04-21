"use client";

import { useState, useEffect } from "react";
import { movies } from "@/data/movies";
import styles from "./HeroCarousel.module.css";

export default function HeroCarousel() {

  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % movies.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.carousel}>

      {movies.map((movie, i) => {

        const position =
          (i - index + movies.length) % movies.length;

        const centered =
          position > movies.length / 2
            ? position - movies.length
            : position;

        return (
          <div
            key={movie.id}
            className={styles.card}
            style={{
              transform: `
                translateX(${centered * 160}px)
                scale(${centered === 0 ? 1.25 : 0.85})
              `,
              opacity: centered === 0 ? 1 : 0.5,
              zIndex: centered === 0 ? 3 : 1,
            }}
          >
            <img src={movie.poster} />
          </div>
        );
      })}

    </div>
  );
}