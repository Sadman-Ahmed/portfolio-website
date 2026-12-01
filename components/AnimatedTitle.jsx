"use client";

import { useEffect, useRef } from "react";

export default function AnimatedTitle({
  lines,
  ariaLabel,
  as: Tag = "h1",
  className,
  style,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const root = ref.current;

    if (!fine || reduce || !root) return;

    const chars = Array.from(root.querySelectorAll(".ch"));
    if (!chars.length) return;

    let pointerX = -999;
    let pointerY = -999;
    let raf = 0;

    const proximity = () => {
      raf = 0;
      if (document.documentElement.classList.contains("paused")) return;

      chars.forEach((char) => {
        const rect = char.getBoundingClientRect();
        const distance = Math.hypot(
          pointerX - (rect.left + rect.width / 2),
          pointerY - (rect.top + rect.height / 2)
        );
        const strength = Math.max(0, 1 - distance / 340);

        char.style.fontVariationSettings = `"wght" ${Math.round(
          600 + strength * 300
        )},"wdth" ${Math.round(90 + strength * 35)}`;
      });
    };

    const onMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!raf) raf = requestAnimationFrame(proximity);
    };

    const onLeave = () => {
      pointerX = -999;
      pointerY = -999;
      proximity();
    };

    addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [lines]);

  let index = 0;

  return (
    <Tag
      ref={ref}
      aria-label={ariaLabel}
      className={className}
      style={style}
    >
      {lines.map((line, lineIndex) => (
        <span key={lineIndex}>
          <b aria-hidden="true">
            {Array.from(line).map((char, charIndex) => {
              const delay = 0.5 + index * 0.055;
              index += 1;

              return (
                <i
                  key={charIndex}
                  className="ch"
                  style={{ animationDelay: `${delay}s` }}
                >
                  {char === " " ? "\u00A0" : char}
                </i>
              );
            })}
          </b>
        </span>
      ))}
    </Tag>
  );
}
