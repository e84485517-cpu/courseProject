"use client";

import { useEffect, useRef } from "react";

export default function BgMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const startMusic = () => {
      audioRef.current?.play();
      document.removeEventListener("click", startMusic);
    };

    document.addEventListener("click", startMusic);
  }, []);

  return (
    <audio
      ref={audioRef}
      src="/music.mp3"
      loop
      volume={0.2}
    />
  );
}
