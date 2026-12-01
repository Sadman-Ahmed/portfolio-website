"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function MotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const timeouts = [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target;
          element.classList.add("on");
          observer.unobserve(element);

          if (element.hasAttribute("data-term")) {
            element.querySelectorAll(".tl").forEach((line, index) => {
              timeouts.push(
                setTimeout(
                  () => line.classList.add("on"),
                  reduce ? 0 : index * 450
                )
              );
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    document
      .querySelectorAll("[data-r], .w, [data-term]")
      .forEach((element) => observer.observe(element));

    const magneticCleanup = [];

    if (fine && !reduce) {
      document.querySelectorAll("[data-mag]").forEach((element) => {
        const onMove = (event) => {
          const rect = element.getBoundingClientRect();
          const x =
            (event.clientX - rect.left - rect.width / 2) * 0.3;
          const y =
            (event.clientY - rect.top - rect.height / 2) * 0.4;
          element.style.transform = `translate(${x}px,${y}px)`;
        };

        const onLeave = () => {
          element.style.transform = "";
        };

        element.addEventListener("pointermove", onMove);
        element.addEventListener("pointerleave", onLeave);

        magneticCleanup.push(() => {
          element.removeEventListener("pointermove", onMove);
          element.removeEventListener("pointerleave", onLeave);
          element.style.transform = "";
        });
      });
    }

    return () => {
      observer.disconnect();
      timeouts.forEach(clearTimeout);
      magneticCleanup.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return null;
}
