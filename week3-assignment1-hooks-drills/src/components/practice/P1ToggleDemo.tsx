import { useToggle } from "../../hooks/useToggle";

/**
 * P1 — WARM-UP
 *
 * Write useToggle(initial = false) returning [on, toggle]
 * where toggle flips the boolean.
 *
 * WHY the updater form `setOn(v => !v)` inside a memoized callback?
 *   → It reads the latest value from React's internal state, not from
 *     the closure.  That means `toggle` never depends on `on`, so
 *     useCallback's dep array stays `[]` and the function identity is
 *     stable across renders.  If we wrote `setOn(!on)` we'd need `on`
 *     in the deps, creating a new function every toggle.
 *
 * CHECK  Calling toggle twice returns to the original value;
 *        toggle's identity is stable across renders.
 */
export function P1ToggleDemo() {
  const [on, toggle] = useToggle(false);

  return (
    <div style={{ border: "1px solid #555", padding: 16, borderRadius: 8 }}>
      <h4>P1 · useToggle</h4>
      <p>
        Value: <strong>{on ? "ON" : "OFF"}</strong>
      </p>
      <button onClick={toggle}>Toggle</button>

      <div
        style={{
          marginTop: 12,
          padding: 12,
          background: "#1a2e2e",
          borderLeft: "3px solid #4ecdc4",
          borderRadius: 4,
          fontSize: 13,
        }}
      >
        <p style={{ margin: 0, fontWeight: "bold", color: "#4ecdc4" }}>
          DEEPER — Why use <code>setOn(v =&gt; !v)</code> instead of{" "}
          <code>setOn(!on)</code> inside a memoized callback?
        </p>
        <p style={{ margin: "8px 0 0" }}>
          If we wrote <code>setOn(!on)</code>, the callback would close over
          the current value of <code>on</code>. That means <code>on</code>{" "}
          must be in <code>useCallback</code>'s dep array — and every time{" "}
          <code>on</code> changes, React creates a <strong>new</strong>{" "}
          function. The updater form <code>setOn(v =&gt; !v)</code> reads the
          latest value directly from React's internal state queue, so the
          callback never depends on <code>on</code>. Dep array stays{" "}
          <code>[]</code>, function identity is stable forever, and any child
          receiving <code>toggle</code> as a prop won't re-render
          unnecessarily.
        </p>
      </div>
    </div>
  );
}
