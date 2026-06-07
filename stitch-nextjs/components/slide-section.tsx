"use client";
import { motion } from "framer-motion";
import { ReactNode, useRef, useEffect, useState } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
  background?: string;
  dark?: boolean;
  compact?: boolean;
};

export function SlideSection({ children, className, id, background, dark, compact }: Props) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`scroll-snap-align-start min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 relative ${
        dark ? "text-white" : "text-foreground"
      } ${compact ? "py-8 md:py-12" : ""} ${className || ""}`}
      style={background ? { backgroundColor: background } : undefined}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-7xl mx-auto"
      >
        {children}
      </motion.div>
    </section>
  );
}
