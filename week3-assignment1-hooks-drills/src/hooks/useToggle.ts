import { useState, useCallback } from "react";

/**
 * useToggle — a reusable hook that manages a boolean value.
 *
 * @param initial  starting value (defaults to `false`)
 * @returns [on, toggle]
 *   - `on`     — the current boolean
 *   - `toggle` — a stable callback that flips the value
 *
 * `toggle` uses the updater form `setOn(v => !v)` so its identity
 * never changes (empty deps on useCallback) and it always reads the
 * latest value — no stale-closure bugs.
 */
export function useToggle(initial = false): [boolean, () => void] {
  const [on, setOn] = useState(initial);

  // updater form ⇒ no dependency on `on` ⇒ stable function identity
  const toggle = useCallback(() => setOn((v) => !v), []);

  return [on, toggle];
}
