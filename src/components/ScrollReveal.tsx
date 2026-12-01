"use client";

import { useEffect, useRef, ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
}

const OFFSET = 28;

/**
 * Reveals children when they enter the viewport and hides them again when
 * they leave, so the animation replays on every scroll pass.
 * Elements entering from the bottom (scrolling down) slide up into place;
 * elements entering from the top (scrolling up) slide down into place.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Hidden pose depends on which edge of the screen the element is beyond.
    const hiddenTransform = (fromTop: boolean) => {
      if (direction === "left") return `translateX(-${OFFSET}px)`;
      if (direction === "right") return `translateX(${OFFSET}px)`;
      if (direction === "none") return "none";
      return `translateY(${fromTop ? -OFFSET : OFFSET}px)`;
    };

    const hide = (fromTop: boolean) => {
      el.style.transitionDelay = "0ms";
      el.style.opacity = "0";
      el.style.transform = hiddenTransform(fromTop);
    };

    const show = () => {
      el.style.transitionDelay = `${delay}ms`;
      el.style.opacity = "1";
      el.style.transform = "none";
    };

    el.style.transition = "opacity 0.65s ease, transform 0.65s ease";
    el.style.willChange = "opacity, transform";
    hide(el.getBoundingClientRect().top < 0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
        } else {
          // Above the viewport -> it will re-enter from the top.
          hide(entry.boundingClientRect.top < 0);
        }
      },
      { threshold: 0.12, rootMargin: "-40px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
