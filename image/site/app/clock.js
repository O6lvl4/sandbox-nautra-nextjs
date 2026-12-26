'use client';
import { useEffect, useState } from 'react';

// Counts in the browser: React has taken over the page that the server rendered.
export default function Clock({ words }) {
  const [seconds, set] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => set(n => n + 1), 1000);
    return () => clearInterval(timer);
  }, []);
  return <span>{words} {seconds}</span>;
}
