"use client";

import { useState } from "react";

const days = ["Сегодня", "Завтра", "Пт", "Сб", "Вс"];

export default function Schedule() {
  const [active, setActive] = useState(0);

  return (
    <div className="p-5">
      <h2 className="text-3xl glow-text mb-5">
        Расписание
      </h2>

      {/* Дни */}
      <div className="flex gap-3 mb-5">
        {days.map((day, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`px-4 py-2 rounded ${
              active === i
                ? "bg-red-600"
                : "bg-gray-800"
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Сеансы */}
      <div className="bg-black p-5 rounded-xl border border-red-700">
        <p>Фильм: Ужасы</p>

        <div className="flex gap-3 mt-3">
          <button className="bg-red-600 px-3 py-1 rounded">
            14:00
          </button>
          <button className="bg-red-600 px-3 py-1 rounded">
            18:00
          </button>
          <button className="bg-red-600 px-3 py-1 rounded">
            21:00
          </button>
        </div>
      </div>
    </div>
  );
}