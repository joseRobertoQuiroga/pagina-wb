"use client";
import { ChevronUp, ChevronDown } from "lucide-react";

export type SectionDef = {
  id: string;
  label: string;
};

export function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function SectionNav({
  ids,
  active,
  total,
}: {
  ids: SectionDef[];
  active: string;
  total?: number;
}) {
  const activeIdx = ids.findIndex((s) => s.id === active);

  return (
    <>
      {/* Lateral nav */}
      <nav
        className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-3"
        aria-label="Navegación rápida"
      >
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-border/60 -z-10" />
        {ids.map((s, i) => (
          <button
            key={s.id}
            onClick={() => scrollTo(s.id)}
            className="group flex items-center gap-3"
            aria-label={s.label}
            aria-current={active === s.id ? "true" : undefined}
          >
            <span
              className={`block rounded-full transition-all duration-500 ${
                active === s.id
                  ? "w-3 h-3 bg-accent shadow-lg shadow-accent/30 scale-110"
                  : i < activeIdx
                    ? "w-2 h-2 bg-accent/40"
                    : "w-2 h-2 bg-border hover:bg-secondary"
              }`}
            />
            <span
              className={`text-xs font-medium transition-all duration-300 whitespace-nowrap ${
                active === s.id
                  ? "text-accent opacity-100 translate-x-0"
                  : "text-secondary opacity-0 -translate-x-2 group-hover:opacity-60 group-hover:translate-x-0"
              }`}
            >
              {s.label}
            </span>
          </button>
        ))}
      </nav>

      {/* Slide counter */}
      {total && total > 0 && (
        <div className="slide-counter" aria-live="polite">
          <span className="current">{String(activeIdx + 1).padStart(2, "0")}</span>
          <span className="text-xs">/{String(total).padStart(2, "0")}</span>
        </div>
      )}

      {/* Arrow navigation for mobile */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-2">
        <button
          onClick={() => activeIdx > 0 && scrollTo(ids[activeIdx - 1].id)}
          disabled={activeIdx <= 0}
          className="slide-nav-arrow"
          aria-label="Sección anterior"
        >
          <ChevronUp size={16} />
        </button>
        <button
          onClick={() => activeIdx < ids.length - 1 && scrollTo(ids[activeIdx + 1].id)}
          disabled={activeIdx >= ids.length - 1}
          className="slide-nav-arrow"
          aria-label="Siguiente sección"
        >
          <ChevronDown size={16} />
        </button>
      </div>
    </>
  );
}
