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
      const markets = gsap.timeline({ scrollTrigger: { trigger: ".market", start: "top 82%", once: true } });
      markets.from(".market-photo, .vancouver-map", { opacity: 0, clipPath: "inset(7%)",
        duration: .85, stagger: .12, ease: "power2.out", clearProps: "opacity,clipPath" })
        .from(".market-options button", { opacity: 0, y: 14, duration: .5, stagger: .07,
          clearProps: "opacity,transform" }, .32);
      gsap.to(".hero-media", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      const door = gsap.timeline({ scrollTrigger: { trigger: ".closing", start: "top top", end: "75% bottom", scrub: .6 } });
      door.to(".door-left", { xPercent: -105, ease: "none" }, 0)
          .to(".door-right", { xPercent: 105, ease: "none" }, 0)
          .from(".closing-copy", { opacity: .25, scale: .96 }, .2);
    });
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const photo = document.querySelector<HTMLElement>(".private-photo");
      if (!photo) return;
      const blur = photo.querySelector(".private-photo-blur");
      gsap.fromTo(blur, { opacity: 0 }, {
        opacity: 1, duration: 1.15, ease: "power2.out",
        scrollTrigger: { trigger: photo, start: "top 75%", once: true },
      });

      const clear = () => {
        photo.removeAttribute("data-spotlight");
        photo.removeAttribute("data-show-panel");
      };
      const move = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const bounds = photo.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        photo.style.setProperty("--spot-x", x + "px");
        photo.style.setProperty("--spot-y", y + "px");
        photo.toggleAttribute("data-spotlight", x >= bounds.width * .31);
        photo.toggleAttribute("data-show-panel", x >= bounds.width * .72 && y >= bounds.height * .55);
      };
      photo.setAttribute("data-interactive-photo", "");
      photo.addEventListener("pointermove", move);
      photo.addEventListener("pointerleave", clear);
      photo.addEventListener("pointercancel", clear);

      return () => {
        photo.removeEventListener("pointermove", move);
        photo.removeEventListener("pointerleave", clear);
        photo.removeEventListener("pointercancel", clear);
        photo.removeAttribute("data-interactive-photo");
        photo.style.removeProperty("--spot-x");
        photo.style.removeProperty("--spot-y");
        clear();
      };
    });
    return () => media.revert();
  }, []);
  return null;
}
