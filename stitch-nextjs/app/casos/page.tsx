"use client";
import { useEffect, useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import { MotionReveal, MotionStagger, motionItem } from "@/components/motion-reveal";
import {
  ArrowRight, Code2, BarChart3, Layers, Building2,
  Gamepad2, PiggyBank, MapPin,
} from "lucide-react";
import { cases, sectors } from "@/lib/cases-data";

const sectorTabs = [
  { id: "todos", label: "Todos", icon: Layers, desc: "Todos los proyectos" },
  { id: "retail", label: "Retail", icon: Building2, desc: "Kioscos inteligentes y soluciones para punto de venta." },
  { id: "automation", label: "Automatización", icon: BarChart3, desc: "Prospección B2B y atención al cliente con IA." },
  { id: "entertainment", label: "Entretenimiento", icon: Gamepad2, desc: "Rockolas virtuales y plataformas de contenido digital." },
  { id: "fintech", label: "FinTech", icon: PiggyBank, desc: "CRM offline y gestión financiera para PYMES." },
  { id: "infrastructure", label: "Infraestructura", icon: MapPin, desc: "Estacionamientos inteligentes y memoriales digitales." },
];

const statusMeta: Record<string, { label: string; badge: string; text: string }> = {
  completo: { label: "Completo", badge: "bg-emerald-100", text: "text-emerald-700" },
  produccion: { label: "En producción", badge: "bg-blue-100", text: "text-blue-700" },
  desarrollo: { label: "En desarrollo", badge: "bg-amber-100", text: "text-amber-700" },
};

const sectorIconMap: Record<number, React.ElementType> = {
  0: Building2,
  1: BarChart3,
  2: Gamepad2,
  3: PiggyBank,
  4: MapPin,
};

export default function CasosPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[100dvh] bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <CasosContent />
    </Suspense>
  );
}

function CasosContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlSector = searchParams.get("sector");
  const initialTab = urlSector !== null && sectorTabs.some((t) => t.id === urlSector) ? urlSector : "todos";
  const [activeTab, setActiveTab] = useState(initialTab);

  const filtered = useMemo(() => {
    if (activeTab === "todos") return cases;
    return cases.filter((cs) => sectors[cs.sectorIndex].id === activeTab);
  }, [activeTab]);

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = { todos: cases.length };
    sectorTabs.slice(1).forEach((t) => {
      counts[t.id] = cases.filter((cs) => sectors[cs.sectorIndex].id === t.id).length;
    });
    return counts;
  }, []);

  useEffect(() => {
    const target = urlSector !== null && sectorTabs.some((t) => t.id === urlSector) ? urlSector : "todos";
    if (target !== activeTab) setActiveTab(target);
  }, [urlSector]);

  const handleTabChange = (id: string) => {
    setActiveTab(id);
    const params = new URLSearchParams(searchParams.toString());
    if (id === "todos") params.delete("sector");
    else params.set("sector", id);
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="min-h-[100dvh] bg-background overflow-x-hidden">
      <Navbar />

      {/* Project Grid */}
      <section className="pt-28 pb-20 px-6 md:px-16 lg:px-24 bg-background">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal className="mb-10">
            <h1 className="text-fluid-h1 font-extrabold tracking-tight text-foreground mb-3">
              Proyectos que <span className="text-accent">generan resultados.</span>
            </h1>
            <p className="text-fluid-body text-secondary max-w-xl">
              Casos de estudio reales con métricas concretas. Explora por sector o encuentra el proyecto ideal para tu negocio.
            </p>
          </MotionReveal>

          {/* Filter Tabs */}
          <MotionReveal>
            <div className="flex items-center gap-2 pb-6 mb-6 border-b border-border overflow-x-auto flex-nowrap scrollbar-hide">
              {sectorTabs.map((tab) => {
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    aria-pressed={activeTab === tab.id}
                    className={`flex items-center gap-2 px-4 py-3 rounded-full text-sm font-semibold transition-all duration-150 ${
                      activeTab === tab.id
                        ? "bg-accent text-white shadow-lg shadow-accent/20"
                        : "bg-white text-secondary hover:bg-muted hover:scale-105"
                    }`}
                  >
                    <TabIcon className="w-4 h-4" />
                    <span>{tab.label}</span>
                    <span className={`ml-1 text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${activeTab === tab.id ? "bg-white/20 text-white" : "bg-muted text-secondary"}`}>
                      {tabCounts[tab.id] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </MotionReveal>

          {/* Result count */}
          <div className="flex items-center gap-2 mb-8 text-sm text-secondary">
            <span className="font-semibold">{filtered.length}</span> proyecto{filtered.length !== 1 ? "s" : ""}
            {activeTab !== "todos" && (
              <> en <strong className="text-foreground">{sectorTabs.find((t) => t.id === activeTab)?.label}</strong></>
            )}
          </div>

          {/* Empty state */}
          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-secondary text-lg font-medium mb-2">No hay proyectos en este sector aún.</p>
              <button
                onClick={() => handleTabChange("todos")}
                className="text-accent font-bold text-sm hover:underline cursor-pointer"
              >
                Ver todos los proyectos
              </button>
            </div>
          ) : (
            <MotionStagger key={activeTab} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((cs) => {
                const sm = statusMeta[cs.status] || statusMeta.desarrollo;
                const Icon = sectorIconMap[cs.sectorIndex] || Code2;
                const topMetric = cs.results.find((r) => r.highlight) || cs.results[0];
                return (
                  <motion.div key={cs.slug} variants={motionItem}>
                    <Link
                      href={`/casos/${cs.slug}`}
                      className="group block bg-white rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-accent/5 transition-all duration-200 h-full card-hover"
                    >
                      <div className="relative aspect-video w-full overflow-hidden bg-muted">
                        <img
                          src={cs.hero}
                          alt={cs.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-3 flex items-center gap-2">
                          <div className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                            <Icon className="w-5 h-5 text-accent" />
                          </div>
                          <span className="text-white text-xs font-bold drop-shadow-lg">{cs.tag}</span>
                        </div>
                        <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[9px] font-bold shadow-lg ${sm.badge} ${sm.text}`}>
                          {sm.label}
                        </span>
                      </div>
                      <div className="p-6">
                        <p className="text-xs text-secondary font-semibold mb-1">{cs.client}</p>
                        <h3 className="font-bold text-xl text-foreground mb-2 leading-snug group-hover:text-accent transition-colors">{cs.title}</h3>
                        <p className="text-sm text-secondary leading-relaxed mb-4 line-clamp-2">{cs.pitch}</p>
                        {topMetric && (
                          <div className="bg-accent/5 rounded-xl p-3 flex items-center justify-between mb-4">
                            <span className="text-xs text-secondary font-medium">{topMetric.label}</span>
                            <span className="text-lg font-extrabold text-accent">{topMetric.metric}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <span className="text-xs text-secondary">Caso de estudio completo</span>
                          <span className="flex items-center gap-1 text-sm font-bold text-accent group-hover:gap-2 transition-all">
                            Ver caso completo <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </MotionStagger>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-16 lg:px-24 py-24 bg-accent/5">
        <div className="w-full max-w-7xl mx-auto text-center">
          <MotionReveal>
            <h2 className="text-fluid-h2 font-bold text-foreground mb-4">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="text-fluid-body text-secondary max-w-xl mx-auto mb-8">
              Cada negocio es único. Si ninguno de estos proyectos se ajusta a tus necesidades,
              platícanos tu idea y construimos la solución ideal para ti.
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-white font-bold rounded-full hover:bg-accent/90 transition-all shadow-lg shadow-accent/20"
            >
              Hablemos de tu proyecto <ArrowRight className="w-5 h-5" />
            </Link>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
