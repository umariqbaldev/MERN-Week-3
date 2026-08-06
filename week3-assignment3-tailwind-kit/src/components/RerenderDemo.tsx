import { useState, useCallback, useMemo, memo } from "react";
import { useRenderCount } from "../hooks/useRenderCount";

/* ───────────────────────────────────────────
 * Child: a memoized Card that shows its render count.
 * It re-renders ONLY when its props actually change.
 * ─────────────────────────────────────────── */
interface ExpensiveChildProps {
  label: string;
  style: React.CSSProperties;
  onClick: () => void;
}

const ExpensiveChild = memo(function ExpensiveChild({
  label,
  style,
  onClick,
}: ExpensiveChildProps) {
  const renders = useRenderCount();
  return (
    <div
      style={style}
      className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-600 dark:bg-gray-700"
    >
      <span className="text-gray-800 dark:text-gray-200">{label}</span>
      <div className="flex items-center gap-3">
        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-900 dark:text-amber-200">
          renders: {renders}
        </span>
        <button
          onClick={onClick}
          className="rounded bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
        >
          Click me
        </button>
      </div>
    </div>
  );
});

/* ───────────────────────────────────────────
 * BROKEN: Inline object + inline function create new references
 * every render → memo can't bail out → child re-renders on
 * EVERY parent state change, even unrelated ones.
 * ─────────────────────────────────────────── */
function BrokenParent() {
  const [count, setCount] = useState(0);
  const renders = useRenderCount();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600 dark:text-gray-400">
          Parent renders: <strong>{renders}</strong>
        </span>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="rounded bg-gray-200 px-3 py-1 text-sm text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200"
        >
          Increment parent count: {count}
        </button>
      </div>

      {/* BUG: inline style={{ margin: 8 }} → new object every render */}
      {/* BUG: inline () => {} → new function every render */}
      <ExpensiveChild
        label="Broken child (inline props)"
        style={{ margin: 8 }}
        onClick={() => console.log("clicked")}
      />

      <p className="text-xs text-red-600 dark:text-red-400">
        Click &quot;Increment parent count&quot; — the child&apos;s render count goes up
        even though nothing about it changed. The inline <code className="text-xs">style=&#123;&#123; margin: 8 &#125;&#125;</code> and{" "}
        <code className="text-xs">onClick=&#123;() =&gt; ...&#125;</code> create new references every render,
        defeating <code className="text-xs">React.memo</code>.
      </p>
    </div>
  );
}

/* ───────────────────────────────────────────
 * FIXED: useMemo stabilises the style object, useCallback
 * stabilises the handler → memo sees same references →
 * child skips re-renders when parent count changes.
 * ─────────────────────────────────────────── */
function FixedParent() {
  const [count, setCount] = useState(0);
  const renders = useRenderCount();

  // Stable object reference — only recomputed if deps change (none here).
  const stableStyle = useMemo<React.CSSProperties>(() => ({ margin: 8 }), []);

  // Stable function reference — only recomputed if deps change (none here).
  const stableOnClick = useCallback(() => {
    console.log("clicked");
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600 dark:text-gray-400">
          Parent renders: <strong>{renders}</strong>
        </span>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="rounded bg-gray-200 px-3 py-1 text-sm text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200"
        >
          Increment parent count: {count}
        </button>
      </div>

      <ExpensiveChild
        label="Fixed child (stable props)"
        style={stableStyle}
        onClick={stableOnClick}
      />

      <p className="text-xs text-green-600 dark:text-green-400">
        Click &quot;Increment parent count&quot; — the child&apos;s render count stays at 1.
        <code className="text-xs"> useMemo</code> stabilises the style object and{" "}
        <code className="text-xs">useCallback</code> stabilises the handler, so{" "}
        <code className="text-xs">React.memo</code> sees the same references and bails out.
      </p>
    </div>
  );
}

/* ───────────────────────────────────────────
 * Public demo: side-by-side broken vs. fixed
 * ─────────────────────────────────────────── */
export function RerenderDemo() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border-2 border-red-200 bg-red-50 p-5 dark:border-red-800 dark:bg-red-900/20">
        <h3 className="mb-3 text-base font-semibold text-red-700 dark:text-red-300">
          Before (broken) — inline object &amp; function props
        </h3>
        <BrokenParent />
      </div>

      <div className="rounded-xl border-2 border-green-200 bg-green-50 p-5 dark:border-green-800 dark:bg-green-900/20">
        <h3 className="mb-3 text-base font-semibold text-green-700 dark:text-green-300">
          After (fixed) — useMemo &amp; useCallback
        </h3>
        <FixedParent />
      </div>
    </div>
  );
}
