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

        <div className={styles.wrapper}>
  <div className={styles.form}>

    <input className={styles.input} placeholder="Email" />
    <input className={styles.input} placeholder="Пароль" />

    <button className={styles.button}>
      Зарегистрироваться
    </button>

  </div>
</div>
        {message && <p className={styles.error}>{message}</p>}
      </div>
    </div>
  );
}