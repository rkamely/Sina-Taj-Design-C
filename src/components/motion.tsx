"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = document.querySelector(".brand-intro");
      const introDelay = intro && getComputedStyle(intro).visibility === "visible" ? 2.1 : 0;
      gsap.from(".word", { y: 29, opacity: 0, filter: "blur(7px)", stagger: .08, duration: .85, delay: introDelay, ease: "power3.out", clearProps: "all" });
      gsap.from(".hero-lead, .search", { y: 20, opacity: 0, stagger: .15, duration: .82, delay: introDelay + .3, clearProps: "all" });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 26, opacity: 0, duration: .72, ease: "power2.out", clearProps: "all",
          scrollTrigger: { trigger: el, start: "top 94%", once: true } });
      });
      const services = gsap.timeline({ scrollTrigger: { trigger: ".service-frame", start: "top 83%", once: true } });
      services.from(".service-frame", { clipPath: "inset(7% round 22px)", opacity: 0,
        duration: 1.25, ease: "power3.out", clearProps: "clipPath,opacity" })
        .from(".service-frame>img", { scale: 1.1, duration: 1.55, ease: "power3.out", clearProps: "transform" }, 0)
        .from(".service-hotspot", { scale: .75, opacity: 0, stagger: .08, duration: .42,
          clearProps: "transform,opacity" }, .35)
        .from(".service-detail", { opacity: 0, y: 14, duration: .48, clearProps: "transform,opacity" }, .75);
      const markets = gsap.timeline({ scrollTrigger: { trigger: ".market", start: "top 82%", once: true } });
      markets.from(".market-photo, .vancouver-map", { opacity: 0, clipPath: "inset(7%)",
        duration: .85, stagger: .12, ease: "power2.out", clearProps: "opacity,clipPath" })
        .from(".market-options button", { opacity: 0, y: 14, duration: .5, stagger: .07,
          clearProps: "opacity,transform" }, .32);
      gsap.to(".hero-media", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      const door = gsap.timeline({
        scrollTrigger: { trigger: ".closing", start: "top top", end: "bottom bottom", scrub: .6 },
      });
      door.to(".door-brand-mark", { "--door-glint": "100%", duration: .32, ease: "none" }, 0)
          .to(".closing-stage", { "--seam-light": 1, duration: .18, ease: "power2.out" }, .04)
          .to(".closing-stage", { "--seam-light": 0, duration: .23, ease: "power2.inOut" }, .24)
          .addLabel("open", .34)
          .to(".door-left", { xPercent: -101, duration: .86, ease: "power2.inOut" }, "open")
          .to(".door-right", { xPercent: 101, duration: .86, ease: "power2.inOut" }, "open")
          .from(".closing-copy", { opacity: .25, scale: .96, duration: .68 }, "open+=.15");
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
    const photo = document.querySelector<HTMLElement>(".private-photo");
    if (!photo) return () => media.revert();

    const revealOnTap = (event: PointerEvent) => {
      if (event.pointerType !== "touch" || (event.target instanceof Element && event.target.closest("button, a"))) return;

      const bounds = photo.getBoundingClientRect();
      photo.style.setProperty("--spot-x", Math.max(event.clientX - bounds.left, bounds.width * .39) + "px");
      photo.style.setProperty("--spot-y", event.clientY - bounds.top + "px");
      photo.setAttribute("data-touch-spotlight", "");
    };
    const closeOnOutsideTap = (event: PointerEvent) => {
      if (event.target instanceof Node && !photo.contains(event.target)) {
        photo.removeAttribute("data-touch-spotlight");
      }
    };
    const clearTouchOnMouse = (event: PointerEvent) => {
      if (event.pointerType === "mouse") photo.removeAttribute("data-touch-spotlight");
    };

    photo.addEventListener("pointerup", revealOnTap);
    photo.addEventListener("pointermove", clearTouchOnMouse);
    document.addEventListener("pointerdown", closeOnOutsideTap);
    return () => {
      media.revert();
      photo.removeEventListener("pointerup", revealOnTap);
      photo.removeEventListener("pointermove", clearTouchOnMouse);
      document.removeEventListener("pointerdown", closeOnOutsideTap);
      photo.removeAttribute("data-touch-spotlight");
    };
  }, []);
  return null;
}
