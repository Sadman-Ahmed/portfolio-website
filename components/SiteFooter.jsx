"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteFooter() {
  const pathname = usePathname();
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const onResume = (pathname || "").replace(/\/+$/, "") === "/resume";
  const resumeHref = onResume
    ? "/resume/"
    : "/assets/Sadman-Ahmed-Resume.pdf";

  return (
    <footer className="mono">
      <span>
        <a href="https://www.linkedin.com/in/sdmn-ahmd/">LinkedIn</a>{" "}
        &nbsp;/&nbsp;{" "}
        <a href="https://github.com/Sadman-Ahmed">GitHub</a> &nbsp;/&nbsp;{" "}
        <a href={resumeHref}>Resume</a>
      </span>
      <span>&copy;{year} Sadman Ahmed</span>
      <a href="#top">Back to top &uarr;</a>
    </footer>
  );
}
