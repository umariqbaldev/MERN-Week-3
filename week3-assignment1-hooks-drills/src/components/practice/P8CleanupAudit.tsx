/**
 * P8 — CHALLENGE
 *
 * List which of your hooks needs which cleanup, and name what leaks
 * if each cleanup is omitted.
 *
 * This component renders the full audit as a visual table.
 */

interface AuditRow {
  hook: string;
  cleanup: string;
  leakWithout: string;
  symptom: string;
}

const AUDIT: AuditRow[] = [
  {
    hook: "useToggle",
    cleanup: "None needed",
    leakWithout: "N/A — pure state, no side effects",
    symptom: "N/A",
  },
  {
    hook: "usePrevious",
    cleanup: "None needed",
    leakWithout: "N/A — ref assignment is synchronous, no subscription",
    symptom: "N/A",
  },
  {
    hook: "useDebouncedValue",
    cleanup: "clearTimeout(timer)",
    leakWithout:
      "Stale timeout fires after unmount, calling setState on an unmounted component",
    symptom:
      'React warning: "Can\'t perform a React state update on an unmounted component"',
  },
  {
    hook: "IntervalTimer (useEffect + setInterval)",
    cleanup: "clearInterval(id)",
    leakWithout:
      "Interval keeps ticking after unmount; callback fires forever in the background",
    symptom:
      "Duplicate logs in console; memory leak; same warning as above if it sets state",
  },
  {
    hook: "useEventListener",
    cleanup: "removeEventListener(type, listener)",
    leakWithout:
      "Listener stays attached; every mount adds another without removing the old one",
    symptom:
      "Growing listener count (visible in DevTools → Elements → Event Listeners); handlers fire multiple times per event",
  },
  {
    hook: "useInterval",
    cleanup: "clearInterval(id)",
    leakWithout:
      "Same as IntervalTimer — interval never stops, callback fires on an unmounted component",
    symptom:
      "Orphaned interval ticks; state updates on unmounted component; memory leak",
  },
];

export function P8CleanupAudit() {
  return (
    <div style={{ border: "1px solid #555", padding: 16, borderRadius: 8 }}>
      <h4>P8 · Cleanup Audit</h4>
      <p style={{ fontSize: 13, color: "#aaa", marginBottom: 12 }}>
        Which hooks need cleanup, what they clean up, and what leaks without it.
      </p>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 13,
          }}
        >
          <thead>
            <tr style={{ borderBottom: "2px solid #555", textAlign: "left" }}>
              <th style={{ padding: 8 }}>Hook</th>
              <th style={{ padding: 8 }}>Cleanup</th>
              <th style={{ padding: 8 }}>What leaks without it</th>
              <th style={{ padding: 8 }}>Observable symptom</th>
            </tr>
          </thead>
          <tbody>
            {AUDIT.map((row) => (
              <tr key={row.hook} style={{ borderBottom: "1px solid #333" }}>
                <td style={{ padding: 8, fontFamily: "monospace" }}>
                  {row.hook}
                </td>
                <td style={{ padding: 8 }}>
                  <code>{row.cleanup}</code>
                </td>
                <td style={{ padding: 8 }}>{row.leakWithout}</td>
                <td style={{ padding: 8, color: "#f0a0a0" }}>
                  {row.symptom}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        style={{
          marginTop: 16,
          padding: 12,
          background: "#1a1a2e",
          borderRadius: 4,
          fontSize: 13,
        }}
      >
        <p style={{ margin: 0, fontWeight: "bold" }}>
          DEEPER — Which of these triggers React's "can't update state on an
          unmounted component" warning?
        </p>
        <p style={{ margin: "8px 0 0" }}>
          Any hook that calls <code>setState</code> inside an asynchronous
          callback (setTimeout, setInterval, fetch .then) after the component
          has unmounted. In our set: <code>useDebouncedValue</code> (setTimeout),{" "}
          <code>IntervalTimer</code> (setInterval), and{" "}
          <code>useInterval</code> (setInterval). The{" "}
          <code>useEventListener</code> hook doesn't set state inside the
          event handler by default, but if the consumer does (as in P6),
          the same warning appears without cleanup.
        </p>
      </div>
    </div>
  );
}
