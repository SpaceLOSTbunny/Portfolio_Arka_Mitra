import { useEffect, useRef } from "react";

/**
 * Adds `.is-visible` to any descendant with the `.reveal` class
 * once it scrolls into view. Runs once per element.
 */
export function useReveal(deps = []) {
  const scopeRef = useRef(null);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return undefined;

    const targets = scope.classList.contains("reveal")
      ? [scope, ...scope.querySelectorAll(".reveal")]
      : Array.from(scope.querySelectorAll(".reveal"));

    if (targets.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}
