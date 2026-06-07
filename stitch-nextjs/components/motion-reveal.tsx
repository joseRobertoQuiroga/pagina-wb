"use client";
import { motion, type Easing } from "framer-motion";
import { ReactNode, CSSProperties } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section";
  id?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
};

const dirVariants = {
  up: { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -30 }, visible: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 30 }, visible: { opacity: 1, x: 0 } },
  none: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
};

export function MotionReveal({ children, delay = 0, className, as = "div", id, direction = "up", duration = 0.2 }: Props) {
  const Component = as === "section" ? motion.section : motion.div;
  const v = dirVariants[direction];
  return (
    <Component
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={v}
      transition={{ duration, delay, ease: easeOut }}
    >
      {children}
    </Component>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
  stagger?: number;
};

export function MotionStagger({ children, className, delay = 0, style, stagger = 0.04 }: StaggerProps) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

const easeOut: Easing = [0.25, 0.1, 0.25, 1];

export const motionItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: easeOut } },
};

export const motionItemScale = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: easeOut } },
};
