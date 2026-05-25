import { useEffect, useRef, useState, type CSSProperties } from "react";

export function useScrollScale<T extends HTMLElement>() {
  const elementRef = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // Use IntersectionObserver to completely eliminate scroll listeners and prevent layout thrashing (reflow)
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        threshold: 0.1,
        rootMargin: "-12% 0px -12% 0px", // triggers cleanly as elements enter the middle active viewport space
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  const style: CSSProperties = {
    transform: visible ? "scale(1)" : "scale(0.93)",
    opacity: visible ? 1 : 0.78,
    transition: "transform 480ms cubic-bezier(0.16, 1, 0.3, 1), opacity 480ms cubic-bezier(0.16, 1, 0.3, 1)",
    willChange: "transform, opacity",
  };

  return { ref: elementRef, visible, style };
}
