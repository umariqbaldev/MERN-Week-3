import { useState } from "react";
import { useDebouncedValue } from "../hooks/useDebouncedValue";

/**
 * DebouncedSearchDemo — proves `useDebouncedValue` works:
 *
 *   • Type quickly — "raw" value updates on every keystroke, but
 *     "debounced" value only updates once you stop typing for 500 ms.
 *   • The hook is generic (works with any T) and reusable — this is
 *     not dead code; it is the exact hook the Country Explorer search
 *     box will use in Assignment 2.
 */
export function DebouncedSearchDemo() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 500);

  return (
    <div style={{ border: "1px solid #555", padding: 16, borderRadius: 8 }}>
      <h3>useDebouncedValue Demo</h3>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type quickly, then stop…"
        style={{ padding: 4, width: "100%", maxWidth: 320 }}
      />

      <p>
        Raw value: <code>{query || "(empty)"}</code>
      </p>
      <p>
        Debounced (500 ms): <strong>{debouncedQuery || "(empty)"}</strong>
      </p>
      <p style={{ fontSize: 12, color: "#888" }}>
        The debounced value lags behind because{" "}
        <code>useDebouncedValue</code> waits for 500 ms of silence before
        updating. Cleanup (<code>clearTimeout</code>) cancels intermediate
        timers so only the last keystroke fires.
      </p>
    </div>
  );
}
