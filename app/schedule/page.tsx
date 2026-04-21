import { movies } from "@/data/movies";
import Link from "next/link";
import styles from "./schedule.module.css";

export default function SchedulePage() {
  return (
    <div className={styles.container}>

      <h1 className={styles.title}>Расписание</h1>

      {movies.map((movie) => (
        <div key={movie.id} className={styles.card}>
          <img
            src={movie.poster}
            className={styles.poster}
          />
          <div className={styles.info}>

            <h2>{movie.title}</h2>

            <p className={styles.meta}>
              {movie.genre} • ⭐ {movie.rating}
            </p>
            <div className={styles.times}>

              <Link href="/booking" className={styles.time}>
                10:25 <span>270с</span>
              </Link>

              <Link href="/booking" className={styles.time}>
                14:50 <span>290с</span>
              </Link>

              <Link href="/booking" className={styles.time}>
                18:55 <span>420с</span>
              </Link>

              <Link href="/booking" className={styles.time}>
                21:15 <span>420с</span>
              </Link>

            </div>

          </div>

        </div>
      ))}

    </div>
  );
}