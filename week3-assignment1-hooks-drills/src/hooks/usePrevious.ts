import { useRef, useEffect } from "react";

/**
 * usePrevious — returns the value from the *previous* render.
 *
 * How it works (the order matters!):
 *   1. Component renders with the new `value`.
 *   2. During render, we read `ref.current` — this is still the OLD
 *      value because the effect from step 3 hasn't run yet.
 *   3. After paint, the useEffect fires and writes the NEW value
 *      into `ref.current`, ready for the next render.
 *
 * Why useRef and not useState?
 *   → Mutating `ref.current` does NOT trigger a re-render.
 *     If we used `setState` inside the effect, it would schedule
 *     another render, causing an infinite update loop.
 *
 * On the very first render, `ref.current` is `undefined` because no
 * effect has run yet — that's the correct "no previous value" signal.
 *
 * @param value  the value to track
 * @returns      the value from the previous render, or undefined on first render
 */
export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);

  useEffect(() => {
    ref.current = value; // runs AFTER render → stores for next time
  }, [value]);

  return ref.current; // read DURING render → still the old value
}
