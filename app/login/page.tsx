"use client";

import { useState } from "react";
import styles from "./login.module.css";
import Link from "next/link";
import { loginUser } from "@/lib/auth";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>

        <button className={styles.close}>✖</button>

        <h2 className={styles.title}>Вход</h2>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          className={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* PASSWORD */}
        <div className={styles.passwordBox}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Пароль"
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span
            className={styles.eye}
            onClick={() => setShowPassword(!showPassword)}
          >
            👁
          </span>
        </div>

        {/* OPTIONS */}
        <div className={styles.options}>
          <label>
            <input type="checkbox" /> Запомнить меня
          </label>
        </div>

        {/* LOGIN BUTTON */}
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

        {/* REGISTER LINK */}
        <p className={styles.register}>
          Нет аккаунта?{" "}
          <Link href="/register">Регистрация</Link>
        </p>

      </div>
    </div>
  );
}