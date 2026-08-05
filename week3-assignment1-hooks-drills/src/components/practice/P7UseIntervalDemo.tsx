import { useState } from "react";
import { useInterval } from "../../hooks/useInterval";

/**
 * P7 — CHALLENGE
 *
 * Design useInterval(callback, delay) where delay = null pauses it
 * and the latest callback always runs (no stale closure).
 *
 * This demo lets you:
 *   • Start / pause the counter (delay toggles between 1000 and null)
 *   • Change the speed (500ms / 1000ms / 2000ms)
 *   • Verify the callback always sees the latest `count` (no stale closure)
 *
 * CHECK  Changing callback (by changing step) doesn't restart the
 *        interval; delay = null stops a running tick.
 */
export function P7UseIntervalDemo() {
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1000);
  const [step, setStep] = useState(1);

  // delay is `null` when paused → useInterval skips the setInterval call
  useInterval(
    () => {
      // This closure reads `step` — if the ref weren't keeping it fresh,
      // changing step mid-run would have no effect (stale closure).
      setCount((c) => c + step);
    },
    running ? speed : null
  );

  return (
    <div style={{ border: "1px solid #555", padding: 16, borderRadius: 8 }}>
      <h4>P7 · useInterval (challenge)</h4>

      <p>
        Count: <strong>{count}</strong>{" "}
        <span style={{ fontSize: 12, color: "#888" }}>
          (incrementing by {step} every {speed}ms)
        </span>
      </p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={() => setRunning((r) => !r)}>
          {running ? "⏸ Pause" : "▶ Resume"}
        </button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>

      <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
        <label>
          Speed:{" "}
          <select
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          >
            <option value={500}>500ms (fast)</option>
            <option value={1000}>1000ms</option>
            <option value={2000}>2000ms (slow)</option>
          </select>
        </label>
        <label>
          Step:{" "}
          <select value={step} onChange={(e) => setStep(Number(e.target.value))}>
            <option value={1}>+1</option>
            <option value={5}>+5</option>
            <option value={10}>+10</option>
          </select>
        </label>
      </div>

      <p style={{ fontSize: 12, color: "#888", marginTop: 8 }}>
        Change the step while running — the counter immediately uses the
        new step value (no stale closure). Pause sets delay to{" "}
        <code>null</code>, which stops the interval without clearing the count.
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
          DEEPER — Why can't you just put <code>callback</code> in the
          effect's dep array — what regression does that reintroduce?
        </p>
        <p style={{ margin: "8px 0 0" }}>
          <strong>The regression:</strong> The caller typically passes an
          inline arrow — <code>{"() => setCount(c => c + step)"}</code> —
          which is a <strong>new function every render</strong>. If{" "}
          <code>callback</code> is in the dep array, every render means:
          cleanup (clearInterval) → new setInterval. The interval{" "}
          <strong>resets to zero on every render</strong>. You'd see the
          timer visibly stutter or restart on any state change (typing,
          clicking, anything that causes a parent re-render).
        </p>
        <p style={{ margin: "8px 0 0" }}>
          <strong>The ref solves it:</strong> By storing <code>callback</code>{" "}
          in a ref (<code>savedCallback.current = callback</code> on every
          render), we separate <em>what</em> the interval does from{" "}
          <em>when</em> it ticks. The effect depends only on{" "}
          <code>delay</code>, so the interval is created once and ticks
          steadily. Each tick calls <code>savedCallback.current()</code>,
          which always points to the latest closure — no stale state, no
          restart.
        </p>
      </div>
    </div>
  );
}
