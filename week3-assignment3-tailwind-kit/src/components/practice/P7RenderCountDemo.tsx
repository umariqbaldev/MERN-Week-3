import { useState, useMemo, useCallback, memo } from "react";
import { useRenderCount } from "../../hooks/useRenderCount";

/**
 * P7 — Render-count harness: prove before/after improvement with useRef counter.
 * Side-by-side comparison: unoptimized vs optimized, both using the same
 * memoized child. The difference is whether the parent stabilizes its props.
 */

interface ProductRowProps {
  name: string;
  price: number;
  style: React.CSSProperties;
  onBuy: () => void;
}

const ProductRow = memo(function ProductRow({
  name,
  price,
  style,
  onBuy,
}: ProductRowProps) {
  const renders = useRenderCount();

  return (
    <div
      style={style}
      className="flex items-center justify-between rounded border border-gray-200 bg-white p-3 dark:border-gray-600 dark:bg-gray-700"
    >
      <div>
        <span className="font-medium text-gray-800 dark:text-gray-200">{name}</span>
        <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
          ${price.toFixed(2)}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-900 dark:text-amber-200">
          renders: {renders}
        </span>
        <button
          onClick={onBuy}
          className="rounded bg-green-600 px-2 py-1 text-xs text-white hover:bg-green-700"
        >
          Buy
        </button>
      </div>
    </div>
  );
});

/* ─── Unoptimized parent ─── */
function UnoptimizedList() {
  const [cart, setCart] = useState(0);
  const renders = useRenderCount();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600 dark:text-gray-400">
          Parent renders: <strong>{renders}</strong> | Cart: {cart}
        </span>
        <button
          onClick={() => setCart((c) => c + 1)}
          className="rounded bg-gray-200 px-3 py-1 text-xs hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200"
        >
          Add to cart
        </button>
      </div>
      {/* Inline object + inline function → memo can't bail out */}
      <ProductRow
        name="Widget A"
        price={9.99}
        style={{ paddingLeft: 12 }}
        onBuy={() => setCart((c) => c + 1)}
      />
      <ProductRow
        name="Widget B"
        price={19.99}
        style={{ paddingLeft: 12 }}
        onBuy={() => setCart((c) => c + 1)}
      />
    </div>
  );
}

/* ─── Optimized parent ─── */
function OptimizedList() {
  const [cart, setCart] = useState(0);
  const renders = useRenderCount();

  const stableStyle = useMemo<React.CSSProperties>(
    () => ({ paddingLeft: 12 }),
    []
  );
  const stableOnBuy = useCallback(() => setCart((c) => c + 1), []);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600 dark:text-gray-400">
          Parent renders: <strong>{renders}</strong> | Cart: {cart}
        </span>
        <button
          onClick={() => setCart((c) => c + 1)}
          className="rounded bg-gray-200 px-3 py-1 text-xs hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200"
        >
          Add to cart
        </button>
      </div>
      <ProductRow
        name="Widget A"
        price={9.99}
        style={stableStyle}
        onBuy={stableOnBuy}
      />
      <ProductRow
        name="Widget B"
        price={19.99}
        style={stableStyle}
        onBuy={stableOnBuy}
      />
    </div>
  );
}

export function P7RenderCountDemo() {
  const [showDeeper, setShowDeeper] = useState(false);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P7: Render-Count Harness — Before vs After
      </h4>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border-2 border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20">
          <h5 className="mb-2 text-sm font-semibold text-red-700 dark:text-red-300">
            Before (inline props)
          </h5>
          <UnoptimizedList />
        </div>

        <div className="rounded-xl border-2 border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-900/20">
          <h5 className="mb-2 text-sm font-semibold text-green-700 dark:text-green-300">
            After (stable props)
          </h5>
          <OptimizedList />
        </div>
      </div>

      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
        <strong>CHECK:</strong> Click &quot;Add to cart&quot; in both panels. Left side: child
        render counts increase every time. Right side: child counts stay at 1.
        The useRef-based counter proves the optimization works — no console logging needed.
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
            Why use a useRef counter instead of console.log or React DevTools Profiler?
          </p>
          <p className="mt-2">
            <strong>1. Visible in the UI.</strong> The render count is right there
            on the component, in production or development. No need to open
            DevTools, toggle the Profiler, reproduce the interaction, then read
            the flamegraph. Anyone reviewing the PR can click the demo and see
            the numbers.
          </p>
          <p className="mt-2">
            <strong>2. Survives Fast Refresh.</strong> Console logs vanish when
            the HMR overlay clears the console. A useRef counter persists across
            Fast Refresh because it&apos;s React state (well, ref state) — only
            a full page reload resets it.
          </p>
          <p className="mt-2">
            <strong>3. Automated testing.</strong> You can render the component
            in a test, trigger state changes, and assert the counter text:{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">
              expect(screen.getByText(/renders: 1/)).toBeTruthy()
            </code>
            . Console-log-based approaches require mocking console.log and
            counting calls, which is fragile. DevTools Profiler isn&apos;t accessible
            from test code at all.
          </p>
          <p className="mt-2">
            <strong>4. No performance overhead.</strong> A useRef mutation
            doesn&apos;t trigger a re-render itself. The counter only shows up
            because the component was already rendering for another reason. It&apos;s
            a zero-cost observation tool — it measures without perturbing.
          </p>
        </div>
      )}
    </div>
  );
}
