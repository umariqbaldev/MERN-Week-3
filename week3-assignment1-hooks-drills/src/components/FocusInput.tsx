import { useRef, useEffect, useState } from "react";

/**
 * FocusInput — demonstrates two useRef patterns that do NOT cause
 * re-renders:
 *
 *   1. DOM ref  → focuses the <input> on mount via inputRef.current.focus()
 *   2. Render counter → a useRef<number> that increments every render.
 *      Because mutating ref.current does NOT trigger a re-render, the
 *      counter is a passive observer — it proves useRef is side-effect-free.
 *
 * ACCEPTANCE CRITERIA PROOF:
 *   • Clicking "Force re-render" bumps the state counter and triggers a
 *     render.  The render-count ref increments in lockstep, but it never
 *     CAUSES a render itself — if it did, you'd see the counter run away.
 *   • The input is focused on mount without any state change.
 */
export function FocusInput() {
  // --- 1. DOM ref: focus the input on mount ---
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // .focus() is a side-effect that reads the DOM — no state change needed
    inputRef.current?.focus();
  }, []); // once on mount

  // --- 2. Render-count ref (never triggers a re-render) ---
  const renderCount = useRef(0);
  renderCount.current += 1; // mutating .current — React doesn't know or care

  // --- A piece of state just so we can force a re-render to prove it ---
  const [clicks, setClicks] = useState(0);

  return (
    <div style={{ border: "1px solid #555", padding: 16, borderRadius: 8 }}>
      <h3>useRef Demo (no re-renders)</h3>

      <label>
        Auto-focused input:{" "}
        <input
          ref={inputRef}
          placeholder="I was focused on mount"
          style={{ padding: 4 }}
        />
      </label>

      <div style={{ marginTop: 12 }}>
        <button onClick={() => setClicks((c) => c + 1)}>
          Force re-render (clicked {clicks}×)
        </button>
      </div>

      <p style={{ marginTop: 8 }}>
        Render count (via useRef): <strong>{renderCount.current}</strong>
      </p>
      <p style={{ fontSize: 12, color: "#888" }}>
        The render count increments when you click the button, but the ref
        itself never triggers a re-render — it's a passive counter. If it
        were <code>useState</code>, each increment would cause another render
        (infinite loop).
      </p>
    </div>
  );
}
