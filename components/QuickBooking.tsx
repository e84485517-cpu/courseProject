"use client";

import { useState } from "react";

export default function QuickBooking() {
  const [movie, setMovie] = useState("");

  return (
    <div className="p-5">
      <h2 className="text-3xl glow-text mb-5">
        Быстрое бронирование
      </h2>

      <div className="flex gap-3">
        <select
          className="bg-black border border-red-600 p-2"
          onChange={(e) => setMovie(e.target.value)}
        >
          <option>Выберите фильм</option>
          <option>Зверополис</option>
          <option>Ужасы</option>
        </select>

        <button className="bg-red-600 px-5 py-2 rounded">
          Найти
        </button>
      </div>
    </div>
  );
}