import styles from "./about.module.css";

export default function AboutPage() {
  return (
    <div className={styles.container}>

      <h1>О нас</h1>

      <p className={styles.text}>
        CinemaElnura — современный кинотеатр с комфортными залами,
        новыми фильмами и удобным бронированием билетов 🎬
      </p>

      <div className={styles.info}>
        <p><strong>Адрес:</strong> Бишкек, ул. Лазурный пер 54Б</p>
        <p><strong>Телефон:</strong> +996 772 461 999</p>
      </div>

      
      <div className={styles.map}>
        <iframe
          src="https://maps.google.com/maps?q=Бишкек&t=&z=13&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
        />
      </div>

    </div>
  );
}