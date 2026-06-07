"use client";
import { useEffect, useState, useRef, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MotionReveal, MotionStagger, motionItem } from "@/components/motion-reveal";
import { AnimatedButton } from "@/components/animated-button";
import ScrollProgress from "@/components/scroll-progress";
import ResultsChart from "@/components/results-chart";
import { TestimonialCard } from "@/components/testimonial-card";
import { testimonials, trustMetrics, clientLogos } from "@/lib/testimonials-data";
import { ArrowRight, Code2, Smartphone, BarChart3, Cloud, ShieldCheck, Zap, Users, Award, Newspaper, Scan, Music, Car, Building2, HeadphonesIcon, BrainCircuit, HandCoins, LayoutDashboard, QrCode, ChevronUp, ChevronDown, CheckCircle2 } from "lucide-react";
import { cases, sectors } from "@/lib/cases-data";
import { projectImages } from "@/lib/image-data";
import { SectionNav } from "@/components/section-nav";
import { INFOGRAFIA_PROCESO, INFOGRAFIA_FLUJO, HERO_CONTACTO } from "@/lib/image-registry";

const sectionDefs = [
  { id: "hero", label: "Inicio" },
  { id: "sectores", label: "Sectores" },
  { id: "proyectos", label: "Proyectos" },
  { id: "porque-wibsite", label: "Por qué Wibsite" },
  { id: "pilares", label: "Pilares" },
  { id: "capacidades", label: "Capacidades" },
  { id: "resultados", label: "Resultados" },
  { id: "metricas", label: "Métricas" },
  { id: "testimonios", label: "Testimonios" },
  { id: "clientes", label: "Clientes" },
  { id: "cta-final", label: "Contacto" },
];

const stats = [
  { value: 8, label: "Proyectos tecnológicos", suffix: "", animate: true },
  { value: 5, label: "Sectores de impacto", suffix: "", animate: true },
  { value: 100, label: "Software propio", suffix: "%", animate: true },
  { value: 0, label: "Hecho en Santa Cruz · Bolivia", suffix: "Bolivia", animate: false },
];

const heroSlides = [
  { title: "Kiosco QR — Autoservicio Inteligente", tag: "Retail Tech", categoria: "KioscoQR Pro", image: projectImages["kiosco-escaner-qr"].hero },
  { title: "LeadFlow — Pipeline B2B Automatizado", tag: "Automatización", categoria: "LeadFlow Pro", image: projectImages["leadflow-pro"].hero },
  { title: "OmniPresence — Atención Omnicanal con IA", tag: "Automatización", categoria: "OmniPresence Suite", image: projectImages["omnipresence-suite"].hero },
  { title: "RockolaVirtual — Música QR para Bares", tag: "Entretenimiento", categoria: "Rockola Virtual", image: projectImages["rockola-virtual"].hero },
];

const sectorIcons: Record<string, typeof Code2> = {
  retail: Building2,
  automation: BarChart3,
  entertainment: Music,
  fintech: HandCoins,
  infrastructure: Car,
};

const sectorNames: Record<string, string> = {
  retail: "Retail",
  automation: "Automatización",
  entertainment: "Entretenimiento",
  fintech: "FinTech",
  infrastructure: "Infraestructura",
};

const statusConfig: Record<string, string> = {
  completo: "bg-emerald-100 text-emerald-800",
  produccion: "bg-blue-100 text-blue-800",
  desarrollo: "bg-amber-100 text-amber-800",
  concepto: "bg-purple-100 text-purple-800",
};

const statusConfigES: Record<string, string> = {
  completo: "Completo",
  produccion: "En producción",
  desarrollo: "En desarrollo",
  concepto: "En concepto",
};

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function AnimatedCounter({ target, suffix = "", duration = 1500 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || target === 0) return;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done.current) {
          done.current = true;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return <div ref={ref}>{target > 0 ? count : "Hecho en Santa Cruz"}{suffix}</div>;
}

