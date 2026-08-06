import { useState } from "react";
import { useRenderCount } from "../../hooks/useRenderCount";

/**
 * P8 — Stable keys prevent console warnings AND state bleeding on reorder.
 * Interactive demo: reorder a list with index keys vs. stable id keys,
 * observe which input values stick to which items.
 */

interface Item {
  id: string;
  name: string;
}

const INITIAL_ITEMS: Item[] = [
  { id: "a1", name: "Apple" },
  { id: "b2", name: "Banana" },
  { id: "c3", name: "Cherry" },
  { id: "d4", name: "Date" },
];

function ItemRow({ item }: { item: Item }) {
  const renders = useRenderCount();
  return (
    <div className="flex items-center gap-3 rounded border border-gray-200 bg-white p-2 dark:border-gray-600 dark:bg-gray-700">
      <span className="w-16 text-sm font-medium text-gray-800 dark:text-gray-200">
        {item.name}
      </span>
      {/* Uncontrolled input — local DOM state. If key changes, React unmounts
          and remounts, resetting the typed text. If key stays, text persists. */}
      <input
        type="text"
        placeholder="type here…"
        className="flex-1 rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-500 dark:bg-gray-600 dark:text-gray-100"
      />
      <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-900 dark:text-amber-200">
        renders: {renders}
      </span>
    </div>
  );
}

export function P8StableKeysDemo() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [showDeeper, setShowDeeper] = useState(false);

  const shuffle = () => {
    setItems((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  const removeFirst = () => {
    setItems((prev) => prev.slice(1));
  };

  const reset = () => setItems(INITIAL_ITEMS);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P8: Stable Keys — No Warnings, No State Bleed
      </h4>

      <div className="mb-4 flex gap-3">
        <button
          onClick={shuffle}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
        >
          Shuffle
        </button>
        <button
          onClick={removeFirst}
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
        >
          Remove first
        </button>
        <button
          onClick={reset}
          className="rounded bg-gray-200 px-3 py-1.5 text-sm text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200"
        >
          Reset
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* INDEX KEYS */}
        <div className="rounded-xl border-2 border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20">
          <h5 className="mb-2 text-sm font-semibold text-red-700 dark:text-red-300">
            Index keys (key=&#123;index&#125;)
          </h5>
          <div className="space-y-2">
            {items.map((item, index) => (
              <ItemRow key={index} item={item} />
            ))}
          </div>
        </div>

        {/* STABLE KEYS */}
        <div className="rounded-xl border-2 border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-900/20">
          <h5 className="mb-2 text-sm font-semibold text-green-700 dark:text-green-300">
            Stable keys (key=&#123;item.id&#125;)
          </h5>
          <div className="space-y-2">
            {items.map((item) => (
              <ItemRow key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 text-sm text-gray-700 dark:text-gray-300">
        <p>
          <strong>Try this:</strong> Type something in each input, then click Shuffle.
        </p>
        <p className="mt-1">
          <strong>Left (index keys):</strong> The text stays in the same <em>position</em>,
          but the name changes — the text &quot;bleeds&quot; from one item to another because
          React reuses the DOM node at key:0 for whichever item lands at position 0.
        </p>
        <p className="mt-1">
          <strong>Right (stable keys):</strong> The text follows its item. React
          identifies &quot;a1&quot; as the same component instance regardless of position,
          so the DOM node (and its local state) moves with the data.
        </p>
      </div>

      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        <strong>CHECK:</strong> Zero key warnings in the console for the right panel;
        shuffle preserves each input&apos;s text with the correct item.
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
            When is using the array index as a key actually safe?
          </p>
          <p className="mt-2">
            Index keys are safe when <strong>all three</strong> conditions are true:
          </p>
          <p className="mt-1">
            <strong>1. The list is static</strong> — items are never added, removed,
            or reordered. If the array is a constant defined at module scope and
            never mutated, index keys are fine because the mapping from index to
            item never changes.
          </p>
          <p className="mt-1">
            <strong>2. Items have no local state.</strong> No uncontrolled inputs,
            no open/close toggles, no animation state. If the component is purely
            presentational (renders props, nothing else), there&apos;s no state to bleed.
          </p>
          <p className="mt-1">
            <strong>3. Items have no identity-dependent side effects.</strong> No
            useEffect that logs &quot;mounted item X&quot; or fetches data for a specific item.
            With index keys, React would run the effect with the wrong item&apos;s data
            after a reorder.
          </p>
          <p className="mt-2">
            In practice, these conditions are rarely all true at the same time
            in a real app. A list that&apos;s static today may get a filter or sort
            tomorrow. Using stable keys from the start — even for a static list —
            is a defensive habit that costs nothing and prevents future bugs.
          </p>
        </div>
      )}
    </div>
  );
}
