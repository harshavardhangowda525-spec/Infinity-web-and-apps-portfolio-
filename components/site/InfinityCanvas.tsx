"use client";
import { useEffect, useRef } from "react";

type P = { t: number; sp: number; o: number; x: number; y: number; vx: number; vy: number; s: number };

/**
 * Particles flowing along a lemniscate (∞). The pointer pushes them away and they spring back.
 * Colour shifts from cobalt on the left loop to amber on the right. Pauses when off-screen.
 */
export default function InfinityCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d", { alpha: false })!;
    const host = cv.parentElement!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, cx = 0, cy = 0, A = 0, mx = -9999, my = -9999, raf = 0, visible = true, time = 0;
    const N = innerWidth < 700 ? 320 : 700;

    const size = () => {
      const dpr = Math.min(1.25, devicePixelRatio || 1);
      const r = cv.getBoundingClientRect();
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const wide = W > 900;
      cx = wide ? W * 0.7 : W * 0.5;
      cy = wide ? H * 0.46 : H * 0.5;
      A = wide ? Math.min(W * 0.27, 360) : Math.min(W * 0.42, 220);
      ctx.fillStyle = "#06070F"; ctx.fillRect(0, 0, W, H);
    };
    const lem = (t: number): [number, number] => {
      const s = Math.sin(t), c = Math.cos(t), d = 1 + s * s;
      return [cx + (A * c) / d, cy + ((A * s * c) / d) * 1.15];
    };
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

    size();
    const P: P[] = Array.from({ length: N }, () => {
      const t = Math.random() * Math.PI * 2, [x, y] = lem(t);
      return { t, sp: (0.0016 + Math.random() * 0.0026) * (Math.random() < 0.5 ? 1 : 1.25), o: gauss() * A * 0.16, x, y, vx: 0, vy: 0, s: Math.random() * 1.4 + 0.4 };
    });

    const draw = () => {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(6,7,15,.22)";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      time += 0.01;
      for (const p of P) {
        if (!reduced) p.t += p.sp;
        const [tx, ty] = lem(p.t), [nx, ny] = lem(p.t + 0.01);
        const dx = nx - tx, dy = ny - ty, L = Math.hypot(dx, dy) || 1;
        const ox = -dy / L, oy = dx / L, wob = Math.sin(time * 2 + p.t * 3) * 4;
        p.vx += (tx + ox * (p.o + wob) - p.x) * 0.05;
        p.vy += (ty + oy * (p.o + wob) - p.y) * 0.05;
        const ddx = p.x - mx, ddy = p.y - my, d2 = ddx * ddx + ddy * ddy;
        if (d2 < 16000) { const f = ((16000 - d2) / 16000) * 4.5, d = Math.sqrt(d2) || 1; p.vx += (ddx / d) * f; p.vy += (ddy / d) * f; }
        p.vx *= 0.82; p.vy *= 0.82; p.x += p.vx; p.y += p.vy;
        const k = Math.max(0, Math.min(1, (p.x - (cx - A)) / (2 * A)));
        const r = Math.round(91 + 164 * k), g = Math.round(124 + 30 * k), b = Math.round(255 - 163 * k);
        const sp = Math.min(1, Math.hypot(p.vx, p.vy) / 6);
        ctx.fillStyle = `rgba(${r},${g},${b},${0.55 + sp * 0.45})`;
        const r2 = (p.s + sp * 1.2) * 1.6;
        ctx.fillRect(p.x - r2 / 2, p.y - r2 / 2, r2, r2);
      }
    };
    let last = 0;
    const loop = (t = 0) => {
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(loop);
      if (t - last < 15) return; // cap at ~60fps on 120Hz screens
      last = t;
      draw();
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && visible && !reduced) loop(); };
    document.addEventListener("visibilitychange", onVis);

    for (let i = 0; i < 25; i++) draw(); // pre-warm so the first frame already shows the loop

    const onMove = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const onLeave = () => { mx = my = -9999; };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) loop();
    });
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    addEventListener("resize", size);
    io.observe(cv);

    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      removeEventListener("resize", size);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
