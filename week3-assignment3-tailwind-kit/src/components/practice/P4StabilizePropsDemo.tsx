import { useState, useMemo, useCallback, memo } from "react";
import { useRenderCount } from "../../hooks/useRenderCount";

/**
 * P4 — useMemo + useCallback to stabilize object/handler props
 * so that a memo-wrapped child actually skips re-renders.
 */

interface ItemCardProps {
  config: { color: string; size: number };
  onSelect: () => void;
  label: string;
}

const ItemCard = memo(function ItemCard({ config, onSelect, label }: ItemCardProps) {
  const renders = useRenderCount();
  return (
    <div
      className="flex items-center justify-between rounded-lg border border-gray-200 p-3 dark:border-gray-600"
      style={{ borderLeftColor: config.color, borderLeftWidth: config.size }}
    >
      <span className="text-sm text-gray-800 dark:text-gray-200">{label}</span>
      <div className="flex items-center gap-2">
        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-900 dark:text-amber-200">
          renders: {renders}
        </span>
        <button
          onClick={onSelect}
          className="rounded bg-blue-600 px-2 py-1 text-xs text-white hover:bg-blue-700"
        >
          Select
        </button>
      </div>
    </div>
  );
});

export function P4StabilizePropsDemo() {
  const [parentCount, setParentCount] = useState(0);
  const [showDeeper, setShowDeeper] = useState(false);

  // ✅ Stable object reference — new object created only when deps change (none here)
  const stableConfig = useMemo(() => ({ color: "#3b82f6", size: 4 }), []);

  // ✅ Stable function reference — same function across renders
  const stableOnSelect = useCallback(() => {
    console.log("Item selected");
  }, []);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P4: useMemo &amp; useCallback — Stabilize Props
      </h4>

      <div className="mb-4">
        <button
          onClick={() => setParentCount((c) => c + 1)}
          className="rounded bg-gray-200 px-4 py-2 text-sm text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200"
        >
          Bump parent count: {parentCount}
        </button>
      </div>

      <div className="space-y-3">
        {/* BROKEN — inline props */}
        <ItemCard
          label="Broken: inline config + handler"
          config={{ color: "#ef4444", size: 4 }}
          onSelect={() => console.log("clicked")}
        />

        {/* FIXED — stable props */}
        <ItemCard
          label="Fixed: useMemo config + useCallback handler"
          config={stableConfig}
          onSelect={stableOnSelect}
        />
      </div>

      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
        <strong>CHECK:</strong> Bump the parent count — the broken child&apos;s render count
        increases every time; the fixed child stays at 1.
      </p>

      {/* DEEPER */}
      <button
        onClick={() => setShowDeeper((v) => !v)}
        className="mt-4 text-sm font-medium text-teal-600 hover:underline dark:text-teal-400"
      >
        {showDeeper ? "Hide" : "Show"} DEEPER
      </button>

      {showDeeper && (
        <div className="mt-3 rounded-lg border-l-4 border-teal-500 bg-teal-50 p-4 text-sm text-gray-800 dark:bg-teal-900/20 dark:text-gray-200">
          <p className="font-semibold">
            When is useMemo/useCallback <em>not</em> worth it? What&apos;s the cost of
            overusing them?
          </p>
          <p className="mt-2">
            <strong>Not worth it when there&apos;s no memo consumer.</strong> If the child
            is not wrapped in <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">React.memo</code> (or doesn&apos;t
            pass the value as a dep to its own hook), stabilizing the reference
            is pointless — the child re-renders anyway because its parent
            re-rendered.
          </p>
          <p className="mt-2">
            <strong>Costs of overusing:</strong>
          </p>
          <p className="mt-1">
            <strong>1. Memory:</strong> Every <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">useMemo</code>/
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">useCallback</code> stores the previous value
            <em> and</em> the previous deps array in memory. For a simple string
            or number, the storage overhead exceeds the value itself.
          </p>
          <p className="mt-1">
            <strong>2. Complexity:</strong> Readers must now mentally track
            dependency arrays and ask &quot;does this invalidate?&quot; for every
            prop. In a team codebase, unnecessary memoization obscures which
            stabilizations actually matter.
          </p>
          <p className="mt-1">
            <strong>3. Stale closures:</strong> A <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">useCallback</code> with
            a missing dep silently captures an old value. The performance &quot;fix&quot;
            becomes a correctness bug.
          </p>
          <p className="mt-2">
            <strong>Rule of thumb:</strong> Stabilize a prop only when (a) the
            child is memo-wrapped AND (b) the prop is a non-primitive (object,
            array, function). If both conditions aren&apos;t true, skip it.
          </p>
        </div>
      )}
    </div>
  );
}
