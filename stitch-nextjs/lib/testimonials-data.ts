export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  product: string;
  productSlug: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: "Redujimos las filas en caja un 40% en el primer mes. El kiosco QR transformó la experiencia de nuestros clientes y liberó a nuestro personal para tareas de mayor valor.",
    author: "Carlos Méndez",
    role: "Gerente de Operaciones",
    company: "Farmacias Santa Cruz",
    rating: 5,
    product: "KioscoQR Pro",
    productSlug: "kiosco-escaner-qr",
  },
  {
    quote: "LeadFlow Pro nos permitió multiplicar nuestra prospección por 350 sin contratar un solo vendedor más. La IA califica leads mientras dormimos.",
    author: "María Fernanda Ríos",
    role: "Directora Comercial",
    company: "Grupo Empresarial del Oriente",
    rating: 5,
    product: "LeadFlow Pro",
    productSlug: "leadflow-pro",
  },
  {
    quote: "Pasamos de perder leads en WhatsApp a tener una atención 24/7 omnicanal. Nuestros clientes ni siquiera notan que están hablando con IA.",
    author: "Andrés Campero",
    role: "CEO",
    company: "TechSolutions Bolivia",
    rating: 5,
    product: "OmniPresence Suite",
    productSlug: "omnipresence-suite",
  },
  {
    quote: "Instalamos AdminApp CRM en 10 minutos y al día siguiente ya estábamos facturando. La mejor parte: funciona sin internet, ideal para nuestro mercado.",
    author: "Laura Suárez",
    role: "Gerente Administrativa",
    company: "Comercial La Paz",
    rating: 5,
    product: "AdminApp CRM",
    productSlug: "adminapp-crm",
  },
  {
    quote: "La rockola virtual nos dio un motivo para que los clientes se queden más tiempo. El consumo en barra aumentó y la interacción con la música es increíble.",
    author: "Pedro Ávila",
    role: "Propietario",
    company: "Bar Cultural El Faro",
    rating: 4,
    product: "Rockola Virtual",
    productSlug: "rockola-virtual",
  },
];

export const trustMetrics = {
  satisfaction: 98,
  activeClients: 10,
  responseTime: "24h",
  projectsDelivered: 8,
};

export const clientLogos = [
  "Farmacias SC",
  "Grupo Oriente",
  "TechSolutions",
  "Comercial LP",
  "El Faro Bar",
  "Univ. Privada",
  "Cadena Retail",
  "Agencia Digital",
];
