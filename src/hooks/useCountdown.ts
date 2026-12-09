"use client";
import { useEffect, useState } from "react";

/** Milliseconds left of `ms`, counted down from the moment `ms` last changed. */
export function useCountdown(ms: number): number {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (ms <= 0) return;
    const end = Date.now() + ms;
    const tick = () => {
      const r = Math.max(0, end - Date.now());
      setLeft(r);
      if (r === 0) clearInterval(id);
    };
    const id = setInterval(tick, 100);
    return () => clearInterval(id);
  }, [ms]);
  return ms <= 0 ? 0 : (left ?? ms);
}
