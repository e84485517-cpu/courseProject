import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>

      <div className={styles.top}>

        
        <div className={styles.block}>
          <h3 className={styles.title}>Основное</h3>
          <Link href="/" className={styles.link}>Афиша</Link>
          <Link href="/schedule" className={styles.link}>Расписание</Link>
          <Link href="/about" className={styles.link}>О нас</Link>
        </div>

        
        <div className={styles.block}>
          <h3 className={styles.title}>Способы оплаты</h3>

          <div className={styles.payments}>
            <img src="/visa.png" alt="visa" />
            <img src="/mbank.png" alt="mbank" />
          </div>
        </div>

      </div>

      
      <div className={styles.bottom}>
        <span>© 2026 CinemaElnura</span>
      </div>

    </footer>
  );
}