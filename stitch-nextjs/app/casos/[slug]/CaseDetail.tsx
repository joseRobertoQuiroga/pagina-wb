"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductGallery from "@/components/product-gallery";
import { MotionReveal, MotionStagger, motionItem } from "@/components/motion-reveal";
import ScrollProgress from "@/components/scroll-progress";
import ArchitectureDiagram from "@/components/architecture-diagram";
import ResultsChart from "@/components/results-chart";
import { TestimonialCard } from "@/components/testimonial-card";
import { testimonials } from "@/lib/testimonials-data";
import { getAllImages } from "@/lib/product-images";
import { getProductImgs } from "@/lib/image-registry";
import { ArrowLeft, ArrowRight, ChevronRight, Code2, Scan, Music, Newspaper, BarChart3, HeadphonesIcon, HandCoins, LayoutDashboard, Car, QrCode, Copy, Check, Lightbulb, Target, ChartLine, ChevronUp, Sparkles, TrendingUp, Zap, ShieldCheck, Smartphone } from "lucide-react";

type Case = {
  slug: string;
  tag: string;
  client: string;
  title: string;
  summary: string;
  pitch: string;
  challenge: string;
  solution: string;
  results: { metric: string; label: string; value?: number; highlight?: boolean }[];
  tech: string[];
  color: string;
  accentColor: string;
  status: string;
  imageType: string;
  keywords: string[];
  hero: string;
  feature: string;
  banner: string;
};

const projectIcons: Record<string, React.ElementType> = {
  "kiosco-escaner-qr": Scan, "leadflow-pro": BarChart3, "omnipresence-suite": HeadphonesIcon,
  "rockola-virtual": Music, "moment": Newspaper, "sistema-prestamos": HandCoins,
  "adminapp-crm": LayoutDashboard, "smartpark": Car, "memorial-qr": QrCode,
};

const statusConfig: Record<string, { label: string; color: string; text: string; dot: string }> = {
  completo: { label: "Completo", color: "bg-emerald-100 text-emerald-800", text: "text-emerald-700", dot: "bg-emerald-500" },
  produccion: { label: "En producción", color: "bg-blue-100 text-blue-800", text: "text-blue-700", dot: "bg-blue-500" },
  desarrollo: { label: "En desarrollo", color: "bg-amber-100 text-amber-800", text: "text-amber-700", dot: "bg-amber-500" },
  concepto: { label: "En concepto", color: "bg-purple-100 text-purple-800", text: "text-purple-700", dot: "bg-purple-500" },
};

const sections = [
  { id: "valor", icon: TrendingUp, label: "Valor" },
  { id: "desafio", icon: Target, label: "Desafío" },
  { id: "resultados", icon: ChartLine, label: "Resultados" },
  { id: "tecnologia", icon: Code2, label: "Tecnología" },
];

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const h = () => setVisible(window.scrollY > window.innerHeight);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  if (!visible) return null;
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-28 right-6 z-40 w-12 h-12 rounded-full bg-white border border-border flex items-center justify-center hover:bg-accent hover:text-white hover:border-accent transition-all duration-150 group"
      aria-label="Volver arriba"
    >
      <ChevronUp className="w-4 h-4 text-secondary group-hover:text-white transition-colors" />
    </motion.button>
  );
}

