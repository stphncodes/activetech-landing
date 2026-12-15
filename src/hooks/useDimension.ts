import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

/**
 * Viewport size. Both values are 0 on the server and during hydration, then
 * update to the real size and follow window resizes.
 */
export default function useDimension() {
  const width = useSyncExternalStore(
    subscribe,
    () => window.innerWidth,
    () => 0
  );
  const height = useSyncExternalStore(
    subscribe,
    () => window.innerHeight,
    () => 0
  );
  return { height, width };
}
