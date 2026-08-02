import { useEffect, useRef } from "react";

/**
 * Fixed, decorative background: three slow-drifting gradient orbs plus a
 * faint grid. Pure CSS — no WebGL, so it costs nothing on first paint.
 */
export function BackgroundField() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -left-[15%] top-[-10%] h-[46rem] w-[46rem] rounded-full opacity-60 blur-[130px] animate-drift"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, color-mix(in oklab, var(--color-primary) 55%, transparent), transparent 70%)",
        }}
      />
      <div
        className="absolute right-[-12%] top-[22%] h-[38rem] w-[38rem] rounded-full opacity-50 blur-[120px] animate-drift"
        style={{
          animationDelay: "-9s",
          background:
            "radial-gradient(circle at 60% 40%, color-mix(in oklab, var(--color-primary-glow) 50%, transparent), transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-[-15%] left-[25%] h-[42rem] w-[42rem] rounded-full opacity-40 blur-[140px] animate-drift"
        style={{
          animationDelay: "-17s",
          background:
            "radial-gradient(circle at 50% 50%, color-mix(in oklab, var(--color-chart-3) 45%, transparent), transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--color-foreground) 1px, transparent 1px)",
          backgroundSize: "68px 68px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, #000 20%, transparent 75%)",
        }}
      />
    </div>
  );
}

/**
 * Slow-moving particle constellation behind the hero. Canvas-based, capped
 * particle count, paused entirely for reduced-motion visitors.
 */
export function ParticleField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.min(70, Math.round((width * height) / 22000));
      particles.length = 0;
      for (let i = 0; i < target; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r: Math.random() * 1.6 + 0.5,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const accent = getComputedStyle(canvas).getPropertyValue("--particle-color").trim() || "#7c74f5";

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      ctx.strokeStyle = accent;
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i]!;
          const b = particles[j]!;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.globalAlpha = (1 - dist / 130) * 0.16;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = accent;
      for (const p of particles) {
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
      style={{ ["--particle-color" as string]: "oklch(0.68 0.2 280)" }}
    />
  );
}
