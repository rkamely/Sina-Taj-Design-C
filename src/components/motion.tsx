"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".word", { y: 29, opacity: 0, filter: "blur(7px)", stagger: .08, duration: .85, ease: "power3.out", clearProps: "all" });
      gsap.from(".hero-lead, .search", { y: 20, opacity: 0, stagger: .15, duration: .82, delay: .3, clearProps: "all" });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 26, opacity: 0, duration: .72, ease: "power2.out", clearProps: "all",
          scrollTrigger: { trigger: el, start: "top 94%", once: true } });
      });
      gsap.to(".hero-media", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      const door = gsap.timeline({ scrollTrigger: { trigger: ".closing", start: "top top", end: "75% bottom", scrub: .6 } });
      door.to(".door-left", { xPercent: -105, ease: "none" }, 0)
          .to(".door-right", { xPercent: 105, ease: "none" }, 0)
          .from(".closing-copy", { opacity: .25, scale: .96 }, .2);
    });
    return () => media.revert();
  }, []);
  return null;
}
