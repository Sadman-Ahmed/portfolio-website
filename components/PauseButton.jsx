"use client";

import { useEffect, useState } from "react";

export default function PauseButton() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("paused", paused);

    return () => {
      document.documentElement.classList.remove("paused");
    };
  }, [paused]);

  return (
    <button
      className="btnlink mono"
      id="pause"
      type="button"
      onClick={() => setPaused((value) => !value)}
    >
      {paused ? "(Play motion)" : "(Pause motion)"}
    </button>
  );
}
