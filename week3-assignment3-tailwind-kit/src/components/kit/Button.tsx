import { memo } from "react";
import { cx } from "../../utils/cx";
import {
  buttonClasses,
  type ButtonVariant,
  type ButtonSize,
} from "../../utils/buttonClasses";

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  /** Visual variant */
  variant?: ButtonVariant;
  /** Size preset */
  size?: ButtonSize;
  /** Extra Tailwind classes appended after variant/size classes */
  className?: string;
}

/**
 * Reusable Button with variant + size props.
 * Wrapped in React.memo so it skips re-renders when props are unchanged.
 */
export const Button = memo(function Button({
  variant = "primary",
  size = "md",
  className,
  disabled,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={cx(
        "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none",
        buttonClasses(variant, size),
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
});
