import { forwardRef, memo } from "react";
import { cx } from "../../utils/cx";

export type InputVariant = "default" | "filled" | "flushed";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "className"> {
  /** Visual variant */
  variant?: InputVariant;
  /** Label text rendered above the input */
  label?: string;
  /** Error message rendered below the input */
  error?: string;
  /** Extra Tailwind classes */
  className?: string;
}

const variantMap: Record<InputVariant, string> = {
  default:
    "rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:focus:border-blue-400",
  filled:
    "rounded-lg border-0 bg-gray-100 px-4 py-2 text-gray-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:bg-gray-600 dark:text-gray-100 dark:focus:bg-gray-700",
  flushed:
    "border-0 border-b-2 border-gray-300 bg-transparent px-1 py-2 text-gray-900 focus:border-blue-500 focus:ring-0 dark:border-gray-600 dark:text-gray-100 dark:focus:border-blue-400",
};

/**
 * Reusable Input with variant prop, optional label + error.
 * forwardRef lets parents attach a ref (e.g. for focus).
 * Wrapped in React.memo to skip re-renders when props are unchanged.
 */
export const Input = memo(
  forwardRef<HTMLInputElement, InputProps>(function Input(
    { variant = "default", label, error, className, id, ...rest },
    ref
  ) {
    const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cx(
            "w-full outline-none transition-colors",
            variantMap[variant],
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
            className
          )}
          {...rest}
        />
        {error && (
          <span className="text-sm text-red-600 dark:text-red-400">{error}</span>
        )}
      </div>
    );
  })
);
