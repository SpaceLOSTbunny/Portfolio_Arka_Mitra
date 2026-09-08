import { useEffect, useRef } from "react";
import "./BackgroundTexture.css";

const PALETTE = {
  dark: { dot: "rgba(237, 231, 220, 0.16)", accent: "rgba(224, 179, 100, 0.9)" },
  light: { dot: "rgba(31, 28, 23, 0.14)", accent: "rgba(150, 96, 31, 0.85)" },
};

export default function BackgroundTexture({ theme }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let points = [];
    let animationId = null;
    const mouse = { x: -9999, y: -9999 };

    const buildPoints = () => {
      const gap = 46;
      points = [];
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          points.push({ x, y });
        }
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildPoints();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const palette = PALETTE[themeRef.current] || PALETTE.dark;
      ctx.fillStyle = palette.dot;
      points.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const palette = PALETTE[themeRef.current] || PALETTE.dark;
      const radius = 150;

      points.forEach((p) => {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let size = 1.2;
        let color = palette.dot;

        if (dist < radius) {
          const strength = 1 - dist / radius;
          size = 1.2 + strength * 2.6;
          color = palette.accent;
        }

        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    const handleMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();

    if (reduceMotion) {
      drawStatic();
    } else {
      draw();
      window.addEventListener("mousemove", handleMove, { passive: true });
      window.addEventListener("mouseleave", handleLeave);
    }

    window.addEventListener("resize", resize);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-texture" aria-hidden="true" />;
}
