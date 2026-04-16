"use client";

import { useState } from "react";
import styles from "./SeatPicker.module.css";

export default function SeatPicker() {

  const rows = 6;
  const cols = 8;

  const [selected,setSelected] = useState<number[]>([])

  const toggleSeat = (seat:number)=>{

    setSelected(prev =>
      prev.includes(seat)
        ? prev.filter(s => s !== seat)
        : [...prev, seat]
    )

  }

  return(

    <div className={styles.wrapper}>

      <h2>Выберите места</h2>

      <div className={styles.screen}>
        Экран
      </div>

      <div className={styles.seats}>

        {Array.from({length:rows*cols}).map((_,i)=>{

          const seat = i+1

          return(

            <div
              key={seat}
              onClick={()=>toggleSeat(seat)}
              className={`${styles.seat} ${
                selected.includes(seat) ? styles.selected : ""
              }`}
            />

          )

        })}

      </div>

      <button className={styles.buy}>
        Купить билет ({selected.length})
      </button>

    </div>

  )

}