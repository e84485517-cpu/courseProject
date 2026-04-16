import { movies } from "@/data/movies"
import Link from "next/link"
import styles from "./MovieSection.module.css"

export default function MovieSection(){

  return(

    <section className={styles.movies}>

      {movies.map((movie)=> (

        <div key={movie.id} className={styles.card}>

          <img 
            src={movie.poster}
            className={styles.poster}
          />

          <div className={styles.info}>

            <h2 className={styles.title}>
              {movie.title}
            </h2>

            <p className={styles.meta}>
⭐ {movie.rating} • {movie.genre}
</p>

<div className={styles.hall}>
<span>🎬 Зал 5:</span>
<span className={styles.time}>15:45</span>
<span className={styles.time}>17:50</span>
</div>

<div className={styles.hall}>
<span>⭐ VIP:</span>
<span className={styles.time}>13:45</span>
<span className={styles.time}>15:45</span>
<span className={styles.time}>17:45</span>
</div>

            <div className={styles.buttons}>

              <a 
                href={movie.trailer}
                target="_blank"
                className={styles.trailer}
              >
                ▶ Смотреть трейлер
              </a>

              <Link 
                href="/booking"
                className={styles.ticket}
              >
                🎟 Купить билет
              </Link>

            </div>

          </div>

        </div>

      ))}

    </section>

  )

}