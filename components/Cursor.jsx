"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;

    if (!fine || reduce || !ring || !dot || !label) return;

    document.documentElement.classList.add("fine");

    let pointerX = 0;
    let pointerY = 0;
    let ringX = 0;
    let ringY = 0;
    let raf = 0;

    const onMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      dot.style.transform = `translate(${pointerX}px,${pointerY}px)`;
      ring.classList.add("show");
      dot.classList.add("show");
    };

    const loop = () => {
      ringX += (pointerX - ringX) * 0.16;
      ringY += (pointerY - ringY) * 0.16;
      ring.style.transform = `translate(${ringX}px,${ringY}px)`;
      raf = requestAnimationFrame(loop);
    };

    const onOver = (event) => {
      const target =
        event.target instanceof Element
          ? event.target.closest("[data-cursor],a,button,summary")
          : null;

      const custom = target && target.dataset.cursor;
      ring.className =
        "cur show" + (target ? (custom ? " label" : " hot") : "");
      label.textContent = custom || "";
    };

    const onLeave = () => {
      ring.classList.remove("show");
      dot.classList.remove("show");
    };

    addEventListener("pointermove", onMove);
    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("fine");
    };
  }, []);

  return (
    <>
      <div className="cur" ref={ringRef} aria-hidden="true">
        <span ref={labelRef}></span>
      </div>
      <div className="dot" ref={dotRef} aria-hidden="true"></div>
    </>
  );
}
