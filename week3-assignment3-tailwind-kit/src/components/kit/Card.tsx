import { memo } from "react";
import { cx } from "../../utils/cx";

export type CardVariant = "default" | "bordered" | "elevated";

export interface CardProps {
  /** Visual style */
  variant?: CardVariant;
  /** Card title (rendered as h3) */
  title?: string;
  /** Extra Tailwind classes */
  className?: string;
  children: React.ReactNode;
}

const variantMap: Record<CardVariant, string> = {
  default:
    "rounded-xl bg-white p-6 dark:bg-gray-800",
  bordered:
    "rounded-xl border-2 border-gray-200 bg-white p-6 dark:border-gray-600 dark:bg-gray-800",
  elevated:
    "rounded-xl bg-white p-6 shadow-lg hover:shadow-xl transition-shadow dark:bg-gray-800",
};

/**
 * Reusable Card with variant prop.
 * Wrapped in React.memo — stable when props (including children by reference) are unchanged.
 */
export const Card = memo(function Card({
  variant = "default",
  title,
  className,
  children,
}: CardProps) {
  return (
    <div className={cx(variantMap[variant], className)}>
      {title && (
        <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
});