export default function CaseDetail({ cs, nextCase }: { cs: Case; nextCase: Case }) {
  const [activeSection, setActiveSection] = useState("desafio");
  const [copied, setCopied] = useState(false);
  const accentHex = cs.accentColor.replace("bg-[", "").replace("]", "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id.replace("section-", "")); });
      },
      { threshold: 0.3, rootMargin: "-100px 0px 0px 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(`section-${s.id}`);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const Icon = projectIcons[cs.slug] || Code2;
  const status = statusConfig[cs.status] || statusConfig.desarrollo;
  const allImages = getAllImages(cs.slug);
  const productImgs = getProductImgs(cs.slug);

  const copyPitch = () => {
    navigator.clipboard.writeText(cs.pitch);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(`section-${id}`)?.scrollIntoView({ behavior: "smooth" });
  };

  const highlightMetric = cs.results.find((r) => r.highlight) || cs.results[0];

  return (
    <div className="min-h-[100dvh] bg-[#FAFAFA] overflow-x-hidden" id="main-content">
      <Navbar />
      <ScrollProgress />
      <BackToTop />

      {/* Section 1: Hero */}
      <section className="min-h-[100dvh] min-h-[100svh] flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-[80px] md:pt-[72px] lg:pt-0 pb-20 md:pb-24 overflow-hidden relative">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            <img src={cs.hero} alt={cs.title} className="w-full h-full object-cover" loading="lazy" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <MotionReveal className="flex items-center gap-2 text-sm text-white/70 mb-6">
            <Link href="/casos" className="hover:text-white transition-colors flex items-center gap-1"><ArrowLeft size={14} /> Proyectos</Link>
            <ChevronRight size={14} className="text-white/40" />
            <span className="font-medium text-white">{cs.title}</span>
          </MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div className="flex flex-col justify-center">
              <MotionReveal delay={0.05} className="flex items-center flex-wrap gap-2 mb-4">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-widest">{cs.tag}</span>
                <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${status.color}`}>{status.label}</span>
              </MotionReveal>
              <MotionReveal delay={0.1}>
                <h1 className="text-fluid-hero font-extrabold tracking-tighter text-white leading-[1.05] mb-4 break-words" style={{ fontSize: "clamp(2rem, 8vw, 4.5rem)" }}>{cs.title}</h1>
              </MotionReveal>
              <MotionReveal delay={0.15}>
                <p className="text-fluid-body text-white/80 leading-relaxed max-w-xl">{cs.pitch}</p>
              </MotionReveal>
              <MotionReveal delay={0.2} className="flex flex-wrap items-center gap-3 mt-6">
                <Link href="/contacto" className="inline-flex items-center gap-2 bg-white text-[#09090B] px-6 py-3 rounded-xl font-bold hover:scale-[0.97] transition-all text-sm">
                  Solicitar información <ArrowRight size={16} />
                </Link>
                <button onClick={copyPitch} className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white transition-colors font-medium cursor-pointer px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20">
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copiado" : "Copiar pitch"}
                </button>
              </MotionReveal>
              {productImgs.logo && (
                <MotionReveal delay={0.25}>
                  <img src={productImgs.logo} alt={`${cs.client} logo`} className="max-h-12 sm:max-h-14 max-w-[200px] w-auto object-contain mt-4 opacity-70" />
                </MotionReveal>
              )}
            </div>
            <div className="flex flex-col gap-4">
              <MotionReveal delay={0.2}>
                {highlightMetric && (
                  <div className="inline-flex items-center gap-4 px-5 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 w-full">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-white/50 font-medium uppercase tracking-wider">Métrica clave</div>
                      <div className="text-fluid-metric font-bold text-white break-words">{highlightMetric.metric} <span className="text-sm sm:text-base font-normal text-white/60">{highlightMetric.label}</span></div>
                    </div>
                  </div>
                )}
              </MotionReveal>
              <MotionStagger delay={0.3} className="grid grid-cols-2 gap-3">
                {cs.results.filter(r => !r.highlight).slice(0, 4).map((r) => (
                  <motion.div key={r.label} variants={motionItem} className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
                    <div className="text-fluid-metric-sm font-extrabold text-white break-words">{r.metric}</div>
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-white/50 leading-tight mt-0.5">{r.label}</div>
                  </motion.div>
                ))}
              </MotionStagger>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky navigation */}
      <section className="sticky top-20 z-40 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex gap-1 md:gap-2 overflow-x-auto py-3">
            {sections.map((s) => {
              const SecIcon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  aria-current={activeSection === s.id ? "true" : undefined}
                  className={`flex items-center gap-1.5 md:gap-2 px-3.5 md:px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 shrink-0 cursor-pointer ${
                    activeSection === s.id
                      ? "bg-accent text-white"
                      : "bg-white text-secondary hover:bg-muted"
                  }`}
                >
                  <SecIcon className="w-3.5 h-3.5" />
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Key Features / Value Proposition */}
      <section className="min-h-[100dvh] min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-white" id="section-valor">
        <div className="max-w-7xl mx-auto w-full">
          <MotionReveal className="text-center mb-14">
            <h2 className="text-fluid-h1 font-extrabold text-[#09090B] tracking-tight mb-4">¿Qué hace único a {cs.client}?</h2>
            <p className="text-fluid-body text-secondary max-w-2xl mx-auto">Beneficios clave que hacen de esta solución una inversión inteligente para tu negocio.</p>
          </MotionReveal>
          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))", gap: "1.5rem" }}
          >
            {[
              { icon: Zap, title: "Resultados Inmediatos", desc: "Implementación rápida con mínima interrupción. Comienza a ver resultados desde la primera semana.", img: allImages[0] },
              { icon: ShieldCheck, title: "Tecnología Confiable", desc: "Arquitectura hexagonal, testing automatizado y despliegue continuo. Código robusto que escala.", img: allImages.length > 1 ? allImages[1] : null },
              { icon: BarChart3, title: "Datos en Tiempo Real", desc: "Dashboard con KPIs actualizados al instante. Toma decisiones basadas en datos, no en corazonadas.", img: allImages.length > 2 ? allImages[2] : null },
              { icon: Smartphone, title: "Multiplataforma", desc: "Accede desde cualquier dispositivo: web, móvil o desktop. Tu negocio siempre disponible.", img: allImages.length > 3 ? allImages[3] : null },
            ].map((f, i) => {
              const FIcon = f.icon;
              return (
                <MotionReveal key={f.title} delay={i * 0.06} className="group">
                  <div className="card-hover bg-background rounded-3xl p-6 sm:p-8 hover:shadow-xl transition-all duration-200 border border-border/20 h-full flex flex-col">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-accent-light flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                        <FIcon className="w-6 h-6 text-accent" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">{f.title}</h3>
                        <p className="text-sm text-secondary leading-relaxed">{f.desc}</p>
                      </div>
                    </div>
                    {f.img && (
                      <div className="mt-5 rounded-2xl overflow-hidden flex-1 min-h-0">
                        <img
                          src={f.img}
                          alt={f.title}
                          className="w-full h-36 sm:h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    )}
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Problem & Solution + Feature Image */}
      <section className="min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20" style={{ backgroundColor: accentHex || "#2563EB" }} id="section-desafio">
        <div className="max-w-7xl mx-auto w-full">
          <MotionReveal className="text-center mb-12">
            <h2 className="text-fluid-h1 font-extrabold text-white tracking-tight mb-4">Desafío & Solución</h2>
            <p className="text-fluid-body text-white/70 max-w-2xl mx-auto">El problema que resolvemos y cómo {cs.client} lo hace posible.</p>
          </MotionReveal>
          <MotionReveal className="max-w-2xl mx-auto text-center mb-10">
            {cs.results.filter(r => r.highlight).slice(0, 1).map(r => (
              <div key={r.label} className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white/20 backdrop-blur-sm">
                <span className="text-fluid-metric font-extrabold text-white">{r.metric}</span>
                <span className="text-white/80 text-fluid-sm font-medium">{r.label}</span>
              </div>
            ))}
          </MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="flex flex-col gap-8">
              <MotionReveal className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">El Problema</h3>
                </div>
                <div className="space-y-3">
                  {cs.challenge.split(". ").filter(Boolean).map((sentence, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-white">{i + 1}</span>
                      </span>
                      <span className="text-white/80 leading-relaxed">{sentence}.</span>
                    </div>
                  ))}
                </div>
              </MotionReveal>
              <MotionReveal delay={0.1} className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">La Solución</h3>
                </div>
                <div className="space-y-3">
                  {cs.solution.split(". ").filter(Boolean).map((sentence, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-white">{i + 1}</span>
                      </span>
                      <span className="text-white/80 leading-relaxed">{sentence}.</span>
                    </div>
                  ))}
                </div>
              </MotionReveal>
            </div>
            <MotionReveal delay={0.15} className="flex flex-col gap-6">
              {cs.feature && (
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <img src={cs.feature} alt={`${cs.client} - solución en acción`} className="w-full h-auto object-cover" loading="lazy" />
                </div>
              )}
              {allImages.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {allImages.slice(0, 2).map((img, i) => (
                    <div key={img} className="rounded-2xl overflow-hidden shadow-lg bg-white/10">
                      <img src={img} alt={`${cs.client} - vista ${i + 1}`} className="w-full h-auto object-cover" loading="lazy" />
                    </div>
                  ))}
                </div>
              )}
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Section 4: Results + Testimonials */}
      <section className="min-h-[100dvh] min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-muted" id="section-resultados">
        <div className="max-w-7xl mx-auto">
          <MotionReveal className="text-center mb-14">
            <h2 className="text-fluid-h1 font-extrabold text-[#09090B] tracking-tight mb-4">Resultados</h2>
            <p className="text-fluid-body text-secondary max-w-2xl mx-auto">Métricas y testimonios que respaldan el impacto de {cs.client}.</p>
          </MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <ResultsChart
              data={cs.results}
              title="Métricas Clave"
              color={accentHex}
              highlightColor={accentHex}
            />
            <MotionStagger className="flex flex-col gap-4">
              {testimonials.filter(t => t.productSlug === cs.slug).slice(0, 2).map((t) => (
                <TestimonialCard key={t.author} {...t} />
              ))}
              {testimonials.filter(t => t.productSlug === cs.slug).length === 0 && (
                <div className="bg-white rounded-2xl p-8 text-center border border-border">
                  <Sparkles className="w-8 h-8 text-accent mx-auto mb-3" />
                  <p className="text-secondary text-sm">Pronto compartiremos testimonios de este proyecto.</p>
                </div>
              )}
            </MotionStagger>
          </div>
          {testimonials.filter(t => t.productSlug === cs.slug).length > 0 && (
            <MotionReveal className="mt-8 max-w-2xl mx-auto text-center">
              <blockquote className="text-lg text-secondary italic leading-relaxed px-8 py-6 border-l-4 border-accent bg-white rounded-r-2xl">
                &ldquo;{testimonials.filter(t => t.productSlug === cs.slug)[0].quote}&rdquo;
                <footer className="mt-3 text-sm not-italic font-bold text-foreground">
                  — {testimonials.filter(t => t.productSlug === cs.slug)[0].author}
                </footer>
              </blockquote>
            </MotionReveal>
          )}
        </div>
      </section>

      {/* Product gallery */}
      {allImages.length > 1 && (
        <section className="min-h-[100dvh] min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-background">
          <div className="max-w-7xl mx-auto w-full">
            <MotionReveal className="text-center mb-14">
              <h2 className="text-fluid-h1 font-extrabold text-[#09090B] tracking-tight mb-4">Galería del Producto</h2>
              <p className="text-fluid-body text-secondary max-w-2xl mx-auto">Así se ve {cs.client} en acción. Interfaces reales, datos reales.</p>
            </MotionReveal>
            <MotionReveal>
              <ProductGallery images={allImages} title={cs.title} />
            </MotionReveal>
          </div>
        </section>
      )}

      {/* Project status */}
      <section className="min-h-[100dvh] min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto w-full">
          {cs.imageType === "icon" ? (
            <MotionReveal className="max-w-xl mx-auto text-center">
              <div className="w-24 h-24 rounded-3xl bg-accent-light flex items-center justify-center mx-auto mb-6 hover:scale-105 transition-transform">
                <Icon className="w-12 h-12 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-[#09090B] mb-3">Proyecto en Fase de Desarrollo</h3>
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className={`w-2 h-2 rounded-full ${status.dot}`} />
                <span className={`font-bold text-sm ${status.text}`}>{status.label}</span>
              </div>
              <p className="text-secondary leading-relaxed">Las imágenes y demostraciones estarán disponibles próximamente a medida que avance el desarrollo.</p>
            </MotionReveal>
          ) : (
            <MotionReveal className="bg-white rounded-3xl p-10 md:p-14 shadow-lg border border-border/10">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className={`w-20 h-20 rounded-2xl ${cs.accentColor} flex items-center justify-center shrink-0`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${status.dot}`} />
                    <span className={`font-bold text-sm ${status.text}`}>{status.label}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#09090B]">{cs.client}</h3>
                  <p className="text-secondary text-sm mt-1 max-w-lg">
                    {status.label === "Completo" ? "Producto terminado y listo para implementar. Solicita una demo técnica o contrátalo hoy." :
                     status.label === "En producción" ? "Funcionando en producción actualmente. Puedes implementarlo en tu negocio con soporte incluido." :
                     status.label === "En desarrollo" ? "En desarrollo activo, disponible próximamente. Aceptamos early adopters con condiciones preferenciales." :
                     "Fase conceptual validada. Ideal para inversionistas o empresas que quieran financiar su desarrollo."}
                  </p>
                </div>
                <Link href="/contacto" className="shrink-0 px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:scale-[0.97] transition-all text-white shadow-lg" style={{ backgroundColor: accentHex || "#2563EB" }}>
                  Solicitar demo <ArrowRight size={16} />
                </Link>
              </div>
            </MotionReveal>
          )}
        </div>
      </section>

      {/* Section 6: Tech + Architecture */}
      <section className="min-h-[100dvh] min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-muted" id="section-tecnologia">
        <div className="max-w-7xl mx-auto w-full">
          <MotionReveal className="text-center mb-14">
            <h2 className="text-fluid-h1 font-extrabold text-[#09090B] tracking-tight mb-4">Arquitectura & Tecnología</h2>
            <p className="text-fluid-body text-secondary max-w-2xl mx-auto">El stack técnico que hace funcionar {cs.client}.</p>
          </MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <MotionReveal className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src={productImgs.architecture}
                alt={`Arquitectura de ${cs.title}`}
                className="w-full h-auto"
                loading="lazy"
              />
            </MotionReveal>
            <MotionReveal delay={0.1} className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-accent-light flex items-center justify-center">
                  <Code2 className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-[#09090B]">Stack Tecnológico</h3>
                  <p className="text-sm text-secondary">Tecnologías utilizadas en {cs.client}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {cs.tech.map((t) => (
                  <span key={t} className="card-hover px-5 py-2.5 rounded-full bg-accent-light text-accent text-sm font-bold hover:bg-accent hover:text-white transition-all duration-150">{t}</span>
                ))}
              </div>
              {cs.keywords && cs.keywords.length > 0 && (
                <div className="mt-8 pt-8 border-t border-border">
                  <h4 className="font-bold text-sm text-[#09090B] mb-4 uppercase tracking-widest">Especialidad</h4>
                  <div className="flex flex-wrap gap-2">
                    {cs.keywords.map((kw) => (
                      <span key={kw} className="px-3 py-1.5 rounded-full bg-[#f5daf4] text-[#3F3F46] text-xs font-bold">{kw}</span>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-8 flex gap-4">
                <Link href="/contacto" className="w-full bg-accent text-white text-center px-6 py-3 rounded-xl font-bold hover:bg-accent-dark transition-all text-sm flex items-center justify-center gap-2">
                  Solicitar demo técnica <ArrowRight size={16} />
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Section 7: CTA */}
      <section className="min-h-[100dvh] min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20" style={{ backgroundColor: accentHex || "#2563EB" }}>
        <div className="max-w-7xl mx-auto text-center">
          <MotionReveal>
            <h2 className="text-fluid-h1 font-extrabold text-white tracking-tight mb-4">¿Listo para transformar tu negocio?</h2>
            <p className="text-fluid-body text-white/70 max-w-2xl mx-auto mb-8">Así como {cs.client} optimiza operaciones hoy, podemos construir la solución que tu empresa necesita. Consulta inicial sin compromiso.</p>
          </MotionReveal>
          <MotionReveal delay={0.1} className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            <Link href="/contacto" className="inline-flex items-center gap-2 bg-white text-[#09090B] px-8 py-4 rounded-xl font-bold hover:scale-[0.97] transition-all shadow-lg">
              Agendar consulta gratis <ArrowRight size={16} />
            </Link>
            <button onClick={copyPitch} className="inline-flex items-center gap-2 bg-white/10 text-white px-8 py-4 rounded-xl font-bold border border-white/20 hover:bg-white/20 transition-all cursor-pointer backdrop-blur-sm">
              {copied ? <Check className="w-5 h-5 text-emerald-300" /> : <Copy className="w-5 h-5" />}
              {copied ? "Pitch copiado" : "Copiar pitch"}
            </button>
          </MotionReveal>
        </div>
      </section>

      {/* Next project */}
      <section className="min-h-[100dvh] min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 bg-muted">
        <div className="max-w-7xl mx-auto">
          <MotionReveal className="flex flex-col md:flex-row items-center justify-between gap-10 bg-white rounded-2xl p-10">
            <div className="flex items-center gap-6">
              <div className={`w-14 h-14 rounded-2xl ${nextCase.accentColor} flex items-center justify-center shrink-0`}>
                {(() => {
                  const NextIcon = projectIcons[nextCase.slug] || Code2;
                  return <NextIcon className="w-7 h-7 text-white" />;
                })()}
              </div>
              <div>
                <p className="text-xs text-secondary uppercase tracking-widest font-semibold mb-1">Siguiente Proyecto</p>
                <h3 className="text-2xl font-bold text-[#09090B]">{nextCase.title}</h3>
                <span className="inline-block mt-1 px-3 py-0.5 rounded-full bg-muted text-secondary text-xs font-bold uppercase tracking-widest">{nextCase.tag}</span>
              </div>
            </div>
            <Link href={`/casos/${nextCase.slug}`} className="shrink-0 bg-accent text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:scale-[0.97] transition-all">
              Ver proyecto <ArrowRight size={16} />
            </Link>
          </MotionReveal>
        </div>
      </section>


      <Footer />
    </div>
  );
}
