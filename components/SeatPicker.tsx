"use client";

import { useState } from "react";
import styles from "./SeatPicker.module.css";
import { QRCodeCanvas } from "qrcode.react";

const rows = ["A", "B", "C", "D", "E", "F"];
const seatsPerRow = 8;


const occupied = ["A3", "A4", "C5", "D2"];

export default function SeatPicker() {
  const [selected, setSelected] = useState<string[]>([]);
  const [ticket, setTicket] = useState<null | {
    seats: string[];
    total: number;
  }>(null);

  const toggleSeat = (seat: string) => {
    if (occupied.includes(seat)) return;

    setSelected((prev) =>
      prev.includes(seat)
        ? prev.filter((s) => s !== seat)
        : [...prev, seat]
    );
  };

  const pricePerSeat = 300;
  const total = selected.length * pricePerSeat;

  return (
    <div className={styles.wrapper}>
      
      <h1 className={styles.title}>Выбор мест 🎟</h1>
      <div className={styles.screen}>ЭКРАН</div>

      <div className={styles.hall}>
        {rows.map((row) => (
          <div key={row} className={styles.row}>
            <span className={styles.rowLabel}>{row}</span>

            {Array.from({ length: seatsPerRow }, (_, i) => {
              const seat = `${row}${i + 1}`;

              return (
                <div
                  key={seat}
                  onClick={() => toggleSeat(seat)}
                  className={`${styles.seat}
                    ${occupied.includes(seat) ? styles.occupied : ""}
                    ${selected.includes(seat) ? styles.selected : ""}
                  `}
                >
                  {i + 1}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className={styles.info}>
        <p>Выбрано: {selected.join(", ") || "нет"}</p>
        <p>Сумма: {total} сом</p>
      </div>
      <button
        className={styles.buyBtn}
        onClick={() => {
          if (selected.length === 0) {
            alert("Выберите место");
            return;
          }

          setTicket({
            seats: selected,
            total: total,
          });
        }}
      >
        Купить билет
      </button>
      {ticket && (
        <div className={styles.ticket}>
          <h2>🎟 Ваш билет</h2>

          <p>Места: {ticket.seats.join(", ")}</p>
          <p>Сумма: {ticket.total} сом</p>

          <QRCodeCanvas
            value={`CinemaElnura | seats: ${ticket.seats.join(", ")}`}
            size={150}
          />
        </div>
      )}

    </div>
  );
}