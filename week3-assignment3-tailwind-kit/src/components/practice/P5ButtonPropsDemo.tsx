import { useState } from "react";
import { Button } from "../kit/Button";
import type { ButtonVariant, ButtonSize } from "../../utils/buttonClasses";

/**
 * P5 — Button props interface: variant, size, disabled, typed onClick.
 * Uses ...rest to forward native HTML button attributes.
 */
export function P5ButtonPropsDemo() {
  const [variant, setVariant] = useState<ButtonVariant>("primary");
  const [size, setSize] = useState<ButtonSize>("md");
  const [disabled, setDisabled] = useState(false);
  const [clickLog, setClickLog] = useState<string[]>([]);
  const [showDeeper, setShowDeeper] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setClickLog((prev) => [
      ...prev.slice(-4),
      `Clicked "${variant}" at ${new Date().toLocaleTimeString()} (button: ${e.currentTarget.tagName})`,
    ]);
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P5: Button Props Interface
      </h4>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <select
          value={variant}
          onChange={(e) => setVariant(e.target.value as ButtonVariant)}
          className="rounded border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
        >
          <option value="primary">primary</option>
          <option value="secondary">secondary</option>
          <option value="danger">danger</option>
          <option value="outline">outline</option>
        </select>

        <select
          value={size}
          onChange={(e) => setSize(e.target.value as ButtonSize)}
          className="rounded border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
        >
          <option value="sm">sm</option>
          <option value="md">md</option>
          <option value="lg">lg</option>
        </select>

        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input
            type="checkbox"
            checked={disabled}
            onChange={(e) => setDisabled(e.target.checked)}
            className="rounded"
          />
          Disabled
        </label>
      </div>

      <div className="mb-4">
        <Button
          variant={variant}
          size={size}
          disabled={disabled}
          onClick={handleClick}
          aria-label="Demo button"
        >
          Click Me
        </Button>
      </div>

      {clickLog.length > 0 && (
        <div className="mb-3 rounded bg-gray-100 p-2 text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-400">
          {clickLog.map((log, i) => (
            <div key={i}>{log}</div>
          ))}
        </div>
      )}

      <div className="text-sm text-gray-700 dark:text-gray-300">
        <p>
          <strong>Interface shape:</strong>
        </p>
        <pre className="mt-1 overflow-x-auto rounded bg-gray-100 p-3 text-xs dark:bg-gray-700">
{`interface ButtonProps extends
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  variant?: "primary" | "secondary" | "danger" | "outline";
  size?:    "sm" | "md" | "lg";
  className?: string;   // appended after variant/size
}`}
        </pre>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          <strong>CHECK:</strong> onClick receives a typed{" "}
          <code className="text-xs">React.MouseEvent&lt;HTMLButtonElement&gt;</code>;
          <code className="text-xs"> aria-label</code> passes through via <code className="text-xs">...rest</code>;
          disabled prop both dims and prevents clicks.
        </p>
      </div>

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
            Why <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">Omit&lt;...HTMLAttributes, &quot;className&quot;&gt;</code> + re-declare
            className? Why not just extend directly?
          </p>
          <p className="mt-2">
            <strong>Control over the type.</strong>{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">React.ButtonHTMLAttributes</code> types{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">className</code> as{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">string | undefined</code>.
            If we extended without Omit and then re-declared{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">className?: string</code>,
            TypeScript would complain about incompatible declarations. The Omit
            removes the original, then we add our own back — same type in this
            case, but we now <em>control</em> it. If we later wanted to disallow
            className entirely, or make it required, the Omit pattern lets us.
          </p>
          <p className="mt-2">
            <strong>Rest spreading safety.</strong> By Omit-ing className from
            the native attributes and then spreading <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">...rest</code>,
            we guarantee className doesn&apos;t leak through rest and overwrite
            our computed classes. We explicitly compose it via{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">cx()</code> instead. Without Omit,
            a user passing <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">className=&quot;foo&quot;</code> would
            have it spread into the element, potentially replacing the variant
            classes entirely.
          </p>
        </div>
      )}
    </div>
  );
}
