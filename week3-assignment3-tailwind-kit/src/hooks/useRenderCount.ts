import { useRef } from "react";

/**
 * useRenderCount — returns the number of times this component has rendered.
 * Uses a ref so the counter survives re-renders without causing new ones.
 */
export function useRenderCount(): number {
  const count = useRef(0);
  count.current += 1;
  return count.current;
}
