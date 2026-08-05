import { useState, useEffect, useRef } from "react";

/**
 * P5 — CORE
 *
 * Write a two-line effect that causes an infinite loop ON PURPOSE,
 * then fix it.
 *
 * THE BUG (commented out — uncomment to see the loop):
 *
 *   useEffect(() => {
 *     setCount(count + 1);   // ← sets state…
 *   }, [count]);             // ← …which is in the deps → re-run → loop!
 *
 * WHY it loops:
 *   1. Effect runs, calls setCount → state changes.
 *   2. React re-renders, sees `count` changed (it's in deps).
 *   3. Effect runs again → step 1 → infinite loop.
 *
 * THE FIX — three valid approaches:
 *   A. Remove the dep: `[]` — run once on mount only.
 *   B. Remove the state set from the effect entirely.
 *   C. Guard with a condition so it doesn't set every time.
 *
 * DEEPER — an object/array LITERAL in the dep array also loops:
 *   useEffect(() => { ... }, [{ foo: 1 }])
 *   Every render creates a new object reference → deps always "change".
 *   Fix: useMemo, or move the literal outside the component.
 *
 * CHECK  The fixed version's effect fires a bounded number of times
 *        (its log fires once on mount, not endlessly).
 */
export function P5InfiniteLoopDemo() {
  const [count, setCount] = useState(0);
  const effectRunCount = useRef(0);

  // ═══════════════════════════════════════════════════
  //  THE BUGGY VERSION (uncomment to see the infinite loop)
  // ═══════════════════════════════════════════════════
  //
  // useEffect(() => {
  //   console.log("P5 BUGGY effect fired — this will repeat forever!");
  //   setCount(count + 1);  // sets state that's also in deps
  // }, [count]);            // count changes → effect re-runs → loop

  // ═══════════════════════════════════════════════════
  //  THE FIXED VERSION — runs once on mount, no loop
  // ═══════════════════════════════════════════════════
  useEffect(() => {
    effectRunCount.current += 1;
    console.log(
      `P5 FIXED effect fired (run #${effectRunCount.current}) — only once!`
    );
    setCount(42); // safe: no dependency on `count`
  }, []); // ← empty deps: mount only, no loop

  return (
    <div style={{ border: "1px solid #555", padding: 16, borderRadius: 8 }}>
      <h4>P5 · Infinite Loop (Bug → Fix)</h4>

      <div
        style={{
          background: "#2d1b1b",
          padding: 12,
          borderRadius: 4,
          marginBottom: 12,
          fontFamily: "monospace",
          fontSize: 13,
        }}
      >
        <p style={{ color: "#ff6b6b", margin: 0 }}>
          {"//"} BUGGY — infinite loop:
        </p>
        <p style={{ color: "#ccc", margin: "4px 0" }}>
          useEffect(() =&gt; {"{"} setCount(count + 1); {"}"}, [count]);
        </p>
        <p style={{ color: "#ff6b6b", margin: "4px 0 0" }}>
          {"//"} count changes → effect re-runs → setCount → count changes → …
        </p>
      </div>

      <div
        style={{
          background: "#1b2d1b",
          padding: 12,
          borderRadius: 4,
          marginBottom: 12,
          fontFamily: "monospace",
          fontSize: 13,
        }}
      >
        <p style={{ color: "#6bff6b", margin: 0 }}>
          {"//"} FIXED — runs once:
        </p>
        <p style={{ color: "#ccc", margin: "4px 0" }}>
          useEffect(() =&gt; {"{"} setCount(42); {"}"}, []);
        </p>
        <p style={{ color: "#6bff6b", margin: "4px 0 0" }}>
          {"//"} empty deps → no re-trigger
        </p>
      </div>

      <p>
        Count: <strong>{count}</strong> (set to 42 once on mount)
      </p>
      <p>
        Effect ran: <strong>{effectRunCount.current}</strong> time(s)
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
          DEEPER — An object/array literal in the dep array is a new value
          every render — why does that also loop, and how do you stabilize it?
        </p>
        <p style={{ margin: "8px 0 0" }}>
          <strong>Why it loops:</strong> React compares deps with{" "}
          <code>Object.is()</code>, which checks reference identity.
          Writing <code>{"useEffect(() => { ... }, [{ foo: 1 }])"}</code>{" "}
          creates a <strong>brand-new object</strong> on every render.
          Even though <code>{`{ foo: 1 }`}</code> is "the same" by value,
          it's a different reference each time → deps always "change" →
          effect re-runs → if the effect sets state → re-render → new
          object → infinite loop.
        </p>
        <p style={{ margin: "8px 0 0" }}>
          <strong>How to stabilize:</strong> (a){" "}
          <code>useMemo(() =&gt; ({`{ foo: 1 }`}), [])</code> — memoize the
          object so the same reference is reused. (b) Move the literal{" "}
          <strong>outside the component</strong> as a module-level constant.
          (c) Destructure the object and put only the primitive values in
          deps: <code>[foo]</code> instead of <code>[obj]</code>. Same
          applies to arrays — <code>[1, 2, 3]</code> as a dep is a new
          array every render.
        </p>
      </div>
    </div>
  );
}
