"use client";
import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
};

export default function ImageWithSkeleton({ src, alt, className = "" }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-muted ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-muted via-white/20 to-muted animate-shimmer" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
