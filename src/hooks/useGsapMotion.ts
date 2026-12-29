import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapMotion(page: boolean) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scope = gsap.context(() => {
        const hero = document.querySelector(".editorial-hero");
        if (hero) {
          const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
          entrance
            .from(".editorial-name span", { yPercent: 24, opacity: 0, duration: 0.9, stagger: 0.13 })
            .from(".hero-meta, .hero-intro, .hero-role", { y: 10, opacity: 0, duration: 0.55, stagger: 0.09 }, 0.2)
            .from(".hero-cutout img", { y: 24, scale: 1.025, duration: 1.1, ease: "power2.out" }, 0);

          gsap.to(".hero-cutout", {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        }

        gsap.utils.toArray<HTMLElement>(".project-windows").forEach((group) => {
          gsap.from(group.querySelectorAll(".project-entry"), {
            y: 32,
            duration: 0.85,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: group, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>(".toolkit-tree").forEach((tree) => {
          gsap.from(tree.querySelectorAll(".toolkit-branch"), {
            x: -14,
            opacity: 0,
            duration: 0.55,
            stagger: 0.045,
            ease: "power2.out",
            scrollTrigger: { trigger: tree, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>(".manifesto-quote").forEach((quote) => {
          gsap.from(quote.querySelectorAll(".manifesto-text"), {
            y: 20,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: quote, start: "top 85%", once: true },
          });
        });
      });
      return () => scope.revert();
    });

    return () => media.revert();
  }, [page]);
}
