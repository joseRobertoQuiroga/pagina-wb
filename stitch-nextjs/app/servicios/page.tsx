"use client";
import { useEffect, useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import { MotionReveal, MotionStagger, motionItem } from "@/components/motion-reveal";
import { ArrowRight, Code2, BarChart3, Scan, Music, Newspaper, HeadphonesIcon, HandCoins, LayoutDashboard, Car, QrCode, Layers, Building2, Gamepad2, PiggyBank, MapPin, Wrench, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { cases, sectors as sectorData } from "@/lib/cases-data";

const sectorTabs = [
  { id: "todos", label: "Todos", icon: Layers, desc: "Todas las soluciones disponibles · 8 productos" },
  { id: "retail", label: "Retail", icon: Building2, desc: "Kioscos inteligentes que transforman tu tienda física." },
  { id: "automation", label: "Automatización", icon: BarChart3, desc: "Prospección B2B y atención con IA para escalar ventas." },
  { id: "entertainment", label: "Entretenimiento", icon: Gamepad2, desc: "Rockolas virtuales y contenido inteligente para el ocio." },
  { id: "fintech", label: "FinTech", icon: PiggyBank, desc: "CRM offline y gestión financiera para PYMES." },
  { id: "infrastructure", label: "Infraestructura", icon: MapPin, desc: "Estacionamientos inteligentes y memoriales digitales." },
];

const serviceIcons: Record<string, React.ElementType> = {
  "kiosco-escaner-qr": Scan, "leadflow-pro": BarChart3, "omnipresence-suite": HeadphonesIcon,
  "rockola-virtual": Music, "moment": Newspaper, "sistema-prestamos": HandCoins,
  "adminapp-crm": LayoutDashboard, "smartpark": Car, "memorial-qr": QrCode,
};

const serviceTimelines: Record<string, string> = {
  "kiosco-escaner-qr": "2-3 semanas", "leadflow-pro": "4-6 semanas", "omnipresence-suite": "6-8 semanas",
  "rockola-virtual": "1-2 semanas", "moment": "8-12 semanas", "sistema-prestamos": "2-4 semanas",
  "adminapp-crm": "1-2 semanas", "smartpark": "6-8 semanas", "memorial-qr": "1-2 semanas",
};

const tagMap: Record<string, string> = { "Retail Tech": "Retail" };

const statusLabelMap: Record<string, string> = {
  completo: "Completo", produccion: "En producción", desarrollo: "En desarrollo", concepto: "En concepto",
};

type ProjectLink = {
  icon: React.ElementType;
  title: string;
  desc: string;
  summary: string;
  pitch: string;
  challenge: string;
  solution: string;
  href: string;
  tag: string;
  sector: string;
  status: string;
  color: string;
  accentColor: string;
  timeline: string;
  metric?: string;
  tech: string[];
  results: { metric: string; label: string; value?: number; highlight?: boolean }[];
  caseSlug?: string;
  hero: string;
  summaryImage: string;
};

const projectLinks: ProjectLink[] = cases
  .filter((c) => c.status !== "concepto")
  .map((c) => ({
  icon: serviceIcons[c.slug] || Code2,
  title: c.client,
  desc: c.summary,
  summary: c.summary,
  pitch: c.pitch,
  challenge: c.challenge,
  solution: c.solution,
  href: `/servicios/${c.slug}`,
  tag: tagMap[c.tag] || c.tag,
  sector: sectorData[c.sectorIndex]?.id || "",
  status: statusLabelMap[c.status] || "En desarrollo",
  color: c.color,
  accentColor: c.accentColor,
  timeline: serviceTimelines[c.slug] || "Consultar",
  metric: c.results[0]?.metric || "—",
  tech: c.tech,
  results: c.results,
  caseSlug: c.slug,
  hero: c.hero,
  summaryImage: c.hero,
}));

const statusBadge: Record<string, { color: string; label: string }> = {
  "Completo": { color: "bg-emerald-100 text-emerald-700", label: "Completo" },
  "En producción": { color: "bg-blue-100 text-blue-700", label: "En producción" },
  "En desarrollo": { color: "bg-amber-100 text-amber-700", label: "En desarrollo" },
  "En concepto": { color: "bg-purple-100 text-purple-700", label: "En concepto" },
};

const capabilities = [
  { icon: Code2, title: "Desarrollo Full-Stack", desc: "Aplicaciones web y móviles con React, Next.js, Flutter, NestJS y FastAPI.", items: ["React + Vite + TypeScript", "NestJS (Node.js)", "FastAPI (Python)", "Flutter (Dart)", "Tauri + Rust"] },
  { icon: Wrench, title: "Inteligencia Artificial", desc: "Integración de modelos de IA para automatización y procesamiento de lenguaje.", items: ["OpenAI GPT-4o / Gemini", "Ollama + Mistral (local)", "Whisper.cpp (audio)", "Qwen-VL (visión)", "RAG con pgvector"] },
  { icon: Wrench, title: "Infraestructura & DevOps", desc: "Despliegues automatizados, bases de datos y sistemas en tiempo real.", items: ["Docker Compose", "PostgreSQL / SQLite", "Redis + BullMQ", "Firebase (Auth, Storage)", "n8n (automatización)"] },
  { icon: Wrench, title: "Arquitectura Hexagonal", desc: "Diseño de software limpio y mantenible con DDD, puertos y adaptadores.", items: ["Clean Architecture", "Domain-Driven Design", "Inyección de dependencias", "Testing automatizado", "Código tipado (TypeScript)"] },
  { icon: Wrench, title: "Conectividad & Túneles", desc: "Soluciones de conectividad segura para entornos de producción.", items: ["Ngrok (túneles seguros)", "Cloudflare CDN", "WebSockets (tiempo real)", "APIs RESTful", "Webhooks + colas"] },
  { icon: Wrench, title: "Consultoría Técnica", desc: "Diagnóstico operativo, propuesta de arquitectura, estimación sin compromiso.", items: ["Diagnóstico de sistemas", "Arquitectura propuesta", "Roadmap de desarrollo", "Stack recomendado", "Soporte post-despliegue"] },
];

const faq = [
  { q: "¿Cómo elijo la solución adecuada para mi negocio?", r: "Agenda una consulta gratuita de 30 minutos. Analizamos tu operación actual, identificamos cuellos de botella y te recomendamos la solución que mejor se adapte a tu presupuesto y objetivos." },
  { q: "¿Puedo comprar una solución existente o se adapta a mi negocio?", r: "Ambos. Todos nuestros proyectos son productos funcionales que podemos implementar tal cual o personalizar según tus necesidades específicas." },
  { q: "¿Ofrecen soporte después de la implementación?", r: "Sí. Incluimos soporte técnico durante el primer año, con actualizaciones de seguridad y mantenimiento correctivo." },
  { q: "¿Qué incluye la consulta gratuita?", r: "Análisis de requerimientos, propuesta de arquitectura inicial, estimación de tiempos y costos, stack tecnológico recomendado. Sin compromisos." },
];

export default function ServiciosPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[100dvh] bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-secondary">Cargando servicios...</p>
        </div>
      </div>
    }>
      <ServiciosContent />
    </Suspense>
  );
}

function ServiciosContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlSector = searchParams.get("sector");
  const isValidSector = urlSector !== null && sectorTabs.some((t) => t.id === urlSector);
  const sectorParam = isValidSector ? urlSector : null;
  const [activeTab, setActiveTab] = useState(sectorParam || "todos");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeTab !== "todos") return projectLinks.filter((p) => p.sector === activeTab);
    return projectLinks;
  }, [activeTab]);

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = { todos: projectLinks.length };
    sectorTabs.slice(1).forEach((t) => { counts[t.id] = projectLinks.filter((p) => p.sector === t.id).length; });
    return counts;
  }, []);

  useEffect(() => {
    if (sectorParam) setActiveTab(sectorParam);
  }, [sectorParam]);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-[100dvh] bg-background overflow-x-hidden" id="main-content">
      <Navbar />

      {/* Service Catalog Grid */}
      <section id="servicios-grid" className="pt-28 pb-16 px-6 md:px-16 lg:px-24">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal className="mb-10">
            <h1 className="text-fluid-h1 font-extrabold tracking-tight text-foreground mb-3">
              Capacidades que <span className="text-accent">generan resultados.</span>
            </h1>
            <p className="text-fluid-body text-secondary max-w-xl">
              Desde retail hasta FinTech. Cada servicio está respaldado por proyectos reales, código funcionando y clientes satisfechos.
            </p>
          </MotionReveal>

          {/* Filter tabs */}
          <MotionReveal>
            <div className="flex items-center gap-2 pb-6 mb-6 border-b border-border overflow-x-auto flex-nowrap scrollbar-hide">
              {sectorTabs.map((tab) => {
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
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
          <MotionReveal className="flex items-center gap-3 max-w-2xl mb-6">
            <span className="text-sm font-bold text-accent">
              {activeTab !== "todos" ? sectorTabs.find((t) => t.id === activeTab)?.label : "Todas las soluciones"}
            </span>
            <span className="text-border hidden sm:inline">·</span>
            <span className="text-sm text-secondary hidden sm:inline">{sectorTabs.find((t) => t.id === activeTab)?.desc}</span>
          </MotionReveal>

          <div className="flex items-center gap-2 mb-6 text-sm text-secondary">
            <span className="font-semibold">{filtered.length}</span> solución{filtered.length !== 1 ? "es" : ""}
            {activeTab !== "todos" && <> en <strong className="text-foreground">{sectorTabs.find((t) => t.id === activeTab)?.label}</strong></>}
          </div>

          {/* Product Grid */}
          <MotionStagger key={activeTab} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => {
              const sb = statusBadge[p.status] || statusBadge["En desarrollo"];
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  variants={motionItem}
                  className="group bg-white rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-xl hover:shadow-accent/5 cursor-pointer"
                  onClick={() => router.push(p.href)}
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-muted">
                    <img
                      src={p.hero}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute top-3 right-3">
                      <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold shadow-lg ${sb.color}`}>{sb.label}</span>
                    </div>
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                        <Icon className="w-5 h-5 text-accent" />
                      </div>
                      <span className="text-white text-xs font-bold drop-shadow-lg">{p.tag}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-extrabold text-lg text-foreground group-hover:text-accent transition-colors">{p.title}</h3>
                    </div>
                    <p className="text-sm text-secondary leading-relaxed mb-4 line-clamp-2">{p.pitch || p.summary}</p>

                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <div className="flex items-center gap-2 text-[10px] text-secondary">
                        <span className="font-semibold">~{p.timeline}</span>
                        <span className="text-border">·</span>
                        <div className="flex gap-1">
                          {p.tech.slice(0, 3).map((t) => (
                            <span key={t} className="px-1.5 py-0.5 rounded bg-muted">{t}</span>
                          ))}
                        </div>
                      </div>
                      <span className="flex items-center gap-1 text-xs font-bold text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                        Ver servicio <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </MotionStagger>

          <MotionReveal className="text-center mt-8">
            <button onClick={() => scrollTo("tecnicas")} className="inline-flex items-center gap-2 text-secondary font-medium text-sm hover:text-accent transition-all cursor-pointer">
              Capacidades técnicas ↓
            </button>
          </MotionReveal>
        </div>
      </section>

      {/* Capacidades Técnicas */}
      <section id="tecnicas" className="px-6 md:px-16 lg:px-24 py-20 bg-muted">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal className="mb-12">
            <h2 className="text-fluid-h2 font-bold text-foreground mb-3">Capacidades Técnicas</h2>
            <p className="text-fluid-body text-secondary max-w-xl">Stack tecnológico que respalda cada uno de nuestros proyectos.</p>
          </MotionReveal>
          <MotionStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <motion.div key={cap.title} variants={motionItem} className="bg-white rounded-2xl p-6 card-hover">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <cap.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">{cap.title}</h3>
                <p className="text-sm text-secondary leading-relaxed mb-4">{cap.desc}</p>
                <ul className="space-y-2">
                  {cap.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-secondary">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-6 md:px-16 lg:px-24 py-20 bg-white">
        <div className="w-full max-w-3xl mx-auto">
          <MotionReveal className="text-center mb-12">
            <h2 className="text-fluid-h2 font-bold text-foreground mb-3">Preguntas Frecuentes</h2>
            <p className="text-fluid-body text-secondary">Resolvemos tus dudas sobre nuestros servicios y soluciones.</p>
          </MotionReveal>
          <MotionStagger className="space-y-3">
            {faq.map((item, i) => (
              <motion.div key={item.q} variants={motionItem} className="bg-background rounded-2xl overflow-hidden card-hover">
                <button
                  id={`faq-trigger-${i}`}
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  aria-expanded={expandedFaq === i}
                  aria-controls={`faq-panel-${i}`}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-bold text-foreground text-sm pr-4">{item.q}</span>
                  {expandedFaq === i ? <ChevronUp className="w-5 h-5 text-accent shrink-0" /> : <ChevronDown className="w-5 h-5 text-border shrink-0" />}
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  className={`overflow-hidden transition-all duration-150 ${expandedFaq === i ? "max-h-96" : "max-h-0"}`}
                >
                  <p className="px-6 pb-6 text-sm text-secondary leading-relaxed">{item.r}</p>
                </div>
              </motion.div>
            ))}
          </MotionStagger>
        </div>
      </section>
    </div>
  );
}
