import { useEffect, useRef } from "react";
import { useTheme } from "../context/theme-context";
import type { Theme } from "../context/theme-context";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  c: number;
  ttl: number; // frames left for click bursts; Infinity for permanent particles
}

// rgb triplets per theme: accent, accent-2, warm
const PALETTES: Record<Theme, { colors: string[]; dot: number; line: number }> = {
  dark: { colors: ["142,155,255", "63,214,205", "255,176,103"], dot: 0.85, line: 0.28 },
  light: { colors: ["67,88,238", "11,158,151", "217,115,26"], dot: 0.75, line: 0.3 },
};

const LINK_DISTANCE = 130;
const POINTER_REACH = 160;
const MAX_BURST = 40;

/**
 * Interactive particle network behind the page. Particles drift, connect to
 * their neighbours, link to the pointer and move away from it. Clicking an empty
 * area releases a small burst of new particles.
 */
export default function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<Theme>("dark");
  const redrawRef = useRef<() => void>(() => {});
  const { theme } = useTheme();

  useEffect(() => {
    themeRef.current = theme;
    redrawRef.current();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let raf = 0;
    let particles: Particle[] = [];
    const pointer = { x: -9999, y: -9999 };

    const make = (x = Math.random() * width, y = Math.random() * height, ttl = Infinity): Particle => {
      const speed = 0.15 + Math.random() * 0.35;
      const angle = Math.random() * Math.PI * 2;
      return {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1.2 + Math.random() * 1.8,
        c: Math.floor(Math.random() * 3),
        ttl,
      };
    };

    const draw = () => {
      const { colors, dot, line } = PALETTES[themeRef.current];
      ctx.clearRect(0, 0, width, height);

      // links between close particles
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DISTANCE) {
            ctx.strokeStyle = `rgba(${colors[a.c]},${((1 - d / LINK_DISTANCE) * line).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        // links from the pointer to nearby particles
        const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pd < POINTER_REACH) {
          ctx.strokeStyle = `rgba(${colors[a.c]},${((1 - pd / POINTER_REACH) * line * 2).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      // the particles themselves
      for (const p of particles) {
        const fade = Number.isFinite(p.ttl) ? Math.min(1, p.ttl / 60) : 1;
        ctx.fillStyle = `rgba(${colors[p.c]},${(dot * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // move gently away from the pointer
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 110) {
          const push = (1 - dist / 110) * 1.2;
          p.x += (dx / dist) * push;
          p.y += (dy / dist) * push;
        }

        // wrap around the edges
        if (p.x < -10) p.x = width + 10;
        else if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        else if (p.y > height + 10) p.y = -10;

        p.ttl -= 1;
        if (p.ttl <= 0) particles.splice(i, 1);
      }
    };

    const tick = () => {
      step();
      draw();
      raf = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.round(Math.min(95, Math.max(28, (width * height) / 16000)));
      const base = particles.filter((p) => p.ttl === Infinity);
      while (base.length < target) base.push(make());
      particles = base.slice(0, target);
      if (reduceMotion) draw();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onClick = (e: MouseEvent) => {
      if (reduceMotion) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("a,button,input,textarea,select,label,[role='dialog']")) return;
      const burst = particles.filter((p) => p.ttl !== Infinity).length;
      for (let i = 0; i < 6 && burst + i < MAX_BURST; i++) {
        const p = make(e.clientX, e.clientY, 140 + Math.random() * 80);
        p.vx *= 3;
        p.vy *= 3;
        particles.push(p);
      }
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduceMotion) raf = requestAnimationFrame(tick);
    };

    resize();
    redrawRef.current = reduceMotion ? draw : () => {};
    if (!reduceMotion) raf = requestAnimationFrame(tick);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("click", onClick);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      redrawRef.current = () => {};
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />;
}
