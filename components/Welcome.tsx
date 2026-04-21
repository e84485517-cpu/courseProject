"use client";

import { useEffect, useState } from "react";
import styles from "./Welcome.module.css";

export default function Welcome() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHide(true), 3200); // длительность заставки
    return () => clearTimeout(t);
  }, []);

  const text = "CinemaElnura";

  return (
    <div className={`${styles.overlay} ${hide ? styles.hide : ""}`}>
      <h1 className={styles.logo}>
        {text.split("").map((ch, i) => (
          <span
            key={i}
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            {ch}
          </span>
        ))}
      </h1>
    </div>
  );
}