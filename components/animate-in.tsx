"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type AnimationVariant = "fade-up" | "fade-in" | "slide-in-left" | "slide-in-right" | "scale-up" | "blur-in";

interface AnimateInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: AnimationVariant;
  duration?: number;
}

const variantStyles: Record<AnimationVariant, { from: string; to: string }> = {
  "fade-up": {
    from: "translate-y-8 opacity-0",
    to: "translate-y-0 opacity-100",
  },
  "fade-in": {
    from: "opacity-0",
    to: "opacity-100",
  },
  "slide-in-left": {
    from: "-translate-x-8 opacity-0",
    to: "translate-x-0 opacity-100",
  },
  "slide-in-right": {
    from: "translate-x-8 opacity-0",
    to: "translate-x-0 opacity-100",
  },
  "scale-up": {
    from: "scale-95 opacity-0",
    to: "scale-100 opacity-100",
  },
  "blur-in": {
    from: "blur-sm opacity-0",
    to: "blur-0 opacity-100",
  },
};

export function AnimateIn({
  children,
  className,
  delay = 0,
  variant = "fade-up",
  duration = 700,
}: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const el = ref.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  const { from, to } = variantStyles[variant];

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all ease-out",
        isVisible ? to : from,
        className
      )}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </div>
  );
}
