"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./MovieCard.module.css";

type Movie = {
  id: number;
  title: string;
  genre: string;
  rating: number;
  poster: string;
  backdrop: string;
  trailer: string;
};

type Props = {
  movie: Movie;
};

export default function MovieCard({ movie }: Props) {
  const [hover, setHover] = useState(false);

  return (
    <Link href={`/movie/${movie.id}`}>
      <div
        className={styles.card}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >

        {!hover && (
          <img src={movie.poster} alt={movie.title} />
        )}

        {hover && (
          <iframe
            src={movie.trailer}
            allowFullScreen
          />
        )}

        <h3>{movie.title}</h3>
        <p>⭐ {movie.rating}</p>

      </div>
    </Link>
  );
}