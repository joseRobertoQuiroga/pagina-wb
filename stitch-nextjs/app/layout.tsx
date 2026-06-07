import type { Metadata, Viewport } from "next";
import { Archivo, Space_Grotesk } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const baseKeywords = [
  "desarrollo software Bolivia", "ingeniería de software", "optimización operativa",
  "automatización B2B", "kiosco interactivo", "prospección leads IA",
  "chatbot IA atención cliente", "rockola digital para bares",
  "inteligencia informativa", "gestión préstamos financiera",
  "CRM para PYMES", "estacionamiento inteligente",
  "memorial digital QR", "aplicaciones web React",
  "FastAPI Bolivia", "NestJS", "arquitectura hexagonal",
  "Santa Cruz software", "transformación digital Bolivia",
];

export const metadata: Metadata = {
  title: "Wibsite | Portafolio de Software — 8 Proyectos en 5 Sectores",
  description: "Explora nuestro portafolio de 8 proyectos tecnológicos: kioscos retail, automatización B2B, rockola digital, IA omnicanal, gestión financiera, CRM offline, estacionamiento inteligente y memoriales QR. Hecho en Bolivia.",
  keywords: baseKeywords.join(", "),
  icons: {
    icon: "/logowibsite-removebg-preview.png",
    shortcut: "/logowibsite-removebg-preview.png",
    apple: "/logowibsite-removebg-preview.png",
  },
  openGraph: {
    title: "Wibsite | Ingeniería de Software & Optimización Operativa",
    description: "8 proyectos tecnológicos en cinco sectores. Software que transforma negocios desde Bolivia.",
    locale: "es_BO",
    type: "website",
    images: "/logowibsite-removebg-preview.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${archivo.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:text-accent focus:p-4 focus:rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:font-bold"
        >
          Saltar al contenido principal
        </a>
        {children}
      </body>
    </html>
  );
}
