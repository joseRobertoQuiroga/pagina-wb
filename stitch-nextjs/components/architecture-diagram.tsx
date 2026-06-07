"use client";
import { MotionReveal } from "./motion-reveal";

type Props = {
  tech: string[];
  title: string;
  accent?: string;
};

const layerColors = {
  core: "#2563EB",
  app: "#3B82F6",
  infra: "#93C5FD",
};

export default function ArchitectureDiagram({ tech, title, accent = "#2563EB" }: Props) {
  const techGroups = {
    core: tech.filter((t) => ["TypeScript", "React", "Next.js", "Flutter", "Dart"].includes(t)),
    app: tech.filter((t) => ["NestJS", "FastAPI", "Node.js", "Python", "Express"].includes(t)),
    infra: tech.filter((t) => !["TypeScript", "React", "Next.js", "Flutter", "Dart", "NestJS", "FastAPI", "Node.js", "Python", "Express"].includes(t)),
  };

  return (
    <MotionReveal className="bg-white rounded-2xl p-8">
      <h3 className="font-bold text-lg text-foreground mb-6">Arquitectura: {title}</h3>
      <div className="relative flex items-center justify-center">
        <svg viewBox="0 0 400 400" className="w-full max-w-sm mx-auto">
          {[
            { label: "Core / Dominio", techs: techGroups.core, r: 50, color: layerColors.core, delay: 0 },
            { label: "Aplicación / API", techs: techGroups.app, r: 100, color: layerColors.app, delay: 0.1 },
            { label: "Infraestructura", techs: techGroups.infra, r: 150, color: layerColors.infra, delay: 0.2 },
          ].map((layer) => (
            <g key={layer.label}>
              <circle
                cx="200" cy="200"
                r={layer.r}
                fill="none"
                stroke={layer.color}
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.6"
              />
              <text
                x="200" y={200 - layer.r - 8}
                textAnchor="middle"
                fill={layer.color}
                fontSize="10"
                fontWeight="600"
                fontFamily="system-ui"
              >
                {layer.label}
              </text>
              {layer.techs.slice(0, 4).map((t, i) => {
                const angle = (i / (layer.techs.length || 1)) * 360 - 90;
                const rad = (angle * Math.PI) / 180;
                const labelR = layer.r - 20;
                return (
                  <text
                    key={t}
                    x={200 + labelR * Math.cos(rad)}
                    y={200 + labelR * Math.sin(rad)}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#3F3F46"
                    fontSize="7"
                    fontFamily="system-ui"
                  >
                    {t}
                  </text>
                );
              })}
            </g>
          ))}
          <circle cx="200" cy="200" r="8" fill={accent} opacity="0.8" />
        </svg>
      </div>
    </MotionReveal>
  );
}
