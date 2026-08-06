import { useState, memo } from "react";
import { useRenderCount } from "../../hooks/useRenderCount";

/**
 * P3 — Spot the re-render: inline style={{ margin: 8 }} creates a new
 * object every render → memo alone can't fix it.
 */

interface BoxProps {
  label: string;
  style: React.CSSProperties;
}

const MemoBox = memo(function MemoBox({ label, style }: BoxProps) {
  const renders = useRenderCount();
  return (
    <div
      style={style}
      className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-600 dark:bg-gray-700"
    >
      <span className="text-sm text-gray-800 dark:text-gray-200">{label}</span>
      <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-900 dark:text-amber-200">
        renders: {renders}
      </span>
    </div>
  );
});

export function P3InlineStyleDemo() {
  const [count, setCount] = useState(0);
  const [showDeeper, setShowDeeper] = useState(false);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P3: Spot the Re-render — Inline Style Object
      </h4>

      <div className="mb-4">
        <button
          onClick={() => setCount((c) => c + 1)}
          className="rounded bg-gray-200 px-4 py-2 text-sm text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200"
        >
          Parent state change (count: {count})
        </button>
      </div>

      <div className="space-y-3">
        {/* BUG: inline object literal creates a new reference every render */}
        <MemoBox label="Inline style={{ margin: 8 }}" style={{ margin: 8 }} />
      </div>

      <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
        <strong>Problem:</strong> Even though <code className="text-xs">MemoBox</code> is wrapped in{" "}
        <code className="text-xs">React.memo</code>, clicking the button still increments its render
        count. <code className="text-xs">React.memo</code> does a shallow comparison:{" "}
        <code className="text-xs">prevProps.style === nextProps.style</code>. Since{" "}
        <code className="text-xs">{"style={{ margin: 8 }}"}</code> creates a <strong>new object</strong> on
        every render, the shallow check always sees them as different ({" "}
        <code className="text-xs">{"{ margin: 8 } !== { margin: 8 }"}</code> — different references).
      </p>

      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
        <strong>Fix:</strong> Hoist the object to module scope (
        <code className="text-xs">const STYLE = {"{ margin: 8 }"}</code>), or wrap it in{" "}
        <code className="text-xs">useMemo(() =&gt; ({"{ margin: 8 }"}), [])</code> inside the parent.
        Either way, the reference stays stable across renders.
      </p>

      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        <strong>CHECK:</strong> Click the button — the MemoBox&apos;s render count goes up. memo
        alone does <em>not</em> prevent this; the inline object is the cause.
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
            Would Tailwind classes (<code className="rounded bg-gray-200 px-1 dark:bg-gray-700">className=&quot;m-2&quot;</code>)
            have this same problem? Why or why not?
          </p>
          <p className="mt-2">
            <strong>No.</strong> Tailwind classes are strings, and strings are
            primitives in JavaScript. <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">&quot;m-2&quot; === &quot;m-2&quot;</code> is{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">true</code> — primitive comparison checks the
            <em> value</em>, not the reference. So <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">React.memo</code>&apos;s
            shallow check on <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">className</code> sees them as identical
            and correctly bails out.
          </p>
          <p className="mt-2">
            The inline style problem is specific to <strong>objects</strong> (and
            arrays and functions) because JavaScript uses reference equality for
            non-primitives:{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">{"{ margin: 8 } !== { margin: 8 }"}</code>{" "}
            even though the contents are identical. This is why Tailwind-first
            styling naturally avoids this class of performance bugs — you express
            styles as class strings, which are primitives, and memo works out of
            the box.
          </p>
        </div>
      )}
    </div>
  );
}
