import { useEffect, useRef } from "react";

/**
 * Subtle scroll parallax for elements marked with `data-parallax="0.06"`.
 * The transform is applied to the unmeasured inner card via CSS custom property.
 */
export function useParallax<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(max-width: 1023px)").matches) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (!items.length) return;

    let raf = 0;
    const update = () => {
      const vh = window.innerHeight;
      for (const el of items) {
        const rect = el.getBoundingClientRect();
        const speed = Number(el.dataset.parallax ?? 0.05);
        const center = rect.top + rect.height / 2;
        const offset = (vh / 2 - center) * speed;
        el.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
      }
      raf = 0;
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return ref;
}
