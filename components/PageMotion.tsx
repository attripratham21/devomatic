"use client";
import { useEffect } from "react";

export default function PageMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let context: { revert: () => void } | undefined;
    let cancelled = false;
    import("gsap").then(async ({ gsap }) => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        gsap.to(".scroll-progress", { scaleX: 1, ease: "none", scrollTrigger: {
          start: "top top", end: "bottom bottom", scrub: 0.25
        }});
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((node) => {
          gsap.fromTo(node, { y: 48, opacity: 0, filter: "blur(6px)" }, {
            y: 0, opacity: 1, filter: "blur(0px)", duration: 1,
            ease: "power3.out", scrollTrigger: { trigger: node, start: "top 88%", once: true }
          });
        });
        gsap.utils.toArray<HTMLElement>(".catalog-card, .portfolio-card, .industry-card").forEach((node, i) => {
          gsap.fromTo(node, { y: 34, opacity: 0, rotateX: 3 }, {
            y: 0, opacity: 1, rotateX: 0, duration: .85, delay: (i % 3) * .07,
            ease: "power3.out", scrollTrigger: { trigger: node, start: "top 91%", once: true }
          });
        });
        gsap.utils.toArray<HTMLElement>(".dw-service").forEach((node, i) => {
          gsap.fromTo(node, { x: i % 2 ? 45 : -45, opacity: 0 }, {
            x: 0, opacity: 1, duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 85%", once: true }
          });
        });
        gsap.utils.toArray<HTMLElement>(".parallax-panel").forEach((node) => {
          gsap.to(node, { yPercent: -14, ease: "none", scrollTrigger: {
            trigger: node, start: "top bottom", end: "bottom top", scrub: 1
          }});
        });
        gsap.utils.toArray<HTMLElement>(".sub-hero h1").forEach((node) => {
          gsap.fromTo(node, { y: 65, opacity: 0, clipPath: "inset(0 0 22% 0)" }, {
            y: 0, opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 1.15,
            ease: "power4.out", delay: .12
          });
        });
      });
    });
    return () => { cancelled = true; context?.revert(); };
  }, []);
  return <div className="scroll-progress" aria-hidden="true" />;
}
