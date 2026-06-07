"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import Link from "next/link";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

const spring = { type: "spring" as const, stiffness: 400, damping: 17 };

const variantStyles = {
  primary: "bg-accent text-white hover:bg-accent-dark",
  secondary: "bg-white text-accent border border-border hover:bg-muted",
  ghost: "bg-transparent text-secondary hover:text-accent",
};

export function AnimatedButton({ children, href, onClick, variant = "primary", className = "", type = "button", disabled }: Props) {
  const base = "inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition-colors cursor-pointer";

  if (href) {
    return (
      <motion.span whileHover={{ scale: 0.97 }} whileTap={{ scale: 0.95 }} transition={spring} className="inline-block">
        <Link href={href} className={`${base} ${variantStyles[variant]} ${className}`}>
          {children}
        </Link>
      </motion.span>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 0.97 }}
      whileTap={{ scale: 0.95 }}
      transition={spring}
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={`${base} ${variantStyles[variant]} ${className} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      {children}
    </motion.button>
  );
}
