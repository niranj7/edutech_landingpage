import { useRef, useState, useEffect, type CSSProperties } from "react";

interface UseTiltOptions {
  maxRotation?: number; // max tilt degrees
  perspective?: number; // 3D perspective distance
  scale?: number;       // scale factor on hover
  speed?: number;       // transition speed in ms
}

export function useTilt<T extends HTMLElement>({
  maxRotation = 10,
  perspective = 1000,
  scale = 1.03,
  speed = 300,
}: UseTiltOptions = {}) {
  const elementRef = useRef<T | null>(null);
  const [tiltStyle, setTiltStyle] = useState<CSSProperties>({
    transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
    transition: `transform ${speed}ms cubic-bezier(0.16, 1, 0.3, 1)`,
    transformStyle: "preserve-3d",
  });
  const [glareStyle, setGlareStyle] = useState<CSSProperties>({
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    opacity: 0,
    background: "radial-gradient(circle 0px at 0px 0px, rgba(255, 255, 255, 0), transparent)",
    transition: "opacity 300ms ease, background 50ms ease",
    zIndex: 5,
    mixBlendMode: "overlay",
  });

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // Completely bypass tilt listeners on touch/mobile screens to optimize scroll performance
    const isTouch = typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0);
    if (isTouch) return;

    let requestRef = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left; // mouse x relative to card
      const y = e.clientY - rect.top;  // mouse y relative to card

      const width = rect.width;
      const height = rect.height;

      // Normalize values between -0.5 and 0.5
      const xc = (x / width) - 0.5;
      const yc = (y / height) - 0.5;

      // Calculate rotation angles
      const rotateY = xc * maxRotation;
      const rotateX = -yc * maxRotation;

      cancelAnimationFrame(requestRef);
      requestRef = requestAnimationFrame(() => {
        setTiltStyle({
          transform: `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
          transition: "transform 100ms cubic-bezier(0.16, 1, 0.3, 1)",
          transformStyle: "preserve-3d",
        });

        // Glowing gradient color from brand colors
        setGlareStyle((prev) => ({
          ...prev,
          opacity: 0.8,
          background: `radial-gradient(circle 250px at ${x}px ${y}px, rgba(125, 211, 252, 0.15) 0%, rgba(186, 230, 253, 0.05) 50%, transparent 100%)`,
          transition: "opacity 300ms ease",
        }));
      });
    };

    const handleMouseEnter = () => {
      // Immediate response on mouse enter
      setGlareStyle((prev) => ({
        ...prev,
        opacity: 0.4,
      }));
    };

    const handleMouseLeave = () => {
      cancelAnimationFrame(requestRef);
      setTiltStyle({
        transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
        transition: `transform ${speed}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        transformStyle: "preserve-3d",
      });
      setGlareStyle((prev) => ({
        ...prev,
        opacity: 0,
        transition: `opacity ${speed}ms ease`,
      }));
    };

    el.addEventListener("mousemove", handleMouseMove, { passive: true });
    el.addEventListener("mouseenter", handleMouseEnter, { passive: true });
    el.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseenter", handleMouseEnter);
      el.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(requestRef);
    };
  }, [maxRotation, perspective, scale, speed]);

  return { ref: elementRef, tiltStyle, glareStyle };
}
