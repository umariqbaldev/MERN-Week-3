import { useState, useEffect } from "react";

/**
 * IntervalTimer — demonstrates useEffect with a correct dependency
 * array (`[]`) and a cleanup function (`clearInterval`).
 *
 * ACCEPTANCE CRITERIA PROOF:
 *   • Dep array is `[]` → the effect runs once on mount, no infinite loop.
 *   • Cleanup returns `() => clearInterval(id)` → when the component
 *     unmounts the interval is stopped (verified by the console log).
 *   • Toggle the "Show Timer" button in App to mount/unmount — watch
 *     the console for "IntervalTimer cleanup: interval cleared".
 */
export function IntervalTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log("IntervalTimer mounted: starting interval");

    const id = setInterval(() => {
      // updater form so we always read the latest `seconds`
      // without adding `seconds` to the dep array
      setSeconds((s) => s + 1);
    }, 1000);

    // Cleanup — runs on unmount
    return () => {
      clearInterval(id);
      console.log("IntervalTimer cleanup: interval cleared");
    };
  }, []); // ← empty dep array: run once on mount, clean up on unmount

  return (
    <div style={{ border: "1px solid #555", padding: 16, borderRadius: 8 }}>
      <h3>useEffect + Cleanup Demo</h3>
      <p>
        Elapsed: <strong>{seconds}</strong> second{seconds !== 1 && "s"}
      </p>
      <p style={{ fontSize: 12, color: "#888" }}>
        Unmount this component (toggle button above) and check the console —
        you'll see <code>"IntervalTimer cleanup: interval cleared"</code>.
      </p>
    </div>
  );
}
