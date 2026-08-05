import { useState, useEffect } from "react";

/**
 * useDebouncedValue — returns `value` only after it stops changing
 * for `delay` ms.
 *
 * How it works:
 *   1. Every time `value` or `delay` changes, we schedule a setTimeout
 *      that writes the latest value into local state after `delay` ms.
 *   2. The cleanup clears that timeout, so rapid changes never fire —
 *      only the final one survives.
 *
 * This is the exact hook the Country Explorer search box needs.
 *
 * @param value  the fast-changing input (e.g. keystrokes)
 * @param delay  milliseconds to wait (default 300)
 * @returns      the debounced value
 */
export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);

    // Cleanup: cancel the pending timeout whenever value/delay changes
    // or the component unmounts — prevents stale updates.
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
