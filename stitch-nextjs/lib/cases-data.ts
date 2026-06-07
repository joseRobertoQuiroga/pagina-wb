import { projectImages } from "./image-data";

export type MetricItem = {
  metric: string;
  label: string;
  value?: number;
  highlight?: boolean;
};

export type CaseStudy = {
  slug: string;
  tag: string;
  sector: string;
  sectorIndex: number;
  client: string;
  title: string;
  summary: string;
  pitch: string;
  challenge: string;
  solution: string;
  results: MetricItem[];
  tech: string[];
  color: string;
  accentColor: string;
  status: "completo" | "produccion" | "desarrollo" | "concepto";
  imageType: "screenshot" | "icon";
  keywords: string[];
  hero: string;
  feature: string;
  banner: string;
  summaryImage: string;
};

export const sectors = [
  { id: "retail", label: "Retail & Punto de Venta", desc: "Kioscos inteligentes, Digital Signage y soluciones que transforman la experiencia en tienda." },
  { id: "automation", label: "Automatización Comercial", desc: "Motores de prospección B2B, IA para atención al cliente y pipelines de venta automatizados." },
  { id: "entertainment", label: "Entretenimiento Digital", desc: "Rockolas virtuales interactivas y plataformas de contenido inteligente para el ocio." },
  { id: "fintech", label: "FinTech & Gestión PYME", desc: "CRM de escritorio, gestión de préstamos y control financiero para pequeñas empresas." },
  { id: "infrastructure", label: "Infraestructura Inteligente", desc: "Estacionamientos automatizados y memoriales digitales para espacios físicos." },
];

