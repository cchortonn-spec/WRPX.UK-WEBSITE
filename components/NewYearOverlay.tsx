"use client";

import { useEffect, useRef } from "react";
import { useSeasonActive } from "@/lib/use-season-active";

/**
 * New Year decorations: fireworks and light confetti over the top of each page.
 *
 * - Purely decorative: ignores clicks and taps.
 * - Stops once the visitor scrolls past the first screen, so it never
 *   distracts from the rest of the page.
 * - No fireworks or confetti for people whose device is set to "reduce motion".
 *
 * Dates: "newyear" in lib/seasonal-config.ts.
 * Colours: --newyear-* in app/globals.css.
 */

type Rocket = { x: number; y: number; burstY: number; color: string };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; fade: number; color: string };
type Confetti = {
  x: number;
  y: number;
  size: number;
  speed: number;
  phase: number;
  spin: number;
  color: string;
};

const COLOR_NAMES = ["--newyear-gold", "--newyear-white", "--newyear-pink"];

export function NewYearOverlay() {
  const active = useSeasonActive("newyear");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const styles = getComputedStyle(document.documentElement);
    const colors = COLOR_NAMES.map((name) => styles.getPropertyValue(name).trim() || "#ffffff");
    const randomColor = () => colors[Math.floor(Math.random() * colors.length)];

    let width = 0;
    let height = 0;
    let raf = 0;
    let last = 0;
    let nextRocketAt = 0;
    let rockets: Rocket[] = [];
    let sparks: Spark[] = [];
    let confetti: Confetti[] = [];

    const newConfetti = (startY: number): Confetti => ({
      x: Math.random() * width,
      y: startY,
      size: 5 + Math.random() * 4,
      speed: 0.6 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      spin: 0.001 + Math.random() * 0.002,
      color: randomColor(),
    });

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 768 ? 14 : 30;
      confetti = confetti.slice(0, count);
      while (confetti.length < count) confetti.push(newConfetti(Math.random() * height));
    };

    const burst = (rocket: Rocket) => {
      const small = width < 768;
      const count = small ? 56 : 90;
      const power = small ? 3.8 : 6;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const speed = power * (0.45 + Math.random() * 0.55);
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          fade: 0.01 + Math.random() * 0.008,
          color: Math.random() < 0.75 ? rocket.color : colors[1],
        });
      }
    };

    const frame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Past the first screen: stop completely until they scroll back up.
      if (window.scrollY > height * 0.9) {
        rockets = [];
        sparks = [];
        raf = 0;
        return;
      }

      const dt = Math.min((now - last) / 16.667, 3);
      last = now;

      for (let i = 0; i < confetti.length; i++) {
        const c = confetti[i];
        c.y += c.speed * dt;
        c.x += Math.sin(now * 0.001 + c.phase) * 0.4 * dt;
        if (c.y > height + 12) confetti[i] = newConfetti(-12);
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(now * c.spin + c.phase);
        // Squashing the width makes each piece look like it is flipping over.
        ctx.scale(Math.cos(now * c.spin * 1.7 + c.phase), 1);
        ctx.globalAlpha = 0.75;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
        ctx.restore();
      }

      if (now >= nextRocketAt) {
        rockets.push({
          x: width * (0.12 + Math.random() * 0.76),
          y: height,
          burstY: height * (0.22 + Math.random() * 0.14),
          color: randomColor(),
        });
        nextRocketAt = now + 1600 + Math.random() * 1800;
      }

      ctx.lineCap = "round";
      ctx.lineWidth = 2.5;

      rockets = rockets.filter((r) => {
        r.y -= height * 0.012 * dt;
        if (r.y <= r.burstY) {
          burst(r);
          return false;
        }
        ctx.globalAlpha = 0.7;
        ctx.strokeStyle = r.color;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x, r.y + 18);
        ctx.stroke();
        return true;
      });

      const drag = Math.pow(0.975, dt);
      sparks = sparks.filter((s) => {
        s.life -= s.fade * dt;
        if (s.life <= 0) return false;
        s.vx *= drag;
        s.vy = s.vy * drag + 0.035 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        // Stay bright for the first part of the burst, then fade out.
        ctx.globalAlpha = Math.min(1, s.life * 1.6);
        ctx.strokeStyle = s.color;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 7, s.y - s.vy * 7);
        ctx.stroke();
        return true;
      });

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    resize();
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  if (!active) return null;

  return <canvas ref={canvasRef} className="newyear-canvas" aria-hidden="true" />;
}
