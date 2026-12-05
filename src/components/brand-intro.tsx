"use client";
import { useEffect, useRef } from "react";
import { site } from "../config";

export function BrandIntro() {
  const overlay = useRef<HTMLDivElement>(null);
  const mark = useRef<SVGSVGElement>(null);
  const [first, ...last] = site.name.split(" ");
  const words = [first, last.join(" ")];

  useEffect(() => {
    const intro = overlay.current;
    const source = mark.current;
    const target = document.querySelector<HTMLElement>(".header .brand-mark");
    if (!intro || !source || !target) return;

    const align = () => {
      const from = source.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      if (!from.width || !to.width) return;
      intro.style.setProperty("--intro-x", (to.x + to.width / 2 - from.x - from.width / 2) + "px");
      intro.style.setProperty("--intro-y", (to.y + to.height / 2 - from.y - from.height / 2) + "px");
      intro.style.setProperty("--intro-scale", String(to.width / from.width));
    };
    align();
    window.addEventListener("resize", align);
    return () => window.removeEventListener("resize", align);
  }, []);

  return <div ref={overlay} className="brand-intro" aria-hidden="true">
    <div className="brand-intro-stage">
      <div className="brand-intro-emblem">
        <svg ref={mark} className="brand-intro-drawing" viewBox="0 0 56 60"><use href="/mark.svg#monogram" /></svg>
        <span className="brand-intro-shine" />
      </div>
      <div className="brand-intro-name">
        {words.map((word, i) => <span className={i ? "brand-intro-surname" : ""} key={word}>
          {[...word].map((letter, j) => <span className="brand-intro-letter" key={j} style={{
            animationDelay: 540 + (i * first.length + j) * 35 + "ms",
          }}>{letter}</span>)}
        </span>)}
      </div>
      <span className="brand-intro-subtitle">Real estate</span>
    </div>
  </div>;
}
