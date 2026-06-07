"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MotionReveal, MotionStagger, motionItem } from "@/components/motion-reveal";
import { AnimatedButton } from "@/components/animated-button";
import ScrollProgress from "@/components/scroll-progress";
import { TestimonialCard } from "@/components/testimonial-card";
import { testimonials, trustMetrics } from "@/lib/testimonials-data";
import { ArrowRight, Mail, Phone, MapPin, Send, CheckCircle2, ChevronUp, Sparkles, AlertCircle } from "lucide-react";


const HERO_CONTACTO = "/imagenes/" + encodeURIComponent("4.1 Hero — Contacto.webp");

const services = [
  { label: "Optimización Operativa (ERP/CRM)", icon: "\u2699" },
  { label: "Automatización de Ventas (Leads)", icon: "\uD83D\uDCC8" },
  { label: "Retail & Kioscos Digitales", icon: "\uD83C\uDFEA" },
  { label: "Entretenimiento Social (Rockola)", icon: "\uD83C\uDFB5" },
  { label: "Consultoría Técnica", icon: "\uD83D\uDCA1" },
  { label: "Otro", icon: "\u22EF" },
];

const contactInfo = [
  { icon: Mail, label: "Email", value: "joserobertoquirogasalvador@gmail.com", href: "mailto:joserobertoquirogasalvador@gmail.com" },
  { icon: Phone, label: "WhatsApp", value: "+591 75488354", href: "https://wa.me/59175488354?text=Hola%20Wibsite,%20vengo%20de%20la%20web%20y%20me%20gustaría%20optimizar%20mi%20negocio." },
  { icon: MapPin, label: "Ubicación", value: "Santa Cruz, Bolivia · Remoto Global", href: "#" },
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

export default function ContactoPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const emailjs = (await import("@emailjs/browser")).default;

      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

      if (!serviceId || !templateId || !publicKey) {
        await new Promise((r) => setTimeout(r, 1400));
      } else {
        const result = await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: form.name,
            from_email: form.email,
            from_phone: form.phone,
            service: form.service,
            message: form.message,
            to_email: "joserobertoquirogasalvador@gmail.com",
            page_url: window.location.href,
          },
          publicKey
        );
        if (result.status !== 200) throw new Error("Error al enviar");
      }
    } catch {
      setError("Error al enviar. Intenta de nuevo o escríbenos por WhatsApp.");
      setLoading(false);
      return;
    }

    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-[100dvh] bg-background overflow-x-hidden" id="main-content">
      <Navbar />
      <ScrollProgress />
      <BackToTop />

      {/* Hero */}
      <section className="relative scroll-snap-align-start min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={HERO_CONTACTO} alt="" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/40 max-md:from-white/90 max-md:via-white/85 max-md:to-white/60 backdrop-blur-[2px] max-md:backdrop-blur-sm" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <MotionReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-muted text-secondary text-xs font-bold tracking-widest uppercase mb-6">Hablemos</span>
          </MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
            <div>
              <MotionReveal delay={0.1}>
                <h1 className="text-4xl md:text-fluid-hero font-extrabold tracking-tighter text-foreground leading-[1.0] mb-6 drop-shadow-sm">
                  Tu proyecto{" "}
                  <span className="text-accent drop-shadow-md">empieza aquí.</span>
                </h1>
              </MotionReveal>
              <MotionReveal delay={0.2}>
                <p className="text-lg md:text-xl font-medium text-secondary/90 leading-relaxed max-w-lg mb-8">
                  Cuéntanos qué necesitas. Respondemos en menos de 24 horas con una propuesta inicial sin compromisos.
                </p>
              </MotionReveal>
            </div>
            <MotionStagger delay={0.2} className="flex flex-col gap-6">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <motion.div key={info.label} variants={motionItem}>
                    <a href={info.href} className="card-hover flex items-center gap-5 bg-white rounded-2xl px-8 py-6 hover:scale-[1.02] transition-all duration-150 group">
                      <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors duration-150">
                        <Icon className="w-5 h-5 text-accent group-hover:text-white transition-colors duration-150" />
                      </div>
                      <div>
                        <div className="text-xs text-secondary font-semibold uppercase tracking-widest">{info.label}</div>
                        <div className="font-bold text-foreground text-sm">{info.value}</div>
                      </div>
                    </a>
                  </motion.div>
                );
              })}
            </MotionStagger>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="scroll-snap-align-start min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Form */}
          <MotionReveal className="lg:col-span-7">
            {sent ? (
              <div className="bg-white rounded-2xl p-16 flex flex-col items-center justify-center text-center min-h-[400px]">
                <div className="w-20 h-20 rounded-full bg-accent-light flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-fluid-h2 font-extrabold text-foreground mb-3">¡Mensaje enviado!</h3>
                <p className="text-secondary leading-relaxed max-w-sm">
                  Gracias por contactarnos. Revisaremos tu mensaje y te responderemos antes de 24 horas.
                </p>
                <div className="flex flex-wrap justify-center gap-3 mt-8">
                  <button
                    onClick={() => { setSent(false); setForm({ name:"",email:"",phone:"",service:"",message:""}); }}
                    className="text-accent font-bold text-sm hover:underline cursor-pointer"
                  >
                    Enviar otro mensaje
                  </button>
                  <Link href="/" className="text-secondary font-bold text-sm hover:text-accent transition-colors">
                    Volver al inicio
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-10 space-y-7">
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="w-5 h-5 text-accent" />
                  <h2 className="text-2xl font-bold text-foreground">Cuéntanos tu proyecto</h2>
                </div>
                <p className="text-sm text-secondary">Todos los campos son importantes para darte una propuesta personalizada.</p>

                {error && (
                  <div aria-live="polite" className="flex items-start gap-3 bg-red-50 text-red-700 rounded-xl p-4 text-sm border border-red-200">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-secondary/80 mb-2">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      aria-required="true"
                      aria-describedby="name-help"
                      placeholder="Juan Pérez"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-muted border-b-2 border-border rounded-none py-4 px-5 focus:outline-none focus:border-accent focus:bg-white text-foreground placeholder:text-secondary transition-all text-sm"
                    />
                    <span id="name-help" className="text-[10px] text-secondary/60 mt-1 block">Tu nombre completo</span>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-secondary/80 mb-2">Email Corporativo *</label>
                    <input
                      type="email"
                      required
                      aria-required="true"
                      aria-describedby="email-help"
                      placeholder="juan@empresa.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-muted border-b-2 border-border rounded-none py-4 px-5 focus:outline-none focus:border-accent focus:bg-white text-foreground placeholder:text-secondary transition-all text-sm"
                    />
                    <span id="email-help" className="text-[10px] text-secondary/60 mt-1 block">Tu correo electrónico corporativo</span>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-secondary/80 mb-2">Teléfono / WhatsApp</label>
                    <input
                      type="tel"
                      placeholder="+591 70000000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-muted border-b-2 border-border rounded-none py-4 px-5 focus:outline-none focus:border-accent focus:bg-white text-foreground placeholder:text-secondary transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-secondary/80 mb-2">¿En qué podemos ayudarte?</label>
                  <div className="flex flex-wrap gap-2">
                    {services.map((svc) => (
                      <button
                        key={svc.label}
                        type="button"
                        onClick={() => setForm({ ...form, service: svc.label })}
                        aria-pressed={form.service === svc.label}
                        className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-150 ${
                          form.service === svc.label
                            ? "bg-accent text-white scale-105"
                            : "bg-muted text-secondary hover:bg-border hover:scale-105"
                        }`}
                      >
                        {svc.icon} {svc.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-secondary/80 mb-2">Tu Mensaje *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Descríbenos brevemente tu proyecto, el problema que quieres resolver y cualquier detalle relevante..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-muted border-b-2 border-border rounded-none py-4 px-5 focus:outline-none focus:border-accent focus:bg-white text-foreground placeholder:text-secondary transition-all resize-none text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-accent text-white py-5 rounded-xl font-bold text-base flex items-center justify-center gap-3 hover:bg-accent-dark hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/>
                        <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z"/>
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar Mensaje <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </MotionReveal>

          {/* Sidebar info */}
          <MotionStagger delay={0.15} className="lg:col-span-5 space-y-6">
            <motion.div variants={motionItem} className="bg-accent rounded-2xl p-8 text-white">
              <h3 className="font-bold text-xl mb-6">¿Qué incluye la consulta?</h3>
              <ul className="space-y-4">
                {[
                  "Análisis de requerimientos técnicos",
                  "Propuesta de arquitectura inicial",
                  "Estimación de tiempos y costos",
                  "Stack tecnológico recomendado",
                  "Sin compromisos ni costos",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-accent-light">
                    <span className="w-5 h-5 rounded-full bg-accent-dark flex items-center justify-center shrink-0 mt-0.5">
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Trust badges */}
            <motion.div variants={motionItem} className="grid grid-cols-3 gap-3">
              <div className="card-hover bg-white rounded-2xl p-4 text-center">
                <div className="text-2xl font-extrabold text-accent">{trustMetrics.satisfaction}%</div>
                <div className="text-[10px] text-secondary font-medium mt-1">Satisfacción</div>
              </div>
              <div className="card-hover bg-white rounded-2xl p-4 text-center">
                <div className="text-2xl font-extrabold text-accent">{trustMetrics.activeClients}+</div>
                <div className="text-[10px] text-secondary font-medium mt-1">Clientes</div>
              </div>
              <div className="card-hover bg-white rounded-2xl p-4 text-center">
                <div className="text-2xl font-extrabold text-accent">{trustMetrics.responseTime}</div>
                <div className="text-[10px] text-secondary font-medium mt-1">Respuesta</div>
              </div>
            </motion.div>

            <motion.div variants={motionItem} className="bg-muted rounded-2xl p-8">
              <h3 className="font-bold text-xl text-foreground mb-3">Respuesta Garantizada</h3>
              <p className="text-secondary text-sm leading-relaxed mb-4">Respondemos todos los mensajes en menos de 24 horas hábiles con una evaluación inicial de tu proyecto.</p>
              <div className="flex items-center gap-3 text-secondary font-bold text-sm">
                <CheckCircle2 size={18} /> Tiempo de respuesta: &lt; 24 hs
              </div>
            </motion.div>

            {/* Testimonial */}
            <motion.div variants={motionItem} className="card-hover">
              <TestimonialCard {...testimonials[0]} />
            </motion.div>

            <motion.div variants={motionItem} className="card-hover bg-white rounded-2xl p-8">
              <h3 className="font-bold text-lg text-foreground mb-2">¿Prefieres WhatsApp?</h3>
              <p className="text-sm text-secondary mb-5">Escríbenos directamente y comenzamos la conversación de inmediato.</p>
              <a
                href="https://wa.me/59175488354?text=Hola%20Wibsite,%20vengo%20de%20la%20web%20y%20me%20gustaría%20optimizar%20mi%20negocio."
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3.5 rounded-xl font-bold text-sm hover:bg-[#20b95a] hover:scale-[0.98] transition-all w-full"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Escribir por WhatsApp <ArrowRight size={14} />
              </a>
            </motion.div>
          </MotionStagger>
        </div>
      </section>

      <Footer />
    </div>
  );
}
