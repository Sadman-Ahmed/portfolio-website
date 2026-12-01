"use client";

import { useEffect, useState } from "react";

export default function DhakaClock() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const tick = () => {
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Dhaka",
        })
      );
    };

    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="mono clock">
      Dhaka, BD / <span id="t">{time}</span>
    </span>
  );
}
