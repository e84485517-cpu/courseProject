"use client";

import { useState } from "react";
import styles from "./login.module.css";
import { Link } from "lucide-react";
import { loginUser } from "@/lib/auth";

export default function LoginPage() {

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={styles.overlay}>

      <div className={styles.modal}>

        <button className={styles.close}>✖</button>

        <h2 className={styles.title}>Вход</h2>

        <input
          type="email"
          placeholder="Email"
          className={styles.input}
        />

        <div className={styles.passwordBox}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Пароль"
            className={styles.input}
          />

          <span
            className={styles.eye}
            onClick={() => setShowPassword(!showPassword)}
          >

          </span>
        </div>

        <div className={styles.options}>
          <label>
            <input type="checkbox" /> Запомнить меня
          </label>
        </div>

        <button
  className={styles.button}
  onClick={() => {
    const res = loginUser(email, password);

    if (!res.ok) {
      alert(res.message);
      return;
    }

    alert("Вы вошли!");
  }}
>
  Войти
</button>
        
        <p className={styles.register}>
          import Link from "next/link";

import Link from "next/link"; // если ещё нет

<p className={styles.register}>
  Нет аккаунта?{" "}
  <Link href="/register">Регистрация</Link>
</p>
        </p>

      </div>

    </div>
  );
}