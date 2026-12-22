"use client";

import { useEffect, useRef } from "react";

// Decorative starfield. Seeded so it looks the same on every load, denser near the top.
export default function Starfield() {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    let seed = 20270114;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const draw = () => {
      const host = c.parentElement;
      if (!host) return;
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      seed = 20270114;
      const n = Math.round((w * h) / 5200);
      for (let i = 0; i < n; i++) {
        const x = rnd() * w;
        const y = Math.pow(rnd(), 1.7) * h;
        const r = rnd() * 1.15 + 0.25;
        const a = (1 - y / h) * 0.75 + 0.08;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244,239,228,${a.toFixed(3)})`;
        ctx.fill();
      }
    };

    draw();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);

    let t;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(draw, 150);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas id="stars" ref={ref} aria-hidden="true" />;
}
