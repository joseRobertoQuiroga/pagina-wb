"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, ChevronDown, Sun, Moon } from "lucide-react";

const serviceSectors = [
  { label: "Retail & Punto de Venta", href: "/servicios?sector=retail", desc: "Kioscos inteligentes y Digital Signage" },
  { label: "Automatización Comercial", href: "/servicios?sector=automation", desc: "Prospección B2B y pipelines IA" },
  { label: "Entretenimiento Digital", href: "/servicios?sector=entertainment", desc: "Rockolas virtuales y contenido inteligente" },
  { label: "FinTech & Gestión PYME", href: "/servicios?sector=fintech", desc: "CRM de escritorio y gestión financiera" },
  { label: "Infraestructura Inteligente", href: "/servicios?sector=infrastructure", desc: "Estacionamientos y memoriales digitales" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("dark");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = stored !== null ? stored === "true" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    localStorage.setItem("dark", String(dark));
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header
      className={`presentation-hide fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "glass-card shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="flex justify-between items-center px-4 sm:px-6 lg:px-10 py-3.5 max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <Image
            src="/logowibsite-removebg-preview.png"
            alt="Wibsite"
            width={160}
            height={40}
            className="w-32 sm:w-40 h-auto object-contain group-hover:opacity-80 transition-opacity"
            priority
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          <Link
            href="/casos"
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
              pathname === "/casos" || pathname.startsWith("/casos/")
                ? "text-accent bg-accent-light"
                : "text-secondary hover:text-accent hover:bg-accent-light/50"
            }`}
            aria-current={pathname === "/casos" || pathname.startsWith("/casos/") ? "page" : undefined}
          >
            Proyectos
          </Link>
          <div ref={dropdownRef} className="relative">
            <button
              onMouseEnter={() => setServicesOpen(true)}
              onClick={() => setServicesOpen(!servicesOpen)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
                pathname === "/servicios" || pathname.startsWith("/servicios/")
                  ? "text-accent bg-accent-light"
                  : "text-secondary hover:text-accent hover:bg-accent-light/50"
              }`}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              Servicios <ChevronDown size={14} className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            {servicesOpen && (
              <div
                onMouseLeave={() => setServicesOpen(false)}
                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 glass-card rounded-2xl shadow-xl p-2 border-border/40"
              >
                <Link
                  href="/servicios"
                  onClick={() => setServicesOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-accent hover:bg-accent-light/60 transition-colors"
                >
                  Todos los servicios
                  <ChevronDown size={14} className="-rotate-90" />
                </Link>
                <div className="h-px bg-border/50 mx-2 my-1" />
                {serviceSectors.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={() => setServicesOpen(false)}
                    className="block px-4 py-3 rounded-xl hover:bg-accent-light/60 transition-colors"
                  >
                    <div className="text-sm font-semibold text-foreground">{s.label}</div>
                    <div className="text-xs text-secondary mt-0.5">{s.desc}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link
            href="/contacto"
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
              pathname === "/contacto"
                ? "text-accent bg-accent-light"
                : "text-secondary hover:text-accent hover:bg-accent-light/50"
            }`}
            aria-current={pathname === "/contacto" ? "page" : undefined}
          >
            Contacto
          </Link>
        </div>

        {/* Right side: CTA + dark mode */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark(!dark)}
            className="p-2.5 rounded-lg text-secondary hover:text-accent hover:bg-accent-light/50 transition-all duration-150"
            aria-label={dark ? "Modo claro" : "Modo oscuro"}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <div className="hidden sm:block">
            <Link
              href="/contacto"
              className="bg-gradient-to-r from-accent to-accent-dark text-white px-5 py-2 rounded-full text-sm font-bold tracking-tight hover:shadow-lg hover:scale-[0.97] transition-all duration-200 shadow-md"
            >
              Consulta Gratis
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2.5 rounded-lg text-secondary hover:text-accent hover:bg-accent-light/50 transition-all min-w-[42px] min-h-[42px] flex items-center justify-center"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass-card border-t border-border/40 px-4 py-5 flex flex-col gap-1">
          <Link
            href="/casos"
            onClick={() => setOpen(false)}
            className={`flex items-center min-h-[48px] px-4 rounded-xl text-sm font-semibold transition-colors ${
              pathname === "/casos" || pathname.startsWith("/casos/")
                ? "text-accent bg-accent-light"
                : "text-secondary hover:text-accent hover:bg-accent-light/50"
            }`}
          >
            Proyectos
          </Link>
          <Link
            href="/servicios"
            onClick={() => setOpen(false)}
            className={`flex items-center min-h-[48px] px-4 rounded-xl text-sm font-semibold transition-colors ${
              pathname === "/servicios" || pathname.startsWith("/servicios/")
                ? "text-accent bg-accent-light"
                : "text-secondary hover:text-accent hover:bg-accent-light/50"
            }`}
          >
            Servicios
          </Link>
          <div className="pl-4 flex flex-col gap-0.5 ml-2 border-l-2 border-border/50">
            {serviceSectors.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                onClick={() => setOpen(false)}
                className="flex items-center min-h-[40px] px-4 rounded-lg text-xs font-medium text-secondary hover:text-accent hover:bg-accent-light/50 transition-colors"
              >
                {s.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contacto"
            onClick={() => setOpen(false)}
            className={`flex items-center min-h-[48px] px-4 rounded-xl text-sm font-semibold transition-colors ${
              pathname === "/contacto"
                ? "text-accent bg-accent-light"
                : "text-secondary hover:text-accent hover:bg-accent-light/50"
            }`}
          >
            Contacto
          </Link>
          <div className="pt-3 px-4">
            <Link
              href="/contacto"
              onClick={() => setOpen(false)}
              className="block bg-gradient-to-r from-accent to-accent-dark text-white text-center px-6 py-3.5 rounded-xl text-sm font-bold min-h-[48px] leading-none flex items-center justify-center shadow-md"
            >
              Consulta Gratis →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
