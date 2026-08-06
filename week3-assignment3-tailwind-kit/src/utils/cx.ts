/**
 * cx — Conditional class-name joiner.
 * Accepts strings, falsy values, and arrays. Filters out falsy entries
 * and joins the rest with a single space.
 *
 * Usage:
 *   cx("base", isActive && "active", isPrimary ? "bg-blue-600" : "bg-gray-200")
 */
export function cx(
  ...parts: (string | false | null | undefined | 0 | "")[]
): string {
  return parts.filter(Boolean).join(" ");
}
