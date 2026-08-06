import { useState } from "react";
import {
  buttonClasses,
  type ButtonVariant,
  type ButtonSize,
} from "../../utils/buttonClasses";
import { cx } from "../../utils/cx";

/**
 * P1 — buttonClasses(variant): lookup-map that returns the right Tailwind
 * string. No if/else chain.
 */
export function P1ButtonClassesDemo() {
  const [variant, setVariant] = useState<ButtonVariant>("primary");
  const [size, setSize] = useState<ButtonSize>("md");
  const [showDeeper, setShowDeeper] = useState(false);

  const variants: ButtonVariant[] = ["primary", "secondary", "danger", "outline"];
  const sizes: ButtonSize[] = ["sm", "md", "lg"];

  const classes = buttonClasses(variant, size);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P1: buttonClasses(variant) — Lookup Map
      </h4>

      <div className="mb-4 flex flex-wrap gap-3">
        <select
          value={variant}
          onChange={(e) => setVariant(e.target.value as ButtonVariant)}
          className="rounded border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
        >
          {variants.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>

        <select
          value={size}
          onChange={(e) => setSize(e.target.value as ButtonSize)}
          className="rounded border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
        >
          {sizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <button
          className={cx(
            "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none",
            classes
          )}
        >
          Sample Button
        </button>
      </div>

      <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
        <strong>Classes:</strong>{" "}
        <code className="break-all rounded bg-gray-100 px-1 text-xs dark:bg-gray-700">
          {classes}
        </code>
      </p>

      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        <strong>CHECK:</strong> The lookup is a plain object — <code className="text-xs">variantMap[variant]</code> —
        not an if/else chain. Adding a new variant means adding one key-value pair.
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
            Why is a lookup map better than an if/else or switch chain for variant styling?
          </p>
          <p className="mt-2">
            <strong>1. O(1) lookup vs. O(n) branching.</strong> An object lookup goes
            straight to the value by key. An if/else chain checks conditions
            sequentially — the last variant always takes n comparisons. For 4
            variants the difference is negligible, but the habit scales to
            design-system tokens with dozens of variants.
          </p>
          <p className="mt-2">
            <strong>2. Open/closed principle.</strong> To add a new variant you
            add one key to the map. No existing code is touched, so no risk of
            breaking a branch or forgetting a <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">break</code> in a switch.
          </p>
          <p className="mt-2">
            <strong>3. TypeScript narrows the key.</strong> If the map is typed
            as <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">Record&lt;ButtonVariant, string&gt;</code>,
            the compiler guarantees every variant has an entry. An if/else chain
            requires a default branch and has no compile-time exhaustiveness
            check.
          </p>
          <p className="mt-2">
            <strong>4. Testability.</strong> The map is a plain data structure —
            you can iterate its keys in a test to assert every variant produces
            a non-empty class string, without calling the function once per
            variant manually.
          </p>
        </div>
      )}
    </div>
  );
}
