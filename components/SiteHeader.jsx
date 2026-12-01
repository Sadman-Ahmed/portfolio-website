"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import DhakaClock from "./DhakaClock";

const NAV = [
  { href: "/work/", label: "Work" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/resume/", label: "Resume" },
];

const MENU = [
  { href: "/", label: "Home", index: "01" },
  { href: "/work/", label: "Work", index: "02" },
  { href: "/about/", label: "About", index: "03" },
  { href: "/services/", label: "Services", index: "04" },
  { href: "/resume/", label: "Resume", index: "05" },
  { href: "/security/", label: "Security", index: "06" },
  { href: "/apps/", label: "Apps", index: "07" },
  { href: "/contact/", label: "Contact", index: "08" },
];

function clean(path) {
  return path.replace(/\/+$/, "") || "/";
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const menu = menuRef.current;
    if (menu) menu.inert = !open;

    document.documentElement.style.overflow = open ? "hidden" : "";

    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href) => clean(pathname) === clean(href);

  return (
    <>
      <header>
        <a className="logo" href="/" aria-label="Sadman Ahmed, home">
          Sadman<em><mark>a</mark>hmed</em>
        </a>
        <DhakaClock />
        <nav className="nav" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
          <a className="pill solid" data-mag href="/contact/">
            Let&apos;s talk
          </a>
          <button
            id="menubtn"
            data-mag
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </header>
      <div className={`menu${open ? " open" : ""}`} id="menu" ref={menuRef}>
        <ul>
          {MENU.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                <span>{item.index}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mono">
          sdmn.ahmd@gmail.com &nbsp;/&nbsp; Dhaka, Bangladesh
        </div>
      </div>
    </>
  );
}
