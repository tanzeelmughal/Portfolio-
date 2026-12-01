"use client";

import { useEffect, useRef } from "react";

const GREEN = "#b8ff00";
const RED = "255, 59, 48"; // #ff3b30 as rgb
const TRAIL_LIFE_MS = 350;
const INTERACTIVE =
  "a, button, input, select, textarea, label, summary, [role='button']";

interface TrailPoint {
  x: number;
  y: number;
  t: number;
}

/**
 * Site-wide custom cursor: a green dot that sits exactly on the pointer,
 * a green ring that follows with a little lag, and a red line that trails
 * behind the movement and fades out when the mouse stops.
 * Only runs on devices with a precise pointer (mouse / trackpad).
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const canvas = canvasRef.current;
    if (!dot || !ring || !canvas) return;

    if (!window.matchMedia("(pointer: fine)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    document.documentElement.classList.add("custom-cursor");

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let mouseX = -100;
    let mouseY = -100;
    let ringX = mouseX;
    let ringY = mouseY;
    let visible = false;
    let hovering = false;
    let pressed = false;
    const trail: TrailPoint[] = [];
    let raf = 0;

    const setVisible = (v: boolean) => {
      visible = v;
      dot.style.opacity = v ? "1" : "0";
      ring.style.opacity = v ? "1" : "0";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        setVisible(true);
      }
      trail.push({ x: mouseX, y: mouseY, t: performance.now() });
      const target = e.target as Element | null;
      hovering = !!target?.closest?.(INTERACTIVE);
    };

    const onLeave = () => {
      setVisible(false);
      trail.length = 0;
    };
    const onDown = () => (pressed = true);
    const onUp = () => (pressed = false);

    const draw = () => {
      const now = performance.now();

      // Dot sticks to the pointer; ring eases toward it.
      const ease = 0.18;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;

      const dotScale = pressed ? 0.6 : hovering ? 0.5 : 1;
      const ringScale = pressed ? 0.8 : hovering ? 1.7 : 1;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      ring.style.backgroundColor = hovering ? "rgba(184,255,0,0.12)" : "transparent";

      // Red trailing line.
      while (trail.length && now - trail[0].t > TRAIL_LIFE_MS) trail.shift();
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (trail.length > 1) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < trail.length; i++) {
          const a = trail[i - 1];
          const b = trail[i];
          const life = 1 - (now - b.t) / TRAIL_LIFE_MS;
          const progress = i / trail.length;
          ctx.strokeStyle = `rgba(${RED}, ${life * 0.9})`;
          ctx.lineWidth = 0.5 + progress * 3;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      raf = requestAnimationFrame(draw);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("resize", resize);
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", resize);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, []);

  return (
    <div aria-hidden="true" className="custom-cursor-layer">
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed left-0 top-0 z-[9997]"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-9 w-9 rounded-full border-2 opacity-0"
        style={{
          borderColor: GREEN,
          transition: "opacity 0.2s ease, background-color 0.2s ease",
          willChange: "transform",
        }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2.5 w-2.5 rounded-full opacity-0"
        style={{
          backgroundColor: GREEN,
          boxShadow: `0 0 10px ${GREEN}, 0 0 20px rgba(184,255,0,0.5)`,
          transition: "opacity 0.2s ease",
          willChange: "transform",
        }}
      />
    </div>
  );
}
