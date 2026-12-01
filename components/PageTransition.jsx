"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const NAMES = {
  index: "Home",
  work: "Work",
  about: "About",
  services: "Services",
  security: "Security",
  apps: "Apps",
  resume: "Resume",
  contact: "Contact",
};

function nameForPath(pathname) {
  const clean = (pathname || "/").replace(/\/+$/, "");
  if (!clean) return "Home";

  const key = clean.split("/").pop();
  return NAMES[key] || "Home";
}

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState("is-cover");
  const [count, setCount] = useState("000");
  const [label, setLabel] = useState("(Loading)");
  const [name, setName] = useState(() => nameForPath(pathname));

  const countTimer = useRef(null);
  const navTimer = useRef(null);
  const liftTimer = useRef(null);
  const resetTimer = useRef(null);
  const rafA = useRef(0);
  const rafB = useRef(0);
  const navigating = useRef(false);
  const prevPath = useRef(pathname);

  const countTo = (interval, done) => {
    clearInterval(countTimer.current);
    let current = 0;

    countTimer.current = setInterval(() => {
      current = Math.min(100, current + 9);
      setCount(String(current).padStart(3, "0"));

      if (current >= 100) {
        clearInterval(countTimer.current);
        countTimer.current = null;
        if (done) done();
      }
    }, interval);
  };

  const finishReset = () => {
    setPhase("reset");
    rafA.current = requestAnimationFrame(() => {
      rafB.current = requestAnimationFrame(() => setPhase("idle"));
    });
  };

  // First load: show the loading overlay, then lift it away.
  useEffect(() => {
    const reduce = matchMedia(
      "(prefers-reduced-motion:reduce)"
    ).matches;

    if (reduce) {
      setPhase("idle");
      return;
    }

    setName(nameForPath(pathname));
    setLabel("(Loading)");
    setCount("000");
    setPhase("is-cover");

    countTo(45, () => {
      liftTimer.current = setTimeout(() => {
        setPhase("up");
        resetTimer.current = setTimeout(finishReset, 750);
      }, 250);
    });

    return () => {
      clearInterval(countTimer.current);
      clearTimeout(liftTimer.current);
      clearTimeout(resetTimer.current);
      cancelAnimationFrame(rafA.current);
      cancelAnimationFrame(rafB.current);
    };
    // Run once on mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A new route has rendered behind the overlay: lift the overlay.
  useEffect(() => {
    if (prevPath.current === pathname) return;

    prevPath.current = pathname;
    setName(nameForPath(pathname));

    if (!navigating.current) return;
    navigating.current = false;

    clearInterval(countTimer.current);
    clearTimeout(navTimer.current);
    setCount("100");

    liftTimer.current = setTimeout(() => {
      setPhase("up");
      resetTimer.current = setTimeout(finishReset, 750);
    }, 250);

    return () => {
      clearTimeout(liftTimer.current);
      clearTimeout(resetTimer.current);
      cancelAnimationFrame(rafA.current);
      cancelAnimationFrame(rafB.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Intercept internal link clicks and play the transition first.
  useEffect(() => {
    const onClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor =
        event.target instanceof Element
          ? event.target.closest("a")
          : null;

      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;

      let url;
      try {
        url = new URL(anchor.href, location.href);
      } catch {
        return;
      }

      if (url.origin !== location.origin) return;
      if (/\.pdf$/i.test(url.pathname)) return;
      if (
        url.pathname === location.pathname &&
        url.search === location.search
      ) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      // Already transitioning: ignore the extra click rather than
      // letting the browser start a full page navigation.
      if (navigating.current) return;

      const destination = `${url.pathname}${url.search}${url.hash}`;

      if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
        router.push(destination);
        return;
      }

      clearTimeout(liftTimer.current);
      clearTimeout(resetTimer.current);
      navigating.current = true;
      setName(nameForPath(url.pathname));
      setLabel("(Next)");
      setCount("000");
      setPhase("in");
      countTo(55);

      clearTimeout(navTimer.current);
      navTimer.current = setTimeout(() => {
        clearInterval(countTimer.current);
        router.push(destination);
      }, 720);
    };

    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimeout(navTimer.current);
      clearInterval(countTimer.current);
    };
  }, [router]);

  return (
    <div className={`tr ${phase}`} aria-hidden="true">
      <span className="mono" id="lbl">
        {label}
      </span>
      <b id="pname">{name}</b>
      <span
        className="mono"
        style={{ display: "flex", justifyContent: "space-between" }}
      >
        <span>IT, security &amp; web</span>
        <span id="cnt">{count}</span>
      </span>
    </div>
  );
}
