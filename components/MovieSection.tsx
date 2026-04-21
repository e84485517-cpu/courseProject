import { movies } from "@/data/movies";
import MovieCard from "./MovieCard";
import styles from "./MovieSection.module.css";

export default function MovieSection() {
  return (
    <div className={styles.movies}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}