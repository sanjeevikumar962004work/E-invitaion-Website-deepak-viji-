import { useRef, useEffect } from 'react';
import audioSrc from '../assets/idhu_dhaan_smp.mp3';

export default function BackgroundMusic({ opened }) {
  const audioRef = useRef(null);
  const hasAutoPlayed = useRef(false);

  // Set volume once on mount
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.4;
  }, []);

  // Auto-play when invitation is opened (only once, after user gesture on envelope)
  useEffect(() => {
    if (!opened || hasAutoPlayed.current) return;
    const audio = audioRef.current;
    if (!audio) return;
    hasAutoPlayed.current = true;

    // Small delay so the open animation runs first
    const t = setTimeout(() => {
      audio.play().catch(() => {
        // Autoplay blocked by browser. Since there's no UI button anymore,
        // we just swallow the error silently.
      });
    }, 600);
    return () => clearTimeout(t);
  }, [opened]);

  return <audio ref={audioRef} src={audioSrc} loop preload="auto" />;
}

