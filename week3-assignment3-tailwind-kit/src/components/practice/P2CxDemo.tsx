import { useState } from "react";
import { cx } from "../../utils/cx";

/**
 * P2 — cx(...parts): conditional class joiner. Filters falsy, joins with space.
 */
export function P2CxDemo() {
  const [isActive, setIsActive] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [showDeeper, setShowDeeper] = useState(false);

  const result = cx(
    "px-4 py-2 rounded",
    isActive && "bg-blue-600 text-white",
    !isActive && "bg-gray-200 text-gray-800",
    isDisabled && "opacity-50 cursor-not-allowed"
  );

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P2: cx() — Conditional Class Joiner
      </h4>

      <div className="mb-4 flex gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="rounded"
          />
          Active
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input
            type="checkbox"
            checked={isDisabled}
            onChange={(e) => setIsDisabled(e.target.checked)}
            className="rounded"
          />
          Disabled
        </label>
      </div>

      <div className="mb-3">
        <button className={result}>Preview Button</button>
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400">
        <strong>Result:</strong>{" "}
        <code className="break-all rounded bg-gray-100 px-1 text-xs dark:bg-gray-700">
          {result}
        </code>
      </p>

      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        <strong>CHECK:</strong>{" "}
        <code className="text-xs">cx(&quot;a&quot;, false, &quot;b&quot;, null, &quot;c&quot;)</code> returns{" "}
        <code className="text-xs">&quot;a b c&quot;</code> — falsy values are filtered, rest joined with a space.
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
            How does cx() compare to template literals, and when would you reach
            for a library like clsx or classnames instead?
          </p>
          <p className="mt-2">
            <strong>Template literals produce extra spaces.</strong> Writing{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">
              {"`px-4 ${isActive ? 'bg-blue' : ''}`"}
            </code>{" "}
            leaves a trailing space when <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">isActive</code> is
            false. That&apos;s harmless to the DOM but makes debugging and snapshot
            tests harder — you see <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">&quot;px-4  &quot;</code> and wonder
            if it&apos;s intentional. cx() guarantees clean, single-spaced output.
          </p>
          <p className="mt-2">
            <strong>When to reach for clsx/classnames:</strong> Our cx() handles
            the 90% case — strings and booleans. Libraries like{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">clsx</code> also accept objects (
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">
              {"clsx({ active: isActive, disabled: isDisabled })"}
            </code>
            ) and nested arrays. If your component API accepts user-provided
            class overrides that may be arrays or objects, clsx handles the
            normalization for you. For a small internal kit where you control
            every call site, cx() is simpler and has zero dependencies.
          </p>
        </div>
      )}
    </div>
  );
}
