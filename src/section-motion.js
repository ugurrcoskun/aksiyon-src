import { useEffect } from "react";

export function useSectionMotion() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.dataset.revealState = "visible";
        observer.unobserve(target);
      }
    }, { threshold: 0.14 });

    const elements = [...document.querySelectorAll("[data-reveal]")];
    for (const element of elements) {
      if (element.getBoundingClientRect().top > window.innerHeight + 20) {
        element.dataset.revealState = "pending";
        observer.observe(element);
      }
    }

    return () => {
      observer.disconnect();
      for (const element of elements) delete element.dataset.revealState;
    };
  }, []);
}
