# Assignment 3 — Tailwind Kit + Performance

## Overview

A reusable React component kit (Button, Card, Input, Spinner) built with Tailwind CSS v4 variant-driven styling. Includes a live demo of an unnecessary re-render bug and its fix using `useMemo`, `useCallback`, and `React.memo`, plus 8 practice problems (P1–P8) with interactive demos and DEEPER explanations.

## Tech Stack

- **Vite** — build tool
- **React 19** + **TypeScript**
- **Tailwind CSS v4** — utility-first styling via `@tailwindcss/vite` plugin

## Kit Components

| Component | Variants | Props |
|-----------|----------|-------|
| **Button** | `primary`, `secondary`, `danger`, `outline` | `variant`, `size` (`sm`/`md`/`lg`), `disabled`, `className`, `...rest` (all native button attrs) |
| **Card** | `default`, `bordered`, `elevated` | `variant`, `title`, `className`, `children` |
| **Input** | `default`, `filled`, `flushed` | `variant`, `label`, `error`, `className`, `ref`, `...rest` (all native input attrs) |
| **Spinner** | sizes `sm`/`md`/`lg`, colors `blue`/`gray`/`white` | `size`, `color`, `label` (a11y), `className` |

All components use **lookup-map styling** (no if/else chains), Tailwind **hover/focus states**, and are wrapped in **`React.memo`** to skip unnecessary re-renders.

## Re-render Fix — Cause, Hook, and Improvement

### The Problem (Before)

The parent component passes an **inline object** (`style={{ margin: 8 }}`) and an **inline function** (`onClick={() => console.log("clicked")}`) as props to a `React.memo`-wrapped child.

Even though the child is memoized, it **re-renders on every parent state change** because:

- `{ margin: 8 } !== { margin: 8 }` — different object references
- `() => {} !== () => {}` — different function references
- `React.memo` does a **shallow comparison** of props. New references = props changed = re-render.

**Before render count:** Child re-renders every time the parent re-renders (e.g. after 5 parent clicks → child renders: **6**)

### The Fix (After)

```tsx
// Stable object reference — useMemo
const stableStyle = useMemo(() => ({ margin: 8 }), []);

// Stable function reference — useCallback
const stableOnClick = useCallback(() => {
  console.log("clicked");
}, []);

// Now memo sees same references → bails out
<ExpensiveChild style={stableStyle} onClick={stableOnClick} />
```

- **`useMemo`** caches the style object. The `[]` dependency array means "never recompute" — the same object reference is returned on every render.
- **`useCallback`** caches the click handler. Same principle — same function reference across renders.
- **`React.memo`** now sees identical prop references → shallow comparison passes → child **skips the re-render**.

**After render count:** Child renders only once on mount, stays at **1** regardless of parent state changes.

### Summary

| | Before | After |
|---|--------|-------|
| **Cause** | Inline `style={{}}` and `onClick={() => {}}` create new references every render | `useMemo` + `useCallback` stabilize references |
| **Hooks used** | None (just `React.memo`) | `useMemo`, `useCallback`, `React.memo` |
| **Child renders after 5 clicks** | **6** | **1** |
| **Improvement** | — | **83% fewer renders** |

## Practice Problems

| # | Topic | Key Concept |
|---|-------|-------------|
| P1 | `buttonClasses(variant)` | Lookup map instead of if/else |
| P2 | `cx(...parts)` | Conditional class joiner utility |
| P3 | Inline `style={{}}` re-render | Why memo alone doesn't fix it |
| P4 | `useMemo` + `useCallback` | Stabilize object/handler props |
| P5 | Button props interface | Typed variant, size, onClick, `...rest` |
| P6 | `React.memo` bail-out rule | Primitive props vs. children |
| P7 | Render-count harness | useRef counter proves before/after |
| P8 | Stable keys | Prevent state bleed on reorder |

Each problem includes a **DEEPER** section with advanced explanations.

## Running

```bash
npm install
npm run dev
```

## Zero Key Warnings

All lists use stable unique keys (`item.id`, variant strings). The console shows zero React key warnings.
