import { useState } from "react";

/**
 * P5 — Reason about useEffect(() => { load() }, []):
 * why exactly [], and what infinite loop appears if you put data in the deps?
 */
export function P5FetchEffectDemo() {
  const [showDeeper, setShowDeeper] = useState(false);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P5: The Fetch Effect &amp; Empty Dep Array
      </h4>

      <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
        <p>
          <strong>Why <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">[]</code>?</strong>{" "}
          The effect should run <em>once on mount</em> — we want exactly one network request.
          An empty dependency array tells React: &quot;this effect depends on nothing that changes,
          so run it once and clean it up on unmount.&quot;
        </p>

        <p>
          <strong>The infinite loop if <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">data</code> is in the deps:</strong>
        </p>
        <ol className="ml-5 list-decimal space-y-1">
          <li>Component mounts → effect runs → <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">fetch()</code> starts</li>
          <li>Fetch resolves → <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">setData(json)</code> → new <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">data</code> array</li>
          <li><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">data</code> changed → effect re-runs → <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">fetch()</code> starts again</li>
          <li>Goto step 2. Infinite request storm.</li>
        </ol>

        <p>
          <strong>CHECK:</strong> With <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">[]</code>,
          the Network tab shows exactly one request on mount; adding{" "}
          <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">data</code> to the deps shows a request storm.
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
            Sketch the AbortController cleanup — what does aborting prevent when the component
            unmounts mid-fetch?
          </p>
          <div className="mt-2 space-y-2">
            <p>
              The cleanup function calls <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">controller.abort()</code>. This does two things:
            </p>
            <p>
              <strong>1. Prevents a state update on an unmounted component.</strong> If the user
              navigates away while the fetch is still in-flight, the <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">.then()</code> would
              call <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">setData()</code> on a component that no longer exists.
              Aborting causes the fetch to reject with an <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">AbortError</code>, which
              we catch and ignore — no state update happens.
            </p>
            <p>
              <strong>2. Cancels the actual HTTP request.</strong> The browser stops reading the
              response body, saving bandwidth and freeing the connection. On a slow network or large
              payload, this is a meaningful optimization.
            </p>
            <pre className="mt-2 overflow-x-auto rounded bg-gray-200 p-3 text-xs dark:bg-gray-700">
{`useEffect(() => {
  const controller = new AbortController();
  fetch(URL, { signal: controller.signal })
    .then(res => res.json())
    .then(setData)
    .catch(err => {
      if (err.name !== 'AbortError') setError(err.message);
    });
  return () => controller.abort(); // cleanup
}, []);`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
