import { useState } from "react";
import { useEventListener } from "../../hooks/useEventListener";

/**
 * P6 — CORE
 *
 * Write useEventListener(target, type, handler) that adds a listener
 * on mount and removes it on unmount.
 *
 * This demo tracks:
 *   1. Window resize → shows current width × height
 *   2. Keydown       → shows the last key pressed
 *
 * CHECK  Unmount removes the listener (no double-fire after remount);
 *        the same handler reference is added and removed.
 *
 * DEEPER — if handler is a fresh arrow each render, the effect
 *   re-subscribes constantly.  We fix this with a ref inside the hook
 *   so the caller can freely pass inline arrows.
 */
export function P6EventListenerDemo() {
  const [size, setSize] = useState({
    w: window.innerWidth,
    h: window.innerHeight,
  });
  const [lastKey, setLastKey] = useState<string>("(none yet)");

  // Inline arrows are fine — the hook stores them in a ref
  useEventListener(window, "resize", () => {
    setSize({ w: window.innerWidth, h: window.innerHeight });
  });

  useEventListener(window, "keydown", (e) => {
    setLastKey((e as KeyboardEvent).key);
  });

  return (
    <div style={{ border: "1px solid #555", padding: 16, borderRadius: 8 }}>
      <h4>P6 · useEventListener</h4>
      <p>
        Window size: <strong>{size.w} × {size.h}</strong>{" "}
        <span style={{ fontSize: 12, color: "#888" }}>(resize to update)</span>
      </p>
      <p>
        Last key pressed: <strong>{lastKey}</strong>{" "}
        <span style={{ fontSize: 12, color: "#888" }}>(press any key)</span>
      </p>
      <p style={{ fontSize: 12, color: "#888" }}>
        Check the console when this component unmounts — you'll see
        "removed" logs for both listeners.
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
          DEEPER — If <code>handler</code> is a fresh arrow each render, the
          effect re-subscribes constantly — how does a ref or{" "}
          <code>useCallback</code> fix it?
        </p>
        <p style={{ margin: "8px 0 0" }}>
          <strong>The problem:</strong> An inline arrow like{" "}
          <code>{"(e) => setLastKey(e.key)"}</code> is a new function object
          every render. If <code>handler</code> is in the dep array, the
          effect sees a "changed" dep every render → removes the old
          listener → adds a new one → every single render. That's wasteful
          and can cause subtle timing bugs.
        </p>
        <p style={{ margin: "8px 0 0" }}>
          <strong>Fix 1 — ref (our approach):</strong> Store the handler in
          a <code>useRef</code> that's updated on every render. The effect
          attaches a <strong>stable wrapper</strong>{" "}
          <code>{"(e) => savedHandler.current(e)"}</code> whose identity
          never changes. The wrapper always calls the latest handler through
          the ref. Deps become <code>[target, type]</code> only — no
          re-subscribe on handler change.
        </p>
        <p style={{ margin: "8px 0 0" }}>
          <strong>Fix 2 — useCallback:</strong> The caller wraps the handler
          in <code>useCallback</code> to stabilize its identity. This works
          but pushes the burden onto the caller — they must remember to
          memoize. The ref approach is better because the hook is safe by
          default no matter what the caller passes.
        </p>
      </div>
    </div>
  );
}
