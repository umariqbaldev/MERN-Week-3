import { useEffect, useRef } from "react";

/**
 * useEventListener — adds a DOM event listener on mount, removes it
 * on unmount (or when target/type/handler changes).
 *
 * WHY a ref for handler?
 *   If `handler` is a fresh arrow function each render, putting it
 *   directly in the dep array would tear down and re-add the listener
 *   on every render.  Instead we store the latest handler in a ref and
 *   call it from a stable wrapper.  The effect then depends only on
 *   [target, type] — the listener is added once and removed once.
 *
 * CHECK  Unmount removes the listener (no double-fire after a remount);
 *        the same handler reference is added and removed.
 *
 * DEEPER — if handler is a fresh arrow each render, the effect
 *   re-subscribes constantly.  The ref pattern fixes it because the
 *   wrapper function's identity never changes.
 *
 * @param target   the EventTarget (window, document, an element ref, etc.)
 * @param type     the event name ("keydown", "resize", "click", …)
 * @param handler  the callback — can be an inline arrow; the ref keeps it fresh
 */
export function useEventListener<K extends keyof WindowEventMap>(
  target: EventTarget | null,
  type: K,
  handler: (event: WindowEventMap[K]) => void
): void;
export function useEventListener(
  target: EventTarget | null,
  type: string,
  handler: (event: Event) => void
): void;
export function useEventListener(
  target: EventTarget | null,
  type: string,
  handler: (event: Event) => void
): void {
  // Keep the latest handler in a ref so the effect doesn't re-subscribe
  const savedHandler = useRef(handler);
  savedHandler.current = handler; // update on every render — no effect needed

  useEffect(() => {
    if (!target) return;

    // Stable wrapper — its identity never changes
    const listener = (event: Event) => savedHandler.current(event);

    target.addEventListener(type, listener);
    console.log(`useEventListener: added "${type}" listener`);

    return () => {
      target.removeEventListener(type, listener);
      console.log(`useEventListener: removed "${type}" listener`);
    };
  }, [target, type]); // handler is NOT in deps — the ref handles freshness
}
