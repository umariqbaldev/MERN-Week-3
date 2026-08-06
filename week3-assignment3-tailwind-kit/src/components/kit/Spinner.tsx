import { memo } from "react";
import { cx } from "../../utils/cx";

export type SpinnerSize = "sm" | "md" | "lg";
export type SpinnerColor = "blue" | "gray" | "white";

export interface SpinnerProps {
  /** Size preset */
  size?: SpinnerSize;
  /** Spinner color */
  color?: SpinnerColor;
  /** Accessible label */
  label?: string;
  /** Extra Tailwind classes */
  className?: string;
}

const sizeMap: Record<SpinnerSize, string> = {
  sm: "h-4 w-4 border-2",
  md: "h-8 w-8 border-3",
  lg: "h-12 w-12 border-4",
};

const colorMap: Record<SpinnerColor, string> = {
  blue: "border-blue-600 border-t-transparent",
  gray: "border-gray-400 border-t-transparent",
  white: "border-white border-t-transparent",
};

/**
 * Reusable animated spinner with size + color props.
 * Wrapped in React.memo — pure presentational, no children.
 */
export const Spinner = memo(function Spinner({
  size = "md",
  color = "blue",
  label = "Loading…",
  className,
}: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cx(
        "inline-block animate-spin rounded-full",
        sizeMap[size],
        colorMap[color],
        className
      )}
    >
      <span className="sr-only">{label}</span>
    </div>
  );
});
