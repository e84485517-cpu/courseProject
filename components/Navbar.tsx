"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className={styles.navbar}>

      <h1 className={styles.logo}>CinemaElnura</h1>

      <div className={styles.links}>
        <Link
          href="/"
          className={pathname === "/" ? styles.active : ""}
        >
          Афиша
        </Link>

        <Link
          href="/schedule"
          className={pathname === "/schedule" ? styles.active : ""}
        >
          Расписание
        </Link>

        <Link
          href="/about"
          className={pathname === "/about" ? styles.active : ""}
        >
          О нас
        </Link>

        <Link
          href="/login"
          className={pathname === "/login" ? styles.active : ""}
        >
          Войти
        </Link>
      </div>

    </nav>
  );
}