export const cases: CaseStudy[] = [
  {
    slug: "kiosco-escaner-qr",
    tag: "Retail Tech",
    sector: "Retail & Punto de Venta",
    sectorIndex: 0,
    client: "KioscoQR Pro",
    title: "Kiosco Retail Inteligente",
    summary: "Terminales de autoservicio que escanean productos, muestran precios en tiempo real y reproducen publicidad digital cuando están inactivos.",
    pitch: "Convierte cualquier tablet en un vendedor digital que se paga solo con la publicidad que reproduce.",
    challenge: "Los retailers perdían eficiencia por consultas repetitivas de precios, etiquetas desactualizadas y oportunidades de publicidad en tienda completamente desaprovechadas.",
    solution: "Implementación de kioscos interactivos con Flutter y NestJS. Escaneo instantáneo de códigos de barras, sincronización automática de precios y modo Digital Signage que monetiza el tiempo inactivo con videos publicitarios.",
    results: [
      { metric: "40%", label: "Menos filas en caja", value: 40, highlight: true },
      { metric: "30%", label: "Eficiencia operativa", value: 30 },
      { metric: "$", label: "Nuevos ingresos por publicidad", value: 100 },
      { metric: "100%", label: "Precisión de precios", value: 100 },
    ],
    tech: ["Flutter", "NestJS", "PostgreSQL", "Docker"],
    color: "bg-[#dae2ff]",
    accentColor: "bg-[#00327d]",
    status: "completo",
    imageType: "screenshot",
    keywords: ["kiosco interactivo", "digital signage", "escáner de productos", "autoservicio retail", "publicidad en tienda"],
    ...projectImages["kiosco-escaner-qr"],
  },
  {
    slug: "leadflow-pro",
    tag: "Automatización",
    sector: "Automatización Comercial",
    sectorIndex: 1,
    client: "LeadFlow Pro",
    title: "Motor de Prospección Industrial B2B",
    summary: "Plataforma que automatiza scraping, enriquecimiento IA y campañas multicanal para escalar ventas outbound sin aumentar personal.",
    pitch: "Duplica tu pipeline sin duplicar tu equipo. LeadFlow prospecta, enriquece y califica mientras tu equipo cierra.",
    challenge: "Equipos B2B dedicaban semanas a la búsqueda manual de prospectos con tasas de contacto efectivo menores al 5%, perdiendo oportunidades valiosas.",
    solution: "Motor de prospección con Python FastAPI + n8n. Scraping de Google Maps, enriquecimiento con Gemini AI, pipeline Kanban con scoring 0-100 y campañas multicanal (Email + WhatsApp) con 11 workflows predefinidos.",
    results: [
      { metric: "3.5x", label: "Más oportunidades de venta", value: 350, highlight: true },
      { metric: "80%", label: "Automatización del pipeline", value: 80 },
      { metric: "95%", label: "Precisión de datos", value: 95 },
      { metric: "11", label: "Workflows n8n", value: 11 },
    ],
    tech: ["Python", "FastAPI", "React", "n8n", "Redis"],
    color: "bg-[#f5daf4]",
    accentColor: "bg-[#423144]",
    status: "desarrollo",
    imageType: "screenshot",
    keywords: ["prospección B2B", "automatización ventas", "scraping leads", "IA ventas", "pipeline outbound"],
    ...projectImages["leadflow-pro"],

  },
  {
    slug: "omnipresence-suite",
    tag: "Automatización",
    sector: "Automatización Comercial",
    sectorIndex: 1,
    client: "OmniPresence Suite",
    title: "Atención al Cliente con IA Omnicanal",
    summary: "Bot de IA híbrido (local + cloud) que atiende clientes en Telegram, WhatsApp e Instagram con lead scoring automático.",
    pitch: "Unifica todos tus canales de atención con IA que califica, responde y deriva leads calientes a tu equipo de ventas.",
    challenge: "Negocios con alto volumen de consultas en múltiples canales perdían ventas por tiempos de respuesta lentos y saturación de agentes.",
    solution: "Sistema omnicanal con bot de IA híbrido (Ollama local + Qwen-VL cloud), cola de procesamiento BullMQ/Redis, RAG con pgvector y dashboard en tiempo real con intervención humana cuando el lead está caliente.",
    results: [
      { metric: "24/7", label: "Atención continua", value: 100, highlight: true },
      { metric: "70%", label: "Respuestas automáticas", value: 70 },
      { metric: "300%", label: "Más leads calificados", value: 300 },
      { metric: "3", label: "Canales unificados", value: 3 },
    ],
    tech: ["Node.js", "Ollama", "Redis", "PostgreSQL", "React"],
    color: "bg-[#e6e8ea]",
    accentColor: "bg-[#5d5e61]",
    status: "desarrollo",
    imageType: "screenshot",
    keywords: ["chatbot IA", "atención omnicanal", "lead scoring", "IA híbrida", "automatización marketing"],
    ...projectImages["omnipresence-suite"],
  },
  {
    slug: "rockola-virtual",
    tag: "Entretenimiento",
    sector: "Entretenimiento Digital",
    sectorIndex: 2,
    client: "RockolaVirtual",
    title: "Rockola Digital para Bares",
    summary: "Sistema QR que permite a los clientes pedir canciones desde su celular sin instalar ninguna app.",
    pitch: "Tus clientes ponen la música desde su celular. Sin monedas, sin apps, sin complicaciones.",
    challenge: "Las rockolas tradicionales son caras, requieren monedas, tienen catálogos limitados y no ofrecen experiencia interactiva a los clientes.",
    solution: "Sistema web progresivo con React + Node.js + Socket.io. Cada mesa tiene un QR único, los clientes escanean y piden canciones que se reproducen al instante en el sistema de sonido del local con caché inteligente offline.",
    results: [
      { metric: "0ms", label: "Latencia local", value: 100, highlight: true },
      { metric: "100%", label: "Ahorro ancho de banda", value: 100 },
      { metric: "$", label: "Sin costo en servidores cloud", value: 100 },
      { metric: "99.9%", label: "Uptime garantizado", value: 99.9 },
    ],
    tech: ["Node.js", "React", "Socket.io", "SQLite", "Firebase"],
    color: "bg-[#f5daf4]",
    accentColor: "bg-[#7C3AED]",
    status: "produccion",
    imageType: "screenshot",
    keywords: ["rockola digital", "música para bares", "QR música", "jukebox online", "entretenimiento restaurantes"],
    ...projectImages["rockola-virtual"],
  },
  {
    slug: "moment",
    tag: "Entretenimiento",
    sector: "Entretenimiento Digital",
    sectorIndex: 2,
    client: "Moment",
    title: "Inteligencia Informativa con IA",
    summary: "Plataforma que filtra, verifica y personaliza noticias usando IA para combatir la desinformación y sobrecarga informativa.",
    pitch: "Deja de perder tiempo entre noticias falsas. Moment te entrega solo lo que importa, verificado y en tu formato preferido.",
    challenge: "Los hispanohablantes enfrentan sobrecarga informativa y desinformación sin herramientas que filtren, verifiquen y personalicen el contenido noticioso.",
    solution: "Plataforma media-tech con feed personalizado por IA, fact-checking automático, multi-formato (texto, audio TTS, video), informes semanales generados por IA y scrapbooks temáticos. Arquitectura Next.js + FastAPI + PostgreSQL.",
    results: [
      { metric: "500M", label: "Mercado hispanohablante", value: 500, highlight: true },
      { metric: "6", label: "Fuentes de ingreso", value: 6 },
      { metric: "75%", label: "Precisión verificación IA", value: 75 },
      { metric: "3", label: "Formatos de contenido", value: 3 },
    ],
    tech: ["Next.js", "FastAPI", "GPT-4o", "PostgreSQL", "Redis"],
    color: "bg-[#dae2ff]",
    accentColor: "bg-[#1E3A5F]",
    status: "concepto",
    imageType: "icon",
    keywords: ["inteligencia informativa", "noticias IA", "fact-checking", "desinformación", "contenido personalizado"],
    ...projectImages["moment"],
  },
  {
    slug: "sistema-prestamos",
    tag: "FinTech",
    sector: "FinTech & Gestión PYME",
    sectorIndex: 3,
    client: "LoanManager",
    title: "Gestión Profesional de Préstamos",
    summary: "App de escritorio para administrar préstamos con cálculo automático de intereses, mora y reportes PDF/Excel.",
    pitch: "Deja el Excel y los papelitos. Gestiona tus préstamos como un profesional con cálculos automáticos y reportes.",
    challenge: "Prestamistas y pequeñas financieras gestionaban préstamos en Excel o papel, con errores frecuentes en cálculos de intereses y mora, sin reportes profesionales.",
    solution: "Aplicación Flutter de escritorio con Clean Architecture + DDD. Cálculo automático de cuotas (interés simple y compuesto/Sistema Francés), mora al 0.5% diario, múltiples cajas y reportes PDF/Excel exportables.",
    results: [
      { metric: "100%", label: "Cálculos precisos", value: 100, highlight: true },
      { metric: "2x", label: "Sistemas de amortización", value: 2 },
      { metric: "PDF", label: "Reportes exportables", value: 100 },
      { metric: "100%", label: "Sin internet requerido", value: 100 },
    ],
    tech: ["Flutter", "SQLite", "Riverpod", "Clean Architecture"],
    color: "bg-[#e6e8ea]",
    accentColor: "bg-[#4F46E5]",
    status: "desarrollo",
    imageType: "screenshot",
    keywords: ["gestión préstamos", "financiera", "cálculo intereses", "cooperativa ahorro", "app prestamistas"],
    ...projectImages["sistema-prestamos"],
  },
  {
    slug: "adminapp-crm",
    tag: "FinTech",
    sector: "FinTech & Gestión PYME",
    sectorIndex: 3,
    client: "AdminApp",
    title: "CRM Simple para PYMES",
    summary: "App de escritorio nativa (Windows) con inventario, libro diario, control de personal y asistencia. Offline-first.",
    pitch: "Tu negocio en una sola ventana. Inventario, finanzas y personal sin internet, sin servidores, sin complicaciones.",
    challenge: "Las PYMES no tienen presupuesto para ERPs costosos y muchas carecen de internet confiable, pero necesitan un sistema profesional para gestionar su operación.",
    solution: "Aplicación nativa con Tauri (Rust) + React + Arquitectura Hexagonal. Inventario con semáforo de stock, libro diario, directorio de personal, control de asistencia y exportación a PDF/Excel. Instalador .msi nativo de Windows.",
    results: [
      { metric: "100%", label: "Offline nativo", value: 100, highlight: true },
      { metric: "5", label: "Módulos integrados", value: 5 },
      { metric: "1", label: "Instalador .msi", value: 1 },
      { metric: "$0", label: "Costo en servidores", value: 100 },
    ],
    tech: ["Tauri", "React", "Rust", "SQLite", "TypeScript"],
    color: "bg-[#dae2ff]",
    accentColor: "bg-[#1E3A8A]",
    status: "completo",
    imageType: "screenshot",
    keywords: ["CRM para PYMES", "gestión empresarial", "inventario", "control asistencia", "software offline"],
    ...projectImages["adminapp-crm"],
  },
  {
    slug: "smartpark",
    tag: "Infraestructura",
    sector: "Infraestructura Inteligente",
    sectorIndex: 4,
    client: "SmartPark",
    title: "Estacionamiento Inteligente",
    summary: "Sistema de reserva de estacionamientos con mapa interactivo, bots Telegram/WhatsApp y control de acceso por placa.",
    pitch: "Olvídate del caos de estacionamiento. Reserva tu lugar desde el celular y llega con espacio garantizado.",
    challenge: "Universidades y corporativos sufrían caos vehicular en horas pico, pérdida de tiempo buscando estacionamiento y asignación ineficiente de espacios.",
    solution: "Plataforma con FastAPI + React + PostgreSQL. Mapa interactivo 2D en tiempo real, reserva vía Telegram/WhatsApp, control de acceso por reconocimiento de placa y NFC, y panel administrativo con estadísticas de ocupación.",
    results: [
      { metric: "100%", label: "Ocupación en tiempo real", value: 100, highlight: true },
      { metric: "Bot", label: "Reserva vía chat automatizada", value: 100 },
      { metric: "Mapa", label: "Interactivo 2D en vivo", value: 100 },
      { metric: "NFC", label: "Control de acceso", value: 100 },
    ],
    tech: ["FastAPI", "React", "PostgreSQL", "Redis", "Telegram Bot"],
    color: "bg-[#f5daf4]",
    accentColor: "bg-[#10B981]",
    status: "desarrollo",
    imageType: "screenshot",
    keywords: ["estacionamiento inteligente", "reserva parqueo", "smart parking", "control acceso", "gestión estacionamiento"],
    ...projectImages["smartpark"],
  },
  {
    slug: "memorial-qr",
    tag: "Infraestructura",
    sector: "Infraestructura Inteligente",
    sectorIndex: 4,
    client: "Memorial QR",
    title: "Homenaje Digital con QR",
    summary: "Biografías digitales accesibles mediante QR en lápidas. Fotos, historia y recuerdos al alcance de un escaneo.",
    pitch: "Convierte una lápida en un homenaje vivo. La historia de tus seres queridos, accesible con un QR desde cualquier lugar del mundo.",
    challenge: "Familias querían compartir la historia completa de sus seres queridos pero el espacio físico en lápidas es limitado y los familiares lejanos no pueden visitar el cementerio.",
    solution: "Plataforma web con React + Firebase. Cada difunto tiene un QR único que lleva a su biografía digital personalizable con fotos, videos y texto. Gestión multirol para administradores del cementerio y familiares.",
    results: [
      { metric: "QR", label: "Por lápida digital", value: 100, highlight: true },
      { metric: "∞", label: "Fotos y videos ilimitados", value: 100 },
      { metric: "Cloud", label: "Sin límites físicos", value: 100 },
      { metric: "Global", label: "Acceso desde cualquier país", value: 100 },
    ],
    tech: ["React", "Firebase", "Framer Motion", "Tailwind CSS"],
    color: "bg-[#e6e8ea]",
    accentColor: "bg-[#5B8C5A]",
    status: "completo",
    imageType: "screenshot",
    keywords: ["memorial digital", "QR para lápidas", "homenaje virtual", "biografía digital", "cementerio digital"],
    ...projectImages["memorial-qr"],
  },
].filter((c) => c.status !== "concepto") as CaseStudy[];
