"use client";

import { QRCodeSVG } from "qrcode.react";

type Props = {
  movie: string;
  seats: number[];
};

export default function Ticket({ movie, seats }: Props) {

  const ticketData = `Фильм: ${movie} | Места: ${seats.join(", ")}`;

  return (
    <div style={{
      marginTop:"30px",
      padding:"20px",
      border:"2px dashed #999",
      width:"300px",
      textAlign:"center"
    }}>

      <h3>🎟 Ваш билет</h3>

      <p><strong>Фильм:</strong> {movie}</p>
      <p><strong>Места:</strong> {seats.join(", ")}</p>

      <QRCodeSVG value={ticketData} size={150} />

      <p style={{marginTop:"10px",fontSize:"12px"}}>
        Покажите QR-код на входе
      </p>

    </div>
  );
}