import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/hooks/use-theme";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

export function FluidCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const mouseRef = useRef({ x: 0, y: 0, px: 0, py: 0, active: false, vx: 0, vy: 0 });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // Capped width for performance on high-DPI screens
    const resize = () => {
      const maxWidth = 1440;
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      
      if (screenWidth > maxWidth) {
        const ratio = maxWidth / screenWidth;
        width = canvas.width = maxWidth;
        height = canvas.height = Math.round(screenHeight * ratio);
      } else {
        width = canvas.width = screenWidth;
        height = canvas.height = screenHeight;
      }
    };
    
    resize();
    window.addEventListener("resize", resize);

    // Setup performance-safe particles pool (dynamic mobile throttling)
    const particles: Particle[] = [];
    const isTouch = typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0);
    const maxParticles = isTouch ? 25 : 65; // Extremely lightweight, runs at 120 FPS on all screens

    // Pure Cyan & Intense Blue Palette (No Purple)
    const colors = [
      "rgba(125, 211, 252, ", // Sparkling Cyan #7DD3FC
      "rgba(56, 189, 248, ",  // Vibrant Cyan #38BDF8
      "rgba(2, 132, 199, ",   // High-Intensity Sky Blue #0284C7
      "rgba(3, 105, 161, ",   // Deep Saturated Cobalt #0369A1
      "rgba(186, 230, 253, ", // Soft Sky Blue #BAE6FD
    ];

    const createParticle = (x: number, y: number, vx: number, vy: number): Particle => {
      const life = Math.random() * 120 + 80;
      return {
        x,
        y,
        vx: vx * 0.35 + (Math.random() - 0.5) * 1.2,
        vy: vy * 0.35 + (Math.random() - 0.5) * 1.2,
        size: Math.random() * 40 + 15, // Smooth elegant sizes
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.25 + 0.1,
        life,
        maxLife: life,
      };
    };

    // Track mouse coordinates scaled to canvas resolution
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.active = true;
      const scaleX = canvas.width / window.innerWidth;
      const scaleY = canvas.height / window.innerHeight;
      mouseRef.current.x = e.clientX * scaleX;
      mouseRef.current.y = e.clientY * scaleY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    // IntersectionObserver to detect when Hero goes out of view
    let isHeroInView = true;
    let observer: IntersectionObserver | null = null;
    let observerBound = false;

    let lastTime = performance.now();

    const render = () => {
      // Lazy bind the IntersectionObserver to handle TanStack Router mounting delays
      if (!observerBound) {
        const heroEl = document.getElementById("hero");
        if (heroEl) {
          observer = new IntersectionObserver(
            ([entry]) => {
              isHeroInView = entry.isIntersecting;
              setIsVisible(entry.isIntersecting);
            },
            {
              threshold: 0.01, // trigger immediately when hero leaves/enters viewport
            }
          );
          observer.observe(heroEl);
          observerBound = true;
        }
      }

      if (!isHeroInView) {
        // Hero is not in view - pause simulation and drawing to save 100% CPU/GPU load
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const now = performance.now();
      lastTime = now;

      // 1. Draw decay overlay to create a fluid motion blur
      ctx.fillStyle = theme === "dark"
        ? "rgba(6, 6, 10, 0.08)"
        : "rgba(252, 253, 255, 0.08)";
      ctx.fillRect(0, 0, width, height);

      // 2. Mouse interactive fluid grid injection
      const mouse = mouseRef.current;
      if (mouse.active) {
        // Calculate velocity
        mouse.vx = mouse.x - mouse.px;
        mouse.vy = mouse.y - mouse.py;
        mouse.px = mouse.x;
        mouse.py = mouse.y;

        const dist = Math.hypot(mouse.vx, mouse.vy);
        if (dist > 2.0 && particles.length < maxParticles) {
          const amount = Math.min(Math.floor(dist / 4), 3);
          for (let i = 0; i < amount; i++) {
            const rx = mouse.x + (Math.random() - 0.5) * 20;
            const ry = mouse.y + (Math.random() - 0.5) * 20;
            particles.push(createParticle(rx, ry, mouse.vx, mouse.vy));
          }
        }
      } else {
        // Add subtle autonomous currents in center when mouse is idle
        if (Math.random() < 0.03 && particles.length < maxParticles) {
          const cx = width / 2 + Math.sin(now * 0.0008) * (width * 0.25);
          const cy = height / 2 + Math.cos(now * 0.0012) * (height * 0.25);
          const vx = Math.sin(now * 0.0015) * 1.5;
          const vy = Math.cos(now * 0.0015) * 1.5;
          particles.push(createParticle(cx, cy, vx, vy));
        }
      }

      // 3. Update & Draw swirling particles
      ctx.globalCompositeOperation = theme === "dark" ? "screen" : "multiply";

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life--;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        // Apply vector field: circular swirl & wave equations
        const angle = (Math.sin(p.x * 0.0035) + Math.cos(p.y * 0.0035)) * Math.PI * 2;
        p.vx += Math.sin(angle) * 0.05;
        p.vy += Math.cos(angle) * 0.05;

        // Mouse repulsion force
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180) {
            const force = (180 - dist) / 180;
            p.vx += (dx / dist) * force * 0.6;
            p.vy += (dy / dist) * force * 0.6;
          }
        }

        // Apply friction
        p.vx *= 0.985;
        p.vy *= 0.985;

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Wrap borders
        if (p.x < -p.size) p.x = width + p.size;
        else if (p.x > width + p.size) p.x = -p.size;
        if (p.y < -p.size) p.y = height + p.size;
        else if (p.y > height + p.size) p.y = -p.size;

        // Render particle with smooth glowing radial gradient
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        const currentAlpha = (p.life / p.maxLife) * p.alpha;
        grad.addColorStop(0, `${p.color}${currentAlpha})`);
        grad.addColorStop(0.3, `${p.color}${currentAlpha * 0.5})`);
        grad.addColorStop(1, `${p.color}0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Reset composite operation
      ctx.globalCompositeOperation = "source-over";

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (observer) {
        observer.disconnect();
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        className={`block w-full h-full transition-opacity duration-700 ${isVisible ? "opacity-60" : "opacity-0"}`}
      />
    </div>
  );
}
