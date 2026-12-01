import { useEffect, useRef } from "react";

// Nieve en <canvas>: ligera, no bloquea clics, se pausa con la pestaña oculta
// y respeta "prefers-reduced-motion".
function Snowfall({ isDarkMode }) {
  const canvasRef = useRef(null);
  const darkRef = useRef(isDarkMode);

  useEffect(() => {
    darkRef.current = isDarkMode;
  }, [isDarkMode]);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let flakes = [];
    let rafId = null;
    let lastTime = performance.now();

    const createFlake = (randomY = true) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      r: Math.random() * 2.6 + 0.8,
      speed: Math.random() * 30 + 20, // px/s
      drift: Math.random() * 0.8 + 0.2,
      phase: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.5 + 0.4,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Menos copos en pantallas pequeñas
      const target = Math.round(Math.min(140, (width * height) / 12000));
      if (flakes.length < target) {
        for (let i = flakes.length; i < target; i++) flakes.push(createFlake());
      } else {
        flakes = flakes.slice(0, target);
      }
    };

    const draw = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      ctx.clearRect(0, 0, width, height);

      // En modo claro los copos blancos no se ven: usamos un azul hielo
      const color = darkRef.current ? "255, 255, 255" : "125, 170, 210";

      for (const f of flakes) {
        f.phase += dt * f.drift;
        f.y += f.speed * dt;
        f.x += Math.sin(f.phase) * f.drift * 0.6;

        if (f.y > height + 10) Object.assign(f, createFlake(false));
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${f.opacity})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
    />
  );
}

export default Snowfall;