function HeroBackground({ images }: { images: typeof heroSlides }) {
  const [index, setIndex] = useState(0);
  const [displayTag, setDisplayTag] = useState(images[0].tag);
  const [displayTitle, setDisplayTitle] = useState(images[0].title);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), 5000);
    return () => clearInterval(t);
  }, [images.length]);

  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setDisplayTag(images[index].tag);
      setDisplayTitle(images[index].title);
    }, 300);
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [index, images]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0"
        >
          <img
            src={images[index].image}
            alt={images[index].title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md rounded-xl px-5 py-3 border border-white/30 shadow-lg"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-accent">{displayTag}</span>
              <p className="text-sm font-semibold text-foreground mt-0.5">{displayTitle}</p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-5 right-8 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`rounded-full transition-all duration-500 cursor-pointer ${
              i === index ? "bg-accent w-8 h-2 shadow-lg shadow-accent/30" : "bg-border/60 h-2 w-2 hover:bg-secondary"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("hero");
  const [activeSector, setActiveSector] = useState<string | null>(null);
  const [visibleBackToTop, setVisibleBackToTop] = useState(false);
  const [stickyCTA, setStickyCTA] = useState(false);

  useEffect(() => {
    const h = () => {
      setVisibleBackToTop(window.scrollY > window.innerHeight);
      setStickyCTA(window.scrollY > window.innerHeight * 2);
    };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActiveSection(e.target.id);
          }
        }
      },
      { threshold: 0.25, rootMargin: "-80px 0px 0px 0px" }
    );
    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        const idx = sectionDefs.findIndex((s) => s.id === activeSection);
        if (idx < sectionDefs.length - 1) scrollTo(sectionDefs[idx + 1].id);
      }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        const idx = sectionDefs.findIndex((s) => s.id === activeSection);
        if (idx > 0) scrollTo(sectionDefs[idx - 1].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeSection]);

  const filteredCases = useMemo(
    () => (activeSector ? cases.filter((c) => c.sectorIndex === sectors.findIndex((s) => s.id === activeSector)) : cases),
    [activeSector]
  );

  const heroCases = useMemo(() => cases.filter((c) => c.hero && c.status !== "concepto"), []);

  return (
    <div className="min-h-[100dvh] bg-surface overflow-x-hidden" id="main-content">
      <Navbar />
      <ScrollProgress />
      <SectionNav ids={sectionDefs} active={activeSection} total={sectionDefs.length} />

      {visibleBackToTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-28 right-6 z-40 w-12 h-12 rounded-full bg-white border border-border flex items-center justify-center hover:bg-accent hover:text-white hover:border-accent transition-all duration-150 group"
          aria-label="Volver arriba"
        >
          <ChevronUp className="w-4 h-4 text-secondary group-hover:text-white transition-colors" />
        </motion.button>
      )}

      {stickyCTA && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 z-30"
        >
          <div className="bg-white border-t border-border px-6 py-3">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <span className="text-sm font-bold text-foreground">¿Un proyecto?</span>
              <span className="text-xs text-secondary hidden sm:block">· Consulta gratuita de 30 min</span>
              <Link
                href="/contacto"
                className="bg-accent text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-accent-dark hover:scale-95 transition-all"
              >
                Consulta Gratis →
              </Link>
            </div>
          </div>
        </motion.div>
      )}

      {/* HERO */}
      <section id="hero" className="scroll-snap-align-start relative min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 overflow-hidden">
        <HeroBackground images={heroSlides} />
        <div className="w-full max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <MotionReveal>
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm text-secondary text-xs font-bold tracking-widest uppercase mb-6 border border-border/30">
                Ingeniería de Software · Bolivia
              </span>
              <h1 className="text-fluid-hero font-extrabold tracking-tighter leading-[1.05] text-foreground mb-6 sm:mb-8">
                8 productos,{" "}
                <span className="text-accent">5 sectores.</span>
              </h1>
              <p className="text-fluid-body text-secondary leading-relaxed mb-8 sm:mb-10 max-w-lg">
                8 proyectos tecnológicos en cinco sectores: desde kioscos inteligentes para retail hasta plataformas de IA para ventas. Todo diseñado, desarrollado y desplegado desde Bolivia.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/casos" className="bg-accent text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-accent-dark hover:scale-[0.97] transition-all">
                  Ver Proyectos <ArrowRight size={16} />
                </Link>
                <button onClick={() => scrollTo("sectores")} className="bg-white text-accent px-8 py-4 rounded-xl font-bold border border-border hover:bg-muted transition-all cursor-pointer">
                  Ver Sectores ↓
                </button>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.25} className="flex flex-col gap-6">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-10 border border-border/20">
                <div className="grid grid-cols-2 gap-8">
                  {stats.map((s) => (
                    <div key={s.label} className="text-center p-2 sm:p-4">
                      <div className="text-fluid-metric font-extrabold text-accent tracking-tight">
                        {s.animate ? <AnimatedCounter target={s.value} suffix={s.suffix} /> : s.label}
                      </div>
                      <div className="text-fluid-sm text-secondary mt-1 font-medium">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-border/20 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent-light flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <div className="font-bold text-foreground text-sm">Equipo local, impacto global</div>
                  <div className="text-xs text-secondary mt-0.5">Basados en Santa Cruz de la Sierra, Bolivia</div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* SECTORES */}
      <section id="sectores" className="scroll-snap-align-start min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-muted">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-secondary text-xs font-bold tracking-widest uppercase mb-4">Áreas de Solución</span>
            <h2 className="text-fluid-h1 font-extrabold tracking-tight text-foreground mb-4">5 sectores, un solo propósito</h2>
            <p className="text-fluid-body text-secondary max-w-xl mx-auto">Cada sector representa una línea de negocio con soluciones probadas y listas para implementar.</p>
          </MotionReveal>
          <MotionStagger className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {sectors.map((s) => {
              const Icon = sectorIcons[s.id] || Code2;
              return (
                <motion.div
                  key={s.id}
                  variants={motionItem}
                  onClick={() => {
                    setActiveSector(activeSector === s.id ? null : s.id);
                    scrollTo("proyectos");
                  }}
                  className={`rounded-2xl p-6 text-center cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
                    activeSector === s.id ? "bg-accent text-white shadow-lg" : "bg-white text-foreground hover:bg-accent/5 shadow-sm hover:shadow-md"
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center ${
                    activeSector === s.id ? "bg-white/20" : "bg-accent-light"
                  }`}>
                    <Icon className={`w-6 h-6 ${activeSector === s.id ? "text-white" : "text-accent"}`} />
                  </div>
                  <h3 className={`font-bold text-sm mb-1 ${activeSector === s.id ? "text-white" : "text-foreground"}`}>{sectorNames[s.id] || s.id}</h3>
                  <p className={`text-xs leading-relaxed ${activeSector === s.id ? "text-white/70" : "text-secondary"}`}>{s.desc}</p>
                </motion.div>
              );
            })}
          </MotionStagger>
        </div>
      </section>

      {/* PROYECTOS */}
      <section id="proyectos" className="scroll-snap-align-start min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-background">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal className="text-center mb-12">
            <h2 className="text-fluid-h1 font-extrabold tracking-tight text-foreground mb-3">
              {activeSector ? `${sectorNames[activeSector] || "Proyectos"}` : "Proyectos"}
            </h2>
            <p className="text-fluid-body text-secondary max-w-xl mx-auto">
              {activeSector
                ? `Proyectos en ${sectors.find((s) => s.id === activeSector)?.label || activeSector}`
                : "Cada proyecto tiene un propósito comercial claro y tecnología probada. Hacé clic para ver el detalle."}
            </p>
            {activeSector && (
              <button onClick={() => setActiveSector(null)} className="mt-4 text-sm text-accent font-bold hover:underline cursor-pointer">
                Ver todos los proyectos
              </button>
            )}
          </MotionReveal>

          <div className="space-y-8">
            <MotionStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCases.map((c) => {
                const StatusBadge = statusConfig[c.status];
                const statusLabel = statusConfigES[c.status];
                return (
                  <motion.div key={c.slug} variants={motionItem}>
                    <Link href={`/casos/${c.slug}`} className="card-hover block bg-white rounded-2xl overflow-hidden border border-border/10 group">
                      <div className="aspect-[16/10] bg-muted overflow-hidden relative">
                        {c.hero && (
                          <img src={c.hero} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        )}
                        <div className="absolute top-3 right-3">
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${StatusBadge}`}>{statusLabel}</span>
                        </div>
                      </div>
                      <div className="p-5">
                        <span className="text-[10px] font-bold tracking-widest text-accent uppercase">{c.tag}</span>
                        <h3 className="font-bold text-foreground mt-1 mb-2 group-hover:text-accent transition-colors">{c.title}</h3>
                        <p className="text-xs text-secondary leading-relaxed line-clamp-2">{c.summary}</p>
                        <div className="mt-4 flex items-center gap-2 text-accent text-xs font-bold">
                          Ver más <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </MotionStagger>
          </div>
        </div>
      </section>

      {/* POR QUÉ WIBSITE */}
      <section id="porque-wibsite" className="scroll-snap-align-start flex flex-col justify-center px-6 md:px-16 lg:px-24 py-12 md:py-16 bg-muted">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal className="text-center mb-12">
            <h2 className="text-fluid-h1 font-bold tracking-tight text-foreground mb-4">¿Por qué Wibsite?</h2>
            <p className="text-fluid-body text-secondary leading-relaxed">No solo entregamos código. Arquitectamos sistemas que optimizan recursos y eliminan cuellos de botella.</p>
          </MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <MotionReveal>
              <div className="bg-white rounded-2xl p-8">
                <h3 className="text-xl font-bold text-foreground mb-4">Proceso de Transformación Digital</h3>
                <img
                  src={INFOGRAFIA_PROCESO}
                  alt="Proceso de transformación digital: Diagnóstico → Arquitectura → Despliegue"
                  className="w-full max-h-[50vh] object-contain mx-auto mix-blend-multiply contrast-125 brightness-110"
                  loading="lazy"
                />
              </div>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center shrink-0">
                    <Code2 className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">Arquitectura Hexagonal</h3>
                    <p className="text-sm text-secondary mt-1">Implementamos DDD y puertos/adaptadores para sistemas que evolucionan sin deuda técnica.</p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">Optimización de Recursos</h3>
                    <p className="text-sm text-secondary mt-1">Reducción de ancho de banda, caché inteligente y sistemas offline-first con rendimiento extremo.</p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">Seguridad desde el Diseño</h3>
                    <p className="text-sm text-secondary mt-1">Persistencia de datos de nivel bancario y seguridad integrada en cada capa de la aplicación.</p>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
          <MotionReveal className="text-center mt-8">
            <img
              src={INFOGRAFIA_FLUJO}
              alt="Flujo Problema → Solución → Resultado"
              className="w-full max-h-[40vh] object-contain mx-auto mix-blend-multiply contrast-125 brightness-110"
              loading="lazy"
            />
          </MotionReveal>
        </div>
      </section>

      {/* PILARES */}
      <section id="pilares" className="scroll-snap-align-start min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-muted">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal className="text-center mb-12">
            <h2 className="text-fluid-h1 font-bold tracking-tight text-foreground mb-2">Pilares Tecnológicos</h2>
            <p className="text-fluid-body text-secondary max-w-xl mx-auto">Tres principios que guían cada decisión técnica.</p>
          </MotionReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Arquitectura Hexagonal",
                desc: "Implementamos Arquitectura Hexagonal y NestJS para garantizar sistemas escalables, robustos y fáciles de mantener sin deuda técnica.",
                link: "/servicios",
              },
              {
                icon: Zap,
                title: "Optimización de Recursos",
                desc: "Desde el ahorro inteligente de banda hasta la automatización, maximizamos cada recurso de tu empresa.",
              },
              {
                icon: ShieldCheck,
                title: "Seguridad & Persistencia",
                desc: "Persistencia de datos de nivel bancario y sistemas de seguridad integrados desde el núcleo.",
              },
            ].map((pilar, i) => {
              const Icon = pilar.icon;
              return (
                <MotionReveal key={pilar.title} delay={i * 0.1}>
                  <div className="card-hover bg-white rounded-2xl p-8 h-full flex flex-col">
                    <div className="w-14 h-14 rounded-2xl bg-accent-light flex items-center justify-center mb-6">
                      <Icon className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-4">{pilar.title}</h3>
                    <p className="text-secondary text-sm leading-relaxed flex-1">{pilar.desc}</p>
                    {pilar.link && (
                      <Link href={pilar.link} className="flex items-center gap-2 text-accent font-bold text-sm mt-6 hover:gap-3 transition-all">
                        Conoce nuestra metodología <ArrowRight size={16} />
                      </Link>
                    )}
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAPACIDADES */}
      <section id="capacidades" className="scroll-snap-align-start min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-background">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal className="text-center mb-12">
            <h2 className="text-fluid-h1 font-extrabold tracking-tight text-foreground mb-3">Capacidades Técnicas</h2>
            <p className="text-fluid-body text-secondary max-w-xl mx-auto">Tecnologías y metodologías que aplicamos en cada proyecto.</p>
          </MotionReveal>
          <MotionStagger>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { icon: Cloud, title: "Infraestructura & DevOps", desc: "Docker, PostgreSQL, Redis, Firebase. Automatización con n8n y despliegue en producción con monitoreo." },
                { icon: BrainCircuit, title: "Inteligencia Artificial", desc: "Integración con GPT-4o, Gemini, Ollama. RAG con pgvector, whisper.cpp para audio y Qwen-VL para visión." },
                { icon: BarChart3, title: "Automatización B2B", desc: "Scraping inteligente, enriquecimiento de leads, campañas multicanal y pipelines de venta automatizados con n8n." },
                { icon: Smartphone, title: "Apps Multiplataforma", desc: "Flutter para móvil y escritorio. Tauri + Rust para apps nativas de Windows con rendimiento superior." },
                { icon: ShieldCheck, title: "Arquitectura Hexagonal", desc: "DDD, puertos y adaptadores. Código limpio, testeable y libre de deuda técnica desde el diseño." },
                { icon: Zap, title: "Optimización de Recursos", desc: "Reducción de ancho de banda, caché inteligente, sistemas offline-first y rendimiento extremo." },
              ].map((cap) => {
                const Icon = cap.icon;
                return (
                  <motion.div key={cap.title} variants={motionItem} className="card-hover bg-muted rounded-xl p-5">
                    <Icon className="w-5 h-5 text-accent mb-3" />
                    <h3 className="font-bold text-sm text-foreground mb-1">{cap.title}</h3>
                    <p className="text-xs text-secondary leading-relaxed">{cap.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </MotionStagger>
        </div>
      </section>

      {/* RESULTADOS */}
      <section id="resultados" className="scroll-snap-align-start min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-muted">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-secondary text-xs font-bold tracking-widest uppercase mb-4">Resultados</span>
            <h2 className="text-fluid-h1-lg font-extrabold tracking-tight text-foreground mb-4">Métricas que hablan</h2>
          </MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <ResultsChart
                data={[
                  { metric: "98%", label: "Satisfacción", value: 98, highlight: true },
                  { metric: "8", label: "Proyectos entregados", value: 100 },
                  { metric: "10", label: "Clientes activos", value: 80 },
                  { metric: "24h", label: "Tiempo respuesta", value: 70 },
                ]}
                color="#2563EB"
                highlightColor="#7C3AED"
              />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <MotionReveal>
                <div className="bg-white rounded-2xl p-6">
                  <h3 className="font-bold text-foreground mb-4">Resultados por proyecto</h3>
                  <img
                    src={INFOGRAFIA_FLUJO}
                    alt="Flujo Problema → Solución → Resultado"
                    className="w-full max-h-[30vh] object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* MÉTRICAS CLAVE */}
      <section id="metricas" className="scroll-snap-align-start min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-muted">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal className="text-center mb-12">
            <h2 className="text-fluid-h1 font-extrabold tracking-tight text-foreground mb-3">Métricas Clave</h2>
            <p className="text-fluid-body text-secondary max-w-xl mx-auto">Indicadores que respaldan cada implementación.</p>
          </MotionReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: trustMetrics.satisfaction, label: "Satisfacción", suffix: "%" },
              { value: trustMetrics.activeClients, label: "Clientes activos", suffix: "" },
              { value: 350, label: "Más oportunidades", desc: "LeadFlow Pro", suffix: "x" },
              { value: 100, label: "Atención continua", desc: "OmniPresence", suffix: "%" },
            ].map((m, i) => (
              <MotionReveal key={m.label} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-6 text-center">
                  <div className="text-fluid-metric font-extrabold text-accent tracking-tight">{m.value}{m.suffix}</div>
                  <div className="text-fluid-sm text-secondary font-medium mt-1">{m.label}</div>
                  {m.desc && <div className="text-[10px] text-accent font-bold mt-1">{m.desc}</div>}
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section id="testimonios" className="scroll-snap-align-start min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-background">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal className="text-center mb-12">
            <h2 className="text-fluid-h1 font-extrabold tracking-tight text-foreground mb-3">Lo que dicen nuestros clientes</h2>
            <p className="text-fluid-body text-secondary max-w-xl mx-auto">Empresas que confían en nuestras soluciones para transformar su negocio.</p>
          </MotionReveal>
          <MotionStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.author} {...t} />
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* CLIENTES */}
      <section id="clientes" className="scroll-snap-align-start min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-muted">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-secondary">Confían en nosotros</span>
            <h2 className="text-fluid-h1 font-extrabold tracking-tight text-foreground mt-2 mb-3">Clientes</h2>
          </MotionReveal>
          <MotionStagger className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {clientLogos.map((logo) => (
              <motion.div
                key={logo}
                variants={motionItem}
                className="bg-white rounded-xl p-6 flex items-center justify-center text-center min-h-[80px]"
              >
                <span className="font-bold text-foreground text-sm">{logo}</span>
              </motion.div>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* CTA */}
      <section id="cta-final" className="scroll-snap-align-start min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-background">
        <div className="w-full max-w-7xl mx-auto">
          <MotionReveal>
            <div className="bg-accent rounded-2xl p-12 md:p-16 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-accent-dark opacity-20 blur-3xl -mr-48 -mt-48 pointer-events-none" />
              <div className="relative z-10">
                <h2 className="text-fluid-h1-lg font-extrabold text-white mb-6">¿Listo para construir algo increíble?</h2>
                <p className="text-fluid-body text-accent-light mb-8 sm:mb-10 max-w-2xl mx-auto">Agenda una consulta gratuita de 30 minutos con nuestro equipo técnico y discute tu proyecto sin compromisos.</p>
                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-2 bg-white text-accent px-10 py-4 rounded-xl font-bold text-lg hover:bg-accent-light hover:-translate-y-0.5 transition-all shadow-xl"
                >
                  Agendar Consulta <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}

