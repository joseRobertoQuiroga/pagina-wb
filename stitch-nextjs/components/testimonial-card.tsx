"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { motionItem } from "./motion-reveal";

type Props = {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
};

export function TestimonialCard({ quote, author, role, company, rating }: Props) {
  const initial = author.charAt(0);
  const colors = ["bg-blue-100 text-blue-600", "bg-emerald-100 text-emerald-600", "bg-purple-100 text-purple-600"];
  const color = colors[author.length % colors.length];

  return (
    <motion.div
      variants={motionItem}
      className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow border border-border/10"
    >
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <blockquote className="text-sm text-secondary leading-relaxed mb-6 italic">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center font-bold text-sm`}>
          {initial}
        </div>
        <div>
          <div className="font-bold text-sm text-foreground">{author}</div>
          <div className="text-xs text-secondary">{role}, {company}</div>
        </div>
      </div>
    </motion.div>
  );
}

export function TestimonialCardSimple({ quote, author, role, company, rating }: Props) {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white">
      <div className="flex gap-1 mb-3">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <blockquote className="text-sm text-white/80 leading-relaxed mb-4 italic">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="text-xs text-white/60 font-medium">{author} · {company}</div>
    </div>
  );
}
