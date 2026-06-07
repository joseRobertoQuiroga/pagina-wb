function e(s: string): string {
  return `/imagenes/${encodeURIComponent(s)}`;
}
function es(s: string): string {
  return `/imagenes/${encodeURIComponent(s)}`;
}
function ss(n: string): string {
  return `/imagenes/${encodeURIComponent(n)}`;
}

export const HERO_CONTACTO = e("4.1 Hero — Contacto.webp");
export const HERO_SERVICIOS = e("4.2 Hero — Servicios.webp");
export const HERO_CASOS = e("4.3 Hero — Casos de Éxito.webp");

export const INFOGRAFIA_PROCESO = "/imagenes/3.1_Proceso_de_Transformaci\u00f3n_Digital___3_Pasos-removebg-preview.png";
export const INFOGRAFIA_FLUJO = "/imagenes/3.2_Flujo_Problema___Soluci\u00f3n___Resultado-removebg-preview.png";

type ProductImageSet = {
  logo: string;
  architecture: string;
  screenshots: string[];
};

export const productImgs: Record<string, ProductImageSet> = {
  "kiosco-escaner-qr": {
    logo: es("5.1_KioscoQR_Pro___Logo-removebg-preview.png"),
    architecture: es("2.1_KIOSCOQR_PRO___Arquitectura_Hexagonal-removebg-preview.png"),
    screenshots: [
      ss("kiosco-01-panel-admin-dashboard.webp"),
      ss("kiosko-02-panel-admin-productos.webp"),
      ss("[Kiosco-03] Panel Admin - Licencias.webp"),
    ],
  },
  "leadflow-pro": {
    logo: es("5.4_LeadFlow_Pro___Logo-removebg-preview.png"),
    architecture: es("2.2_LEADFLOW_PRO___Arquitectura_Hexagonal-removebg-preview.png"),
    screenshots: [
      ss("[LeadFlow-01] Dashboard Principal — KPIs.webp"),
      ss("[LeadFlow-02] Scraping de Leads — Mapa.webp"),
      ss("[LeadFlow-03] Enriquecimiento IA.webp"),
      ss("[LeadFlow-04] Campañas Multicanal.webp"),
      ss("[LeadFlow-05] Workflows n8n.webp"),
    ],
  },
  "omnipresence-suite": {
    logo: es("5.8_OmniPresence_Suite___Logo-removebg-preview.png"),
    architecture: es("2.3_OMNIPRESENCE_SUITE___Arquitectura_Híbrida_IA-removebg-preview.png"),
    screenshots: [
      ss("[Omni-01] Conversación IA — Chat Real.webp"),
      ss("[Omni-02] Lead Scoring — Detalle.webp"),
      ss("[Omni-03] Configuración de Canales.webp"),
      ss("[Omni-04] RAG  Base de Conocimiento.webp"),
      ss("[Omni-05] Intervención Humana.webp"),
    ],
  },
  "rockola-virtual": {
    logo: es("5.3_RockolaVirtual___Logo-removebg-preview.png"),
    architecture: es("2.4_ROCKOLAVIRTUAL___Arquitectura_Hexagonal-removebg-preview.png"),
    screenshots: [
      ss("[Rockola-01] QR de Mesa.webp"),
      ss("[Rockola-02] Panel Admin — Analíticas.webp"),
      ss("[Rockola-03] Servidor Local — Cola y Estado.webp"),
    ],
  },
  "sistema-prestamos": {
    logo: es("5.5_LoanManager___Logo-removebg-preview.png"),
    architecture: es("2.5 LOANMANAGER — Arquitectura Hexagonal.webp"),
    screenshots: [
      ss("[LoanManager-01] Creación de Préstamo.webp"),
      ss("[LoanManager-02] Gestión de Clientes.webp"),
      ss("[LoanManager-03] Reporte PDF Exportado.webp"),
      ss("[LoanManager-04] Módulo de Cajas.webp"),
    ],
  },
  "adminapp-crm": {
    logo: es("5.6_AdminApp_CRM___Logo-removebg-preview.png"),
    architecture: es("2.6_ADMINAPP_CRM___Arquitectura_Hexagonal-removebg-preview.png"),
    screenshots: [
      ss("[AdminApp-01] Inventario con Semáforo.webp"),
      ss("[AdminApp-02] Libro Diario.webp"),
      ss("[AdminApp-03] Directorio de Personal.webp"),
      ss("[AdminApp-04] Control de Asistencia.webp"),
      ss("[AdminApp-05] Menú Principal  Navegación.webp"),
    ],
  },
  "smartpark": {
    logo: es("5.7_SmartPark___Logo-removebg-preview.png"),
    architecture: es("2.7_SMARTPARK___Arquitectura_Hexagonal-removebg-preview.png"),
    screenshots: [
      ss("[SmartPark-01] Panel Admin — Estadísticas.webp"),
      ss("[SmartPark-02] App Usuario — Formulario de Reserva.webp"),
      ss("[SmartPark-03] Control de Acceso — Cámara + Barrera.webp"),
    ],
  },
  "memorial-qr": {
    logo: es("5.2_Memorial_QR___Logo-removebg-preview.png"),
    architecture: es("2.8_MEMORIAL_QR___Arquitectura_Hexagonal-removebg-preview.png"),
    screenshots: [
      ss("[Memorial-01] Galería de Fotos.webp"),
      ss("[Memorial-02] QR Generado.webp"),
      ss("[Memorial-03] Panel Administración.webp"),
      ss("[Memorial-04] Vista Cementerio + QR + Perfil.webp"),
    ],
  },
  "moment": {
    logo: es("5.4_LeadFlow_Pro___Logo-removebg-preview.png"),
    architecture: es("2.2_LEADFLOW_PRO___Arquitectura_Hexagonal-removebg-preview.png"),
    screenshots: [],
  },
};

export function getProductImgs(slug: string): ProductImageSet {
  return productImgs[slug] || productImgs["kiosco-escaner-qr"];
}
