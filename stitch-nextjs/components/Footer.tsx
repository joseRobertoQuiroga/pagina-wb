"use client";
import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  Empresa: [
    { label: "Inicio", href: "/#hero" },
    { label: "Sectores", href: "/#sectores" },
    { label: "Proyectos", href: "/#proyectos" },
    { label: "¿Por qué Wibsite?", href: "/#porque-wibsite" },
    { label: "Resultados", href: "/#resultados" },
  ],
  Servicios: [
    { label: "Todos los servicios", href: "/servicios" },
    { label: "Retail & Punto de Venta", href: "/servicios?sector=retail" },
    { label: "Automatización Comercial", href: "/servicios?sector=automation" },
    { label: "Entretenimiento Digital", href: "/servicios?sector=entertainment" },
    { label: "FinTech & Gestión PYME", href: "/servicios?sector=fintech" },
    { label: "Infraestructura Inteligente", href: "/servicios?sector=infrastructure" },
  ],
  "Casos de Éxito": [
    { label: "Ver todos", href: "/casos" },
    { label: "KioscoQR Pro", href: "/casos/kiosco-escaner-qr" },
    { label: "LeadFlow Pro", href: "/casos/leadflow-pro" },
    { label: "RockolaVirtual", href: "/casos/rockola-virtual" },
    { label: "AdminApp CRM", href: "/casos/adminapp-crm" },
  ],
};

const socialLinks = [
  { label: "Email", href: "mailto:joserobertoquirogasalvador@gmail.com", icon: "✉" },
  { label: "WhatsApp", href: "https://wa.me/59175488354", icon: "WA" },
];

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-white/80">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <button onClick={scrollToTop} className="block mb-4 group cursor-pointer">
              <Image
                src="/logowibsite-removebg-preview.png"
                alt="Wibsite"
                width={140}
                height={35}
                className="w-28 sm:w-32 h-auto object-contain group-hover:opacity-80 transition-opacity brightness-0 invert"
              />
            </button>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs mb-6">
              Optimizamos tu operación con software de clase mundial. Ingeniería de alto rendimiento desde Bolivia hacia el mundo.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-accent hover:text-white hover:scale-110 transition-all duration-150 text-xs font-bold"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h5 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">{section}</h5>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors duration-150 hover:translate-x-0.5 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Wibsite Software. Todos los derechos reservados.
          </p>
          <p className="text-xs text-white/40">Hecho en Santa Cruz, Bolivia</p>
        </div>
      </div>
    </footer>
  );
}
