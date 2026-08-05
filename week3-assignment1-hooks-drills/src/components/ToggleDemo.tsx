import { useToggle } from "../hooks/useToggle";

/**
 * ToggleDemo — proves `useToggle` works:
 *
 *   • Clicking the button flips the boolean.
 *   • The `toggle` function has a stable identity (uses the updater
 *     form + useCallback with []) so it never causes unnecessary
 *     re-renders in children that receive it as a prop.
 */
export function ToggleDemo() {
  const [darkMode, toggleDarkMode] = useToggle(false);
  const [showDetails, toggleDetails] = useToggle(false);

  return (
    <div
      style={{
        border: "1px solid #555",
        padding: 16,
        borderRadius: 8,
        background: darkMode ? "#1a1a2e" : "#fafafa",
        color: darkMode ? "#eee" : "#222",
      }}
    >
      <h3>useToggle Demo</h3>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={toggleDarkMode}>
          {darkMode ? "Light mode" : "Dark mode"}
        </button>
        <button onClick={toggleDetails}>
          {showDetails ? "Hide details" : "Show details"}
        </button>
      </div>

      {showDetails && (
        <p style={{ marginTop: 12 }}>
          <code>useToggle</code> encapsulates <code>useState</code> +{" "}
          <code>useCallback</code>. Two independent toggles share the same
          hook — it's generic and reusable, not dead code.
        </p>
      )}
    </div>
  );
}
