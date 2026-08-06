import { useState } from "react";

/**
 * P6 — Design FilterContext: what value does the provider hold,
 * and how does a deeply-nested card read the region without props?
 */
export function P6FilterContextDemo() {
  const [showDeeper, setShowDeeper] = useState(false);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P6: FilterContext Design
      </h4>

      <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
        <p>
          <strong>Provider value:</strong>{" "}
          <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">
            &#123; region: Region; setRegion: (r: Region) =&gt; void &#125;
          </code>
        </p>

        <p>
          The provider wraps the app at the top level (in <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">App.tsx</code>)
          and owns a <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">useState&lt;Region&gt;(&quot;All&quot;)</code>.
        </p>

        <p>
          <strong>Consumer reads it with zero region props:</strong>{" "}
          <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">const &#123; region &#125; = useFilter();</code>{" "}
          — a convenience hook that calls <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">useContext(FilterContext)</code>.
          No <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">region</code> prop is passed through
          App → Grid → Card. The card just reads it from context.
        </p>

        <p>
          <strong>CHECK:</strong> A card reads <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">region</code> via{" "}
          <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">useContext</code> with zero region props passed
          down the tree; changing region re-renders the consumers.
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
            What does <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">useContext</code> return for a consumer rendered{" "}
            <em>outside</em> the provider, and how do you fail loudly instead of silently?
          </p>
          <p className="mt-2">
            If you create the context with <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">createContext(null)</code> and a consumer
            renders outside the <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">&lt;FilterProvider&gt;</code>, it gets{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">null</code> back. A silent <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">null</code> leads to
            a confusing &quot;Cannot read properties of null&quot; later in the component. To fail
            loudly, our <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">useFilter()</code> hook checks
            if the context is <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">null</code> and throws a descriptive error:
          </p>
          <pre className="mt-2 overflow-x-auto rounded bg-gray-200 p-3 text-xs dark:bg-gray-700">
{`const ctx = useContext(FilterContext);
if (!ctx) {
  throw new Error(
    "useFilter must be used inside <FilterProvider>"
  );
}
return ctx;`}
          </pre>
          <p className="mt-2">
            This gives a clear error message right at the source of the problem, not three
            components down the tree.
          </p>
        </div>
      )}
    </div>
  );
}
