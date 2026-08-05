import { useState } from "react";
import { usePrevious } from "../../hooks/usePrevious";

/**
 * P4 — CORE
 *
 * Write usePrevious<T>(value) returning the value from the previous
 * render via a useRef — without causing a re-render.
 *
 * WHY does reading ref.current during render return the PREVIOUS value?
 *   → useEffect runs AFTER the render is painted.  During the current
 *     render, ref.current still holds whatever the last effect wrote —
 *     which is the value from the previous render.  After paint, the
 *     effect updates ref.current to the current value, ready for next time.
 *
 * CHECK  Rendering with 1 then 2 makes usePrevious return 1 on the
 *        second render; updating the ref never re-renders.
 */
export function P4PreviousDemo() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div style={{ border: "1px solid #555", padding: 16, borderRadius: 8 }}>
      <h4>P4 · usePrevious</h4>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <p>
        Current: <strong>{count}</strong>
      </p>
      <p>
        Previous: <strong>{prevCount ?? "undefined (first render)"}</strong>
      </p>
      <p style={{ fontSize: 12, color: "#888" }}>
        Click the button — previous always trails current by one step.
        The ref update never triggers a re-render.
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
          DEEPER — Why does reading <code>ref.current</code> during render
          return the <em>previous</em> value, given the effect runs after
          paint?
        </p>
        <p style={{ margin: "8px 0 0" }}>
          React's render cycle has a strict order:{" "}
          <strong>render → paint → effects</strong>. When the component
          renders with a new value (say <code>2</code>), we read{" "}
          <code>ref.current</code> during the render phase — but the{" "}
          <code>useEffect</code> that writes the new value into the ref
          hasn't run yet (it's scheduled for after paint). So{" "}
          <code>ref.current</code> still holds whatever the <em>last</em>{" "}
          effect wrote, which is <code>1</code> (the previous value). After
          paint, the effect fires and sets <code>ref.current = 2</code>,
          ready for the next render. This "lag" is the entire mechanism — the
          ref always holds the value from one render ago because effects run
          one phase behind.
        </p>
      </div>
    </div>
  );
}
