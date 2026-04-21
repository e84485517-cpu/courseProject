"use client";

import Link from "next/link";
import styles from "./MovieCard.module.css";

export default function MovieCard({ movie }: any) {
  return (
    <Link href={`/movie/${movie.id}`} className={styles.card}>

      <img
        src={movie.poster}
        className={styles.image}
      />

      <div className={styles.info}>

        <h2 className={styles.title}>
          {movie.title}
        </h2>

        <p className={styles.rating}>
          ⭐ {movie.rating} • {movie.genre} • {movie.age}
        </p>

        <div className={styles.hall}>
          🎬 Зал 5: 15:45 17:50
        </div>

        <div className={styles.hall}>
          ⭐ VIP: 13:45 15:45 17:45
        </div>

      </div>

    </Link>
  );
}