import { useEffect, useState } from "react";

/**
 * Animates a numeric value from 0 to `end` over `duration` ms.
 * Starts only when `trigger` becomes true.
 */
export function useCounter(end: number, trigger: boolean, duration = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      // ease-out
      const eased = 1 - Math.pow(1 - ratio, 3);
      setCount(Math.round(eased * end));

      if (ratio < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [trigger, end, duration]);

  return count;
}
