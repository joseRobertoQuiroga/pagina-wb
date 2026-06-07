"use client";
import { useState } from "react";
import { Play } from "lucide-react";

type Props = {
  videoSrc?: string;
  posterSrc: string;
  alt: string;
  className?: string;
};

export default function ProductDemo({ videoSrc, posterSrc, alt, className = "" }: Props) {
  const [playing, setPlaying] = useState(false);

  if (!videoSrc) {
    return (
      <div className={`relative overflow-hidden rounded-2xl bg-muted ${className}`}>
        <img src={posterSrc} alt={alt} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
          <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
            <Play className="w-6 h-6 text-accent ml-0.5" />
          </div>
        </div>
      </div>
    );
  }

  if (playing) {
    return (
      <video
        src={videoSrc}
        controls
        autoPlay
        className={`w-full rounded-2xl ${className}`}
        poster={posterSrc}
      />
    );
  }

  return (
    <button
      onClick={() => setPlaying(true)}
      className={`relative overflow-hidden rounded-2xl bg-muted group cursor-pointer text-left ${className}`}
    >
      <img src={posterSrc} alt={alt} className="w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
        <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
          <Play className="w-6 h-6 text-accent ml-0.5" />
        </div>
      </div>
    </button>
  );
}
