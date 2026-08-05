import { useState } from "react";

// ── Graded assignment components ──
import { IntervalTimer } from "./components/IntervalTimer";
import { FocusInput } from "./components/FocusInput";
import { DebouncedSearchDemo } from "./components/DebouncedSearchDemo";
import { ToggleDemo } from "./components/ToggleDemo";

// ── Practice problem components ──
import { P1ToggleDemo } from "./components/practice/P1ToggleDemo";
import { P2IntervalDemo } from "./components/practice/P2IntervalDemo";
import { P3DebouncedDemo } from "./components/practice/P3DebouncedDemo";
import { P4PreviousDemo } from "./components/practice/P4PreviousDemo";
import { P5InfiniteLoopDemo } from "./components/practice/P5InfiniteLoopDemo";
import { P6EventListenerDemo } from "./components/practice/P6EventListenerDemo";
import { P7UseIntervalDemo } from "./components/practice/P7UseIntervalDemo";
import { P8CleanupAudit } from "./components/practice/P8CleanupAudit";

import "./App.css";

/**
 * Week 3 — Assignment 1: Hooks Drills
 *
 * THREE GRADED DELIVERABLES:
 *   1. useEffect + cleanup   → IntervalTimer
 *   2. useRef (no re-render) → FocusInput
 *   3. Custom hooks           → useDebouncedValue & useToggle
 *
 * EIGHT PRACTICE PROBLEMS (P1–P8):
 *   Warm-up: P1 (useToggle), P2 (interval skeleton)
 *   Core:    P3 (useDebouncedValue), P4 (usePrevious), P5 (infinite loop), P6 (useEventListener)
 *   Challenge: P7 (useInterval), P8 (cleanup audit)
 */
function App() {
  const [showTimer, setShowTimer] = useState(true);
  const [showPractice, setShowPractice] = useState(true);

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 24 }}>
      <h1>Week 3 · Assignment 1 — Hooks Drills</h1>

      {/* ═══════════════════════════════════════════════════════
          GRADED ASSIGNMENT
          ═══════════════════════════════════════════════════════ */}
      <h2 style={{ borderBottom: "2px solid #4ecdc4", paddingBottom: 4 }}>
        Graded Assignment
      </h2>

      {/* ─── 1. useEffect + Cleanup ──────────────────────── */}
      <section style={{ marginBottom: 24 }}>
        <h3>1. useEffect + Cleanup</h3>
        <button
          onClick={() => setShowTimer((v) => !v)}
          style={{ marginBottom: 12 }}
        >
          {showTimer ? "Unmount Timer ▼" : "Mount Timer ▲"}
        </button>
        {showTimer && <IntervalTimer />}
        {!showTimer && (
          <p style={{ color: "#888", fontStyle: "italic" }}>
            Timer unmounted — check console for{" "}
            <code>"IntervalTimer cleanup: interval cleared"</code>
          </p>
        )}
      </section>

      {/* ─── 2. useRef (no re-render) ────────────────────── */}
      <section style={{ marginBottom: 24 }}>
        <h3>2. useRef (no re-renders)</h3>
        <FocusInput />
      </section>

      {/* ─── 3. Custom Hooks ─────────────────────────────── */}
      <section style={{ marginBottom: 24 }}>
        <h3>3. Custom Hooks</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <DebouncedSearchDemo />
          <ToggleDemo />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          PRACTICE PROBLEMS (P1–P8)
          ═══════════════════════════════════════════════════════ */}
      <h2
        style={{
          borderBottom: "2px solid #4ecdc4",
          paddingBottom: 4,
          marginTop: 48,
          cursor: "pointer",
        }}
        onClick={() => setShowPractice((v) => !v)}
      >
        Practice Problems (P1–P8){" "}
        <span style={{ fontSize: 14, color: "#888" }}>
          {showPractice ? "▼ collapse" : "▶ expand"}
        </span>
      </h2>

      {showPractice && (
        <>
          {/* ─── WARM-UP ─────────────────────────────────── */}
          <h3 style={{ color: "#4ecdc4" }}>Warm-Up</h3>
          <div
            style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}
          >
            <P1ToggleDemo />
            <P2IntervalDemo />
          </div>

          {/* ─── CORE ────────────────────────────────────── */}
          <h3 style={{ color: "#4ecdc4" }}>Core</h3>
          <div
            style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}
          >
            <P3DebouncedDemo />
            <P4PreviousDemo />
            <P5InfiniteLoopDemo />
            <P6EventListenerDemo />
          </div>

          {/* ─── CHALLENGE ───────────────────────────────── */}
          <h3 style={{ color: "#4ecdc4" }}>Challenge</h3>
          <div
            style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}
          >
            <P7UseIntervalDemo />
            <P8CleanupAudit />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
