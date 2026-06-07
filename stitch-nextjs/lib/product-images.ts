function e(s: string): string {
  return `/imagenes/${encodeURIComponent(s)}`;
}

export type ProductImageMap = {
  hero: string;
  banner: string | null;
  feature: string | null;
  gallery: string[];
};

export const allProductImages: Record<string, ProductImageMap> = {
  "kiosco-escaner-qr": {
    hero: "/imagenes/hero-shot-kiosko.webp",
    banner: "/imagenes/Banner-Publicitario-kiosko.webp",
    feature: "/imagenes/Feature-Digital-Signage-kiosko.webp",
    gallery: [
      "/imagenes/Cliente-Escaneando-kiosko.webp",
      e("[Kiosco-01] Panel Admin — Dashboard.webp"),
      e("[Kiosco-02] Panel Admin — Productos.webp"),
      e("[Kiosco-03] Panel Admin — Licencias.webp"),
    ],
  },
  "leadflow-pro": {
    hero: "/imagenes/pipelne-leadsflowpro.webp",
    banner: "/imagenes/banner-leadsflowpros.webp",
    feature: "/imagenes/flujoautomatizacion-leadsflowpro.webp",
    gallery: [
      "/imagenes/ejcutivorevisando-ledsflowpro.webp",
      e("[LeadFlow-01] Dashboard Principal — KPIs.webp"),
      e("[LeadFlow-02] Scraping de Leads — Mapa.webp"),
      e("[LeadFlow-03] Enriquecimiento IA.webp"),
      e("[LeadFlow-04] Campañas Multicanal.webp"),
      e("[LeadFlow-05] Workflows n8n.webp"),
    ],
  },
  "omnipresence-suite": {
    hero: "/imagenes/dashboard-multicanal-omniemprese.webp",
    banner: "/imagenes/banner-omniemprese.webp",
    feature: "/imagenes/arquitectura-ialocal-omniemprese.webp",
    gallery: [
      "/imagenes/bot-multiplecanales-omniemprese.webp",
      e("[Omni-01] Conversación IA — Chat Real.webp"),
      e("[Omni-02] Lead Scoring — Detalle.webp"),
      e("[Omni-03] Configuración de Canales.webp"),
      e("[Omni-04] RAG — Base de Conocimiento.webp"),
      e("[Omni-05] Intervención Humana.webp"),
    ],
  },
  "rockola-virtual": {
    hero: "/imagenes/hero-shot-rockolavirtual.webp",
    banner: "/imagenes/banner-rockolavirtual.webp",
    feature: "/imagenes/pantallatv-colareproduccion-rockolavirtual.webp",
    gallery: [
      "/imagenes/clientespidiendomusica-rockolavirtual.webp",
      e("[Rockola-01] QR de Mesa.webp"),
      e("[Rockola-02] Panel Admin — Analíticas.webp"),
      e("[Rockola-03] Servidor Local — Cola y Estado.webp"),
    ],
  },
  "sistema-prestamos": {
    hero: "/imagenes/appescritorio-loanmanager.webp",
    banner: "/imagenes/banner-loanmanaeger.webp",
    feature: "/imagenes/tablaamortizacion-reportes-loanmanager.webp",
    gallery: [
      "/imagenes/prestamistarevisandocartera-loanmanager.webp",
      e("[LoanManager-01] Creación de Préstamo.webp"),
      e("[LoanManager-02] Gestión de Clientes.webp"),
      e("[LoanManager-03] Reporte PDF Exportado.webp"),
      e("[LoanManager-04] Módulo de Cajas.webp"),
    ],
  },
  "adminapp-crm": {
    hero: "/imagenes/hero-shot-dasboardlaptop-adminapp.webp",
    banner: "/imagenes/banner-adminapp.webp",
    feature: "/imagenes/intefaznocturno-adminapp.webp",
    gallery: [
      "/imagenes/dueñopyme-adminapp.webp",
      e("[AdminApp-01] Inventario con Semáforo.webp"),
      e("[AdminApp-02] Libro Diario.webp"),
      e("[AdminApp-03] Directorio de Personal.webp"),
      e("[AdminApp-04] Control de Asistencia.webp"),
      e("[AdminApp-05] Menú Principal — Navegación.webp"),
    ],
  },
  "smartpark": {
    hero: "/imagenes/heroshot-mapainteractivo-smartpark.webp",
    banner: "/imagenes/banner-samrtpark.webp",
    feature: "/imagenes/bottelegram-smartpark.webp",
    gallery: [
      "/imagenes/reservandodelcelular-samartpark.webp",
      e("[SmartPark-01] Panel Admin — Estadísticas.webp"),
      e("[SmartPark-02] App Usuario — Formulario de Reserva.webp"),
      e("[SmartPark-03] Control de Acceso — Cámara + Barrera.webp"),
    ],
  },
  "memorial-qr": {
    hero: "/imagenes/hero-shot-memorialqr.webp",
    banner: "/imagenes/banner-memorailqr.webp",
    feature: "/imagenes/homenaje-memorialqr.webp",
    gallery: [
      "/imagenes/conten-memorailqr.webp",
      e("[Memorial-01] Galería de Fotos.webp"),
      e("[Memorial-02] QR Generado.webp"),
      e("[Memorial-03] Panel Administración.webp"),
      e("[Memorial-04] Vista Cementerio + QR + Perfil.webp"),
    ],
  },
  "moment": {
    hero: "/imagenes/hero-shot-kiosko.webp",
    banner: null,
    feature: null,
    gallery: [],
  },
};

export function getProductImages(slug: string): ProductImageMap {
  return allProductImages[slug] || allProductImages["kiosco-escaner-qr"];
}

export function getAllImages(slug: string): string[] {
  const img = getProductImages(slug);
  const result: string[] = [img.hero];
  if (img.feature) result.push(img.feature);
  if (img.banner) result.push(img.banner);
  result.push(...img.gallery);
  return result;
}
