import { useState, memo } from "react";
import { useRenderCount } from "../../hooks/useRenderCount";

/**
 * P6 — React.memo bail-out rule: id:string (primitive) vs children (non-primitive).
 * Primitive props pass shallow equality; children (ReactNode) don't.
 */

/* ─── Child with only primitive props ─── */
interface IdOnlyProps {
  id: string;
  label: string;
}

const IdOnlyCard = memo(function IdOnlyCard({ id, label }: IdOnlyProps) {
  const renders = useRenderCount();
  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-600 dark:bg-gray-700">
      <span className="text-sm text-gray-800 dark:text-gray-200">
        {label} (id: {id})
      </span>
      <span className="rounded bg-green-100 px-2 py-0.5 text-xs font-bold text-green-800 dark:bg-green-900 dark:text-green-200">
        renders: {renders}
      </span>
    </div>
  );
});

/* ─── Child with children prop ─── */
interface WithChildrenProps {
  id: string;
  children: React.ReactNode;
}

const WithChildrenCard = memo(function WithChildrenCard({
  id,
  children,
}: WithChildrenProps) {
  const renders = useRenderCount();
  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-600 dark:bg-gray-700">
      <span className="text-sm text-gray-800 dark:text-gray-200">
        {children} (id: {id})
      </span>
      <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-900 dark:text-amber-200">
        renders: {renders}
      </span>
    </div>
  );
});

export function P6MemoBailOutDemo() {
  const [count, setCount] = useState(0);
  const [showDeeper, setShowDeeper] = useState(false);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P6: React.memo Bail-Out — Primitives vs. Children
      </h4>

      <div className="mb-4">
        <button
          onClick={() => setCount((c) => c + 1)}
          className="rounded bg-gray-200 px-4 py-2 text-sm text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200"
        >
          Bump parent count: {count}
        </button>
      </div>

      <div className="space-y-3">
        {/* Primitives only — memo bails out successfully */}
        <IdOnlyCard id="abc" label="Primitives only" />

        {/* JSX children — memo can't bail out */}
        <WithChildrenCard id="xyz">
          <strong>With JSX children</strong>
        </WithChildrenCard>
      </div>

      <div className="mt-3 space-y-2 text-sm text-gray-700 dark:text-gray-300">
        <p>
          <strong>id:string</strong> — a primitive.{" "}
          <code className="text-xs">&quot;abc&quot; === &quot;abc&quot;</code> is true. Memo bails out.
          Render count stays at 1.
        </p>
        <p>
          <strong>children (JSX)</strong> — React transforms{" "}
          <code className="text-xs">&lt;strong&gt;text&lt;/strong&gt;</code> into a{" "}
          <code className="text-xs">React.createElement()</code> call that returns a
          <strong> new object</strong> every render. Shallow comparison fails.
          Render count increases.
        </p>
      </div>

      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        <strong>CHECK:</strong> Bump the count — IdOnlyCard stays at 1 render;
        WithChildrenCard increases each time.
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
            How do you memo-protect a component that <em>needs</em> children?
          </p>
          <p className="mt-2">
            <strong>Option 1 — Move children to a render prop that&apos;s stabilized.</strong>{" "}
            Instead of <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">&lt;Card&gt;&lt;Title /&gt;&lt;/Card&gt;</code>,
            pass <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">renderTitle=&#123;stableFn&#125;</code> where{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">stableFn</code> is wrapped in{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">useCallback</code>. The function reference stays the
            same, so memo can bail out.
          </p>
          <p className="mt-2">
            <strong>Option 2 — Accept a string prop instead of children.</strong>{" "}
            If children is always text (like a label), switch from{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">&lt;Button&gt;Submit&lt;/Button&gt;</code> to{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">&lt;Button label=&quot;Submit&quot; /&gt;</code>.
            Strings are primitives — <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">&quot;Submit&quot; === &quot;Submit&quot;</code>.
          </p>
          <p className="mt-2">
            <strong>Option 3 — Custom comparator.</strong>{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">
              {"memo(Comp, (prev, next) => prev.id === next.id)"}
            </code>
            . This tells React to only compare the <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">id</code> prop and
            ignore children. Dangerous if children actually change meaningfully — the UI
            would go stale. Use only when children are truly static for a given id.
          </p>
          <p className="mt-2">
            <strong>In practice,</strong> most components with children are
            layout wrappers (Card, Modal, Section). If the parent re-renders, the
            children JSX re-creates, and that&apos;s fine — the reconciler diffs the
            virtual DOM efficiently. Memo-protecting a wrapper around children is
            rarely worth the complexity.
          </p>
        </div>
      )}
    </div>
  );
}
