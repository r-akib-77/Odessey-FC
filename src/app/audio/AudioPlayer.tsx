"use client";

import { useEffect, useRef } from "react";

interface AudioPlayerProps {
  src: string;
  loop?: boolean;
  volume?: number;
}

export default function AudioPlayer({
  src,
  loop = false,
  volume = 1,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = volume;

    const playAudio = async () => {
      try {
        await audio.play();
      } catch {
        // Browser blocked autoplay
      }
    };

    playAudio();
  }, [volume]);

  return <audio ref={audioRef} src={src} loop={loop} preload="auto" />;
}
