import { useState, useEffect } from "react";

/**
 * P2 — WARM-UP
 *
 * Write the interval-cleanup skeleton: a useEffect that starts
 * setInterval and returns a cleanup that clears it.
 * What goes in the dep array, and why []?
 *
 * ANSWER:
 *   deps = [] → the effect runs exactly once on mount and the cleanup
 *   runs exactly once on unmount.  If we put anything in the deps
 *   (like `count`), the effect would re-run on every change — tearing
 *   down the old interval and creating a new one each time.
 *
 *   We avoid needing `count` in the deps by using the updater form
 *   `setCount(c => c + 1)` instead of `setCount(count + 1)`.
 *
 * CHECK  Unmounting stops the interval (a console log fires once);
 *        no second interval spawns on re-render.
 */
export function P2IntervalDemo() {
  const [count, setCount] = useState(0);
  const [mounted, setMounted] = useState(true);

  return (
    <div style={{ border: "1px solid #555", padding: 16, borderRadius: 8 }}>
      <h4>P2 · Interval + Cleanup Skeleton</h4>
      <button onClick={() => setMounted((v) => !v)} style={{ marginBottom: 8 }}>
        {mounted ? "Unmount" : "Mount"}
      </button>
      {mounted && <Timer />}
      {!mounted && (
        <p style={{ color: "#888", fontStyle: "italic" }}>
          Check console → <code>"P2 cleanup: interval cleared"</code>
        </p>
      )}
      <p style={{ fontSize: 12, color: "#888", marginTop: 8 }}>
        Parent re-renders don't matter — the count below is from the
        parent: <strong>{count}</strong>{" "}
        <button onClick={() => setCount((c) => c + 1)}>bump parent</button>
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
          DEEPER — If <code>fn</code> reads state, <code>[]</code> deps can
          make it stale — how do you keep it fresh without recreating the
          interval every render?
        </p>
        <p style={{ margin: "8px 0 0" }}>
          Two approaches: <strong>(a) updater form</strong> — instead of{" "}
          <code>setTicks(ticks + 1)</code> (which closes over a stale{" "}
          <code>ticks</code>), write{" "}
          <code>setTicks(t =&gt; t + 1)</code>. The updater always receives
          the latest state from React, so the callback never goes stale even
          with <code>[]</code> deps. <strong>(b) ref pattern</strong> — store
          the callback in a <code>useRef</code> and update the ref on every
          render (see P7's <code>useInterval</code>). The interval calls{" "}
          <code>ref.current()</code>, which always points to the latest
          closure. Approach (b) is the general solution when the callback
          does more than just set state.
        </p>
      </div>
    </div>
  );
}

/** The actual interval skeleton */
function Timer() {
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    console.log("P2 mounted: starting interval");

    const id = setInterval(() => {
      setTicks((t) => t + 1); // updater form — no `ticks` in deps
    }, 1000);

    return () => {
      clearInterval(id);
      console.log("P2 cleanup: interval cleared");
    };
  }, []); // ← empty: mount once, clean up on unmount

  return <p>Ticks: {ticks}</p>;
}
