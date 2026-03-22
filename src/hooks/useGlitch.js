import { useState, useEffect, useCallback } from 'react';

export function useGlitch(interval = 5000, duration = 300) {
  const [isGlitching, setIsGlitching] = useState(false);

  const triggerGlitch = useCallback(() => {
    setIsGlitching(true);
    setTimeout(() => setIsGlitching(false), duration);
  }, [duration]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (Math.random() > 0.4) triggerGlitch();
    }, interval);
    return () => clearInterval(timer);
  }, [interval, triggerGlitch]);

  return { isGlitching, triggerGlitch };
}

export function useTimecode() {
  const [time, setTime] = useState('00:00:00');

  useEffect(() => {
    let seconds = 0;
    const timer = setInterval(() => {
      seconds++;
      const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
      const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
      const s = String(seconds % 60).padStart(2, '0');
      setTime(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return time;
}
