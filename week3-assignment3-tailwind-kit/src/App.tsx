import { useState } from "react";
import { KitShowcase } from "./components/KitShowcase";
import { RerenderDemo } from "./components/RerenderDemo";
import { P1ButtonClassesDemo } from "./components/practice/P1ButtonClassesDemo";
import { P2CxDemo } from "./components/practice/P2CxDemo";
import { P3InlineStyleDemo } from "./components/practice/P3InlineStyleDemo";
import { P4StabilizePropsDemo } from "./components/practice/P4StabilizePropsDemo";
import { P5ButtonPropsDemo } from "./components/practice/P5ButtonPropsDemo";
import { P6MemoBailOutDemo } from "./components/practice/P6MemoBailOutDemo";
import { P7RenderCountDemo } from "./components/practice/P7RenderCountDemo";
import { P8StableKeysDemo } from "./components/practice/P8StableKeysDemo";

function App() {
  const [showPractice, setShowPractice] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      {/* ── HEADER ── */}
      <header className="border-b border-gray-200 bg-white px-6 py-8 text-center dark:border-gray-700 dark:bg-gray-800">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Assignment 3 — Tailwind Kit &amp; Performance
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Reusable component kit with variant props, hover/focus states, and
          React.memo performance optimizations
        </p>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* ── SECTION 1: COMPONENT KIT ── */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-100">
            Component Kit
          </h2>
          <KitShowcase />
        </section>

        {/* ── SECTION 2: RE-RENDER DEMO ── */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-100">
            Re-render Demo — Before &amp; After
          </h2>
          <RerenderDemo />
        </section>

        {/* ── SECTION 3: PRACTICE PROBLEMS ── */}
        <section>
          <button
            onClick={() => setShowPractice((v) => !v)}
            className="mb-6 flex items-center gap-2 text-xl font-bold text-teal-600 hover:underline dark:text-teal-400"
          >
            <span className="text-2xl">{showPractice ? "▾" : "▸"}</span>
            Practice Problems (P1–P8)
          </button>

          {showPractice && (
            <div className="space-y-6">
              <P1ButtonClassesDemo />
              <P2CxDemo />
              <P3InlineStyleDemo />
              <P4StabilizePropsDemo />
              <P5ButtonPropsDemo />
              <P6MemoBailOutDemo />
              <P7RenderCountDemo />
              <P8StableKeysDemo />
            </div>
          )}
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-gray-200 bg-white px-6 py-4 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
        CMIT Full-Stack Internship — Week 3, Assignment 3
      </footer>
    </div>
  );
}

export default App;
