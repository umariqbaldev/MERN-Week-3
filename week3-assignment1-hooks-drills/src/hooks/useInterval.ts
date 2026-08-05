import { useEffect, useRef } from "react";

/**
 * useInterval — Dan Abramov's classic, the "whole assignment in one hook."
 *
 * Two problems solved at once:
 *
 *   1. STALE CLOSURE: If `callback` were in the dep array, the interval
 *      would restart every time the caller passes a new arrow (i.e. every
 *      render).  Instead we store `callback` in a ref that's updated on
 *      every render, and the interval always calls `ref.current()`.
 *      Result: the interval keeps ticking, but always calls the LATEST
 *      function.
 *
 *   2. PAUSE / RESUME: When `delay` is `null`, we skip the effect body
 *      entirely (no setInterval call).  When `delay` changes back to a
 *      number, the effect re-runs and starts a fresh interval.
 *
 * WHY can't you just put `callback` in the dep array?
 *   → Every render creates a new closure → the dep array always "changes"
 *     → the effect tears down and re-creates the interval every render.
 *     That's the regression the hint warns about: the timer visibly
 *     resets on every keystroke.
 *
 * @param callback  the function to call on each tick — always latest
 * @param delay     ms between ticks, or `null` to pause
 */
export function useInterval(
  callback: () => void,
  delay: number | null
): void {
  const savedCallback = useRef(callback);

  // Always keep the ref pointing at the latest callback
  // (no useEffect needed — this assignment is synchronous during render)
  savedCallback.current = callback;

  useEffect(() => {
    // delay === null → paused; don't start an interval
    if (delay === null) return;

    const id = setInterval(() => savedCallback.current(), delay);

    return () => clearInterval(id);
  }, [delay]); // ← ONLY delay; callback freshness is handled by the ref
}
