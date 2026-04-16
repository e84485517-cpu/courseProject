"use client";

import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.navbar}>

      <div className={styles.logo}>
        CinemaElnura
      </div>

      <nav className={styles.menu}>

        <Link href="/">Афиша</Link>

        <Link href="/schedule">Расписание</Link>

        <Link href="/about">О нас</Link>

        <Link href="/login">Войти</Link>

      </nav>

    </header>
  );
}