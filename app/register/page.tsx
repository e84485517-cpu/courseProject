"use client";

import { useState } from "react";
import { registerUser } from "@/lib/auth";
import styles from "./register.module.css";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const router = useRouter();

  const handleRegister = () => {
    const res = registerUser(email, password);

    if (!res.ok) {
      setMessage(res.message);
      return;
    }

    alert("Регистрация успешна!");
    router.push("/login");
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>Регистрация</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Пароль"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleRegister}>
          Зарегистрироваться
        </button>

        {message && <p className={styles.error}>{message}</p>}
      </div>
    </div>
  );
}