import { useState } from "react";
import { useDebouncedValue } from "../../hooks/useDebouncedValue";

/**
 * P3 — CORE
 *
 * Write useDebouncedValue<T>(value, delay) returning value only after
 * it stops changing for delay ms.
 *
 * HOW IT WORKS:
 *   A useEffect sets a setTimeout that writes the latest value into
 *   state after `delay` ms.  The cleanup clears the timeout, so rapid
 *   changes cancel intermediate timers — only the final one survives.
 *
 * CHECK  Changing value 5 times within the delay yields exactly one
 *        final update; the cleanup prevents stale timeout firing after
 *        a newer one starts.
 *
 * DEEPER — what dep-array bug makes it fire on every render?
 *   If you wrote deps as `[value, delay, debounced]` — adding the
 *   output state to the dep array — the effect re-runs when debounced
 *   updates, creating an infinite loop.  Deps must be [value, delay] only.
 */
export function P3DebouncedDemo() {
  const [text, setText] = useState("");
  const debounced = useDebouncedValue(text, 500);

  return (
    <div style={{ border: "1px solid #555", padding: 16, borderRadius: 8 }}>
      <h4>P3 · useDebouncedValue</h4>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type fast, then stop for 500ms…"
        style={{ padding: 4, width: "100%", maxWidth: 320 }}
      />
      <p>
        Raw: <code>{text || "(empty)"}</code>
      </p>
      <p>
        Debounced: <strong>{debounced || "(empty)"}</strong>
      </p>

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
          DEEPER — What dep-array bug makes it fire on every render, and how
          does the cleanup prevent a stale timeout firing after a newer one
          starts?
        </p>
        <p style={{ margin: "8px 0 0" }}>
          <strong>Bug:</strong> If you add <code>debounced</code> (the output
          state) to the dep array — <code>[value, delay, debounced]</code> —
          the effect re-runs every time <code>debounced</code> updates,
          which immediately schedules another timeout, creating an infinite
          loop. Deps must be <code>[value, delay]</code> only.
        </p>
        <p style={{ margin: "8px 0 0" }}>
          <strong>Stale prevention:</strong> Each time <code>value</code>{" "}
          changes, the cleanup from the <em>previous</em> effect runs first
          and calls <code>clearTimeout</code>, cancelling the old timer
          before the new one is scheduled. So if the user types 5 characters
          in 200ms, the first 4 timeouts are cancelled by cleanup, and only
          the 5th one survives to actually call <code>setDebounced</code>.
        </p>
      </div>
    </div>
  );
}
