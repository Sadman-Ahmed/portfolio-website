"use client";

import { useEffect, useRef, useState } from "react";

function format(totalSeconds) {
  return (
    String(Math.floor(totalSeconds / 60)).padStart(2, "0") +
    ":" +
    String(totalSeconds % 60).padStart(2, "0")
  );
}

export default function FocusClock() {
  const [mode, setMode] = useState("pomo");
  const [time, setTime] = useState("25:00");
  const [progress, setProgress] = useState(0);
  const wrapRef = useRef(null);
  const phoneRef = useRef(null);

  useEffect(() => {
    const startedAt = Date.now();

    const id = setInterval(() => {
      const seconds = Math.floor((Date.now() - startedAt) / 1000);

      if (mode === "pomo") {
        setTime(format(Math.max(0, 1500 - seconds)));
        setProgress(Math.min(100, seconds / 15));
      } else {
        setTime(format(seconds % 3600));
        setProgress((seconds % 60) / 0.6);
      }
    }, 250);

    return () => clearInterval(id);
  }, [mode]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const phone = phoneRef.current;
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

    if (!wrap || !phone || !fine || reduce) return;

    const onMove = (event) => {
      const rect = wrap.getBoundingClientRect();
      const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 22;
      const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -22;

      phone.style.setProperty("--ry", `${rotateY}deg`);
      phone.style.setProperty("--rx", `${rotateX}deg`);
    };

    const onLeave = () => {
      phone.style.setProperty("--rx", "0deg");
      phone.style.setProperty("--ry", "0deg");
    };

    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    return () => {
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="stage">
      <div className="phone-wrap" ref={wrapRef}>
        <div className="phone" id="phone" ref={phoneRef}>
          <div className="screen">
            <span className="mono">Focus Clock (design preview)</span>
            <div className="tabs">
              <button
                type="button"
                data-mode="pomo"
                aria-pressed={mode === "pomo"}
                onClick={() => setMode("pomo")}
              >
                Pomodoro
              </button>
              <button
                type="button"
                data-mode="stop"
                aria-pressed={mode === "stop"}
                onClick={() => setMode("stop")}
              >
                Stopwatch
              </button>
            </div>
            <div
              className="ring"
              id="pring"
              style={{ "--p": progress }}
            >
              <div>
                <b id="ptime">{time}</b>
              </div>
            </div>
            <div className="wid">
              <span>
                Widget
                <br />
                Small
              </span>
              <span>
                Widget
                <br />
                Wide
              </span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="head">
          <h2>Focus Clock</h2>
        </div>
        <p className="big" style={{ fontSize: "clamp(1.3rem,2.4vw,2rem)" }}>
          A stopwatch and Pomodoro timer with an e-ink look, built for calm,
          distraction-free focus. Move your pointer over the phone and tap the
          tabs.
        </p>
        <dl style={{ marginTop: 32 }}>
          <div>
            <dt className="mono">Features</dt>
            <dd>Stopwatch, Pomodoro timer, home screen widgets</dd>
          </div>
          <div>
            <dt className="mono">Look</dt>
            <dd>E-ink aesthetic, designed in Figma</dd>
          </div>
          <div>
            <dt className="mono">Stack</dt>
            <dd>React Native with Expo</dd>
          </div>
          <div>
            <dt className="mono">Plan</dt>
            <dd>
              Launch on the Play Store and App Store, free with a one-time
              premium unlock for themes and widget customization
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
