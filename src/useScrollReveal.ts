import { useEffect, type RefObject } from "react";

export default function useScrollReveal(container?: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = container?.current ?? null;
    // Observe stationary parents so moving children can't retrigger their own entrance.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("revealed", entry.isIntersecting);
        }
      },
      { root, rootMargin: root ? "0px" : "-72px 0px 0px" },
    );
    (root ?? document).querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [container]);
}
