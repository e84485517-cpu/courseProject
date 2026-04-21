"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import styles from "./movie.module.css";

type DayKey = "today" | "tomorrow";

const SCHEDULE: Record<DayKey, { time: string; price: number }[]> = {
  today: [
    { time: "10:25", price: 270 },
    { time: "14:50", price: 290 },
    { time: "18:55", price: 420 },
    { time: "21:15", price: 420 },
    { time: "23:35", price: 350 },
  ],
  tomorrow: [
    { time: "11:00", price: 270 },
    { time: "15:10", price: 290 },
    { time: "19:20", price: 420 },
    { time: "22:00", price: 420 },
  ],
};

export default function MovieClient({ movie }: any) {
  const [day, setDay] = useState<DayKey>("today");
  const [open, setOpen] = useState(false);

  const sessions = useMemo(() => SCHEDULE[day], [day]);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <img src={movie.poster} className={styles.heroBg} />
        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <h1 className={styles.title}>{movie.title}</h1>

          <div className={styles.meta}>
            <span className={styles.age}>{movie.age || "16+"}</span>
            <span>2026, Кыргызстан</span>
            <span>{movie.genre}</span>
            <span className={styles.rating}>⭐ {movie.rating}</span>
          </div>

          <div className={styles.heroButtons}>
            <button
              className={styles.watch}
              onClick={() => setOpen(true)}
            >
              ▶ Смотреть трейлер
            </button>

            <Link href="/booking">
              <button className={styles.ticket}>
                🎟 Купить билет
              </button>
            </Link>
          </div>
        </div>
      </section>

      
      <div className={styles.days}>
        <button
          className={day === "today" ? styles.active : ""}
          onClick={() => setDay("today")}
        >
          Сегодня
        </button>

        <button
          className={day === "tomorrow" ? styles.active : ""}
          onClick={() => setDay("tomorrow")}
        >
          Завтра
        </button>
      </div>

      
      <div className={styles.times}>
        {sessions.map((s) => (
          <Link key={s.time} href="/booking" className={styles.time}>
            <span className={styles.timeMain}>{s.time}</span>
            <span className={styles.timePrice}>{s.price}с</span>
          </Link>
        ))}
      </div>

      
      <div className={styles.descBlock}>
        <h2>Описание</h2>
        <p className={styles.desc}>
          {movie.description || "Описание скоро появится..."}
        </p>
      </div>

      
      {open && (
        <div className={styles.modal} onClick={() => setOpen(false)}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.close} onClick={() => setOpen(false)}>
              ✖
            </button>

            <iframe src={movie.trailer} title="Trailer" allowFullScreen />
          </div>
        </div>
      )}
    </div>
  );
}