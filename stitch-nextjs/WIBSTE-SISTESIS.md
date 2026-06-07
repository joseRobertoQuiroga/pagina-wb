# Wibsite — Síntesis Completa del Sitio Web

> Documento generado para ser usado como contexto por una IA para proponer un nuevo layout.
> Fecha: 2026-06-06 | Proyecto: Next.js 16.2.3 + Tailwind CSS + Firebase Hosting

---

## 1. IDENTIDAD DE MARCA

### 1.1 Propósito
Wibsite es un estudio de ingeniería de software boliviano que muestra su portafolio de **8 productos tecnológicos en 5 sectores**. El sitio debe:
- **Generar confianza** en clientes potenciales (PYMES, retail, fintechs)
- **Demostrar capacidad técnica** sin abrumar
- **Convertir visitantes en leads** vía consulta gratuita
- **Comunicar**: "Somos locales, pero hacemos software de clase mundial"

### 1.2 Tono de Voz
- Técnico pero accesible
- Directo, sin jerga corporativa vacía
- Orgullosamente boliviano ("Hecho en Santa Cruz · Bolivia")
- Enfocado en resultados: "Optimizamos tu operación con software de clase mundial"

### 1.3 Brand Colors
- **Primary (accent):** `#2563EB` (azul)
- **Background:** `#FAFAFA`
- **Foreground:** `#09090B`
- **Muted:** `#F4F4F5`
- **Border:** `#E4E4E7`
- **Secondary text:** `#71717A`
- **Accent light:** `#EFF6FF`
- **Accent dark:** `#1D4ED8`
- **Success:** `#059669` (emerald)
- **Warning:** `#D97706` (amber)

### 1.4 Logo
Archivo: `/logowibsite-removebg-preview.png` (PNG transparente, sin fondo blanco)

---

## 2. ARQUITECTURA TÉCNICA

### 2.1 Stack
| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 16.2.3 (App Router) |
| Estilos | Tailwind CSS v4 |
| Animaciones | Framer Motion |
| Charts | Recharts |
| Formulario | EmailJS (dinámico) |
| Fuentes | Archivo + Space Grotesk (Google Fonts) |
| Iconos | Lucide React |
| Build | `output: "export"` (Static HTML) |
| Hosting | Firebase Hosting |
| Dominio | wibsite-webs.web.app |

### 2.2 Routing
```
/                     → HomePage (landing page, 1 sola página con 11 secciones)
/casos                → CasosPage (listado de todos los proyectos)
/casos/[slug]         → CaseDetail (detalle de un proyecto específico)
/servicios            → ServiciosPage (listado de todos los servicios)
/servicios/[slug]     → ServiceDetail (detalle de un servicio específico)
/contacto             → ContactoPage (formulario de contacto + información)
```

### 2.3 Layout Global (`app/layout.tsx`)
- Meta tags: charset utf-8, viewport responsive (max-scale 5, user-scalable yes)
- Fonts: Archivo (headings) + Space Grotesk (body)
- Favicon: `/logowibsite-removebg-preview.png`
- OG Image: `/logowibsite-removebg-preview.png`
- Theme color: `#FAFAFA`
- No `PresentationProvider` (eliminado)

### 2.4 Configuración de Build
```json
// next.config.ts
{
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  distDir: "out"
}
```

---

## 3. COMPONENTES COMPARTIDOS

### 3.1 Navbar (`components/Navbar.tsx`)
- **Posición:** Fixed top, z-50
- **Fondo:** `bg-transparent` cuando scrolleado, sin glass ni blur
- **Logo:** `<Image src="/logowibsite-removebg-preview.png" />` en móvil, + texto "Wibsite" en desktop
- **Links:** Inicio, Casos, Servicios, Contacto
- **CTA:** "Consulta Gratis" → `/contacto`
- **Mobile:** Menú hamburguesa con overlay
- **Altura:** ~72px

### 3.2 Footer (`components/Footer.tsx`)
- **Logo:** `/logowibsite-removebg-preview.png` con `brightness-0 invert` (blanco sobre fondo oscuro)
- **Secciones:** Productos (grid de 8 slugs), Servicios, Contacto
- **Info:** "Hecho en Santa Cruz · Bolivia", email, WhatsApp
- **Fondo oscuro**

### 3.3 ScrollProgress (`components/scroll-progress.tsx`)
- Barra horizontal fija en `top-0`, `h-0.5`, color accent
- Ancho = % de scroll de la página
- `z-50`, `pointer-events-none`

### 3.4 MotionReveal (`components/motion-reveal.tsx`)
- Envuelve hijos con fade-up animation al hacer scroll
- Props: `delay`, `className`, `as` ("div" | "section"), `id`
- Usa `whileInView` con `viewport: { once: true, margin: "-60px" }`

### 3.5 MotionStagger
- Container que anima hijos secuencialmente
- Stagger: 0.04s entre hijos, delay configurable

### 3.6 TestimonialCard (`components/testimonial-card.tsx`)
- Muestra: rating (estrellas), quote, avatar inicial, autor, rol, empresa
- Variante: `TestimonialCardSimple` (para fondos oscuros)

### 3.7 ResultsChart (`components/results-chart.tsx`)
- Usa Recharts (BarChart vertical)
- Layout: cards con métricas (top 4) + barra vertical
- Si no hay valores numéricos: solo grid de métricas
- Colores: `#2563EB` (accent), `#7C3AED` (highlight)

### 3.8 AnimatedButton (`components/animated-button.tsx`)
- Variantes: primary, secondary, ghost
- Soporta Link y button
- Scale hover/tap animations con spring

---

## 4. PÁGINA PRINCIPAL — HomePage (`app/page.tsx`)

### 4.1 Estructura General
- **Single-page scroll** con 11 secciones
- `scroll-snap-type: y mandatory` en html
- Cada sección: `scroll-snap-align: start`
- `min-h-[100dvh]` cada sección (ocupa viewport completo)
- Layout vertical, navegación por scroll snap + SectionNav lateral

### 4.2 Secciones en Orden

| # | Sección | ID | Propósito Principal |
|---|---------|----|-------------------|
| 1 | **Hero** | `hero` | Primera impresión, stats, CTA principal |
| 2 | **Sectores** | `sectores` | 5 cards de sector, filtrables |
| 3 | **Proyectos** | `proyectos` | Grid de proyectos filtrado por sector |
| 4 | **Por qué Wibsite** | `porque-wibsite` | Value props + infografías |
| 5 | **Pilares** | `pilares` | 3 pilares tecnológicos |
| 6 | **Capacidades** | `capacidades` | 6 capacidades técnicas |
| 7 | **Resultados** | `resultados` | Chart + infografía flujo |
| 8 | **Métricas Clave** | `metricas` | 4 indicadores numéricos |
| 9 | **Testimonios** | `testimonios` | 3 testimonios de clientes |
| 10 | **Clientes** | `clientes` | 8 logos de clientes |
| 11 | **CTA Final** | `cta-final` | Conversión a consulta |

### 4.3 Sección Hero
```
┌─────────────────────────────────────────────────┐
│ [Navbar fixed top]                               │
│                                                   │
│   Carrusel automático (fondo, 4 slides)          │
│                                                    │
│   [Badge] Ingeniería de Software · Bolivia        │
│   H1: 8 productos, 5 sectores.                    │
│   P: 8 proyectos tecnológicos...                  │
│                                                    │
│   [Ver Proyectos →]  [Ver Sectores ↓]             │
│                                                    │
│                ┌──────────┬──────────┐            │
│                │8         │5         │            │
│                │Proyectos │Sectores  │            │
│                ├──────────┼──────────┤            │
│                │100%      │Hecho en  │            │
│                │Software  │Santa Cruz│            │
│                │propio    │· Bolivia │            │
│                └──────────┴──────────┘            │
│   [Equipo local, impacto global]                  │
└─────────────────────────────────────────────────┘
```

### 4.4 Sección Sectores
```
┌─────────────────────────────────────────────────┐
│  Áreas de Solución                                │
│  H2: 5 sectores, un solo propósito                │
│                                                    │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐   │
│  │Retail│ │Autom.│ │Entre.│ │FinT. │ │Infra.│   │
│  │Icon  │ │Icon  │ │Icon  │ │Icon  │ │Icon  │   │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘   │
│                                                    │
│  Click en sector → filtra proyectos abajo         │
└─────────────────────────────────────────────────┘
```

### 4.5 Sección Proyectos
```
┌─────────────────────────────────────────────────┐
│  H2: Proyectos (o [Sector] si filtrado)          │
│                                                    │
│  ┌──────────────┐ ┌──────────────┐ ┌────────────┐│
│  │[IMG 16:10]   │ │[IMG 16:10]   │ │[IMG 16:10] ││
│  │Badge estado  │ │Badge estado  │ │Badge estado ││
│  │Tag · Título  │ │Tag · Título  │ │Tag · Título ││
│  │Summary       │ │Summary       │ │Summary      ││
│  │Ver más →     │ │Ver más →     │ │Ver más →    ││
│  └──────────────┘ └──────────────┘ └────────────┘│
│                                                    │
│  (Link → /casos/[slug])                           │
└─────────────────────────────────────────────────┘
```

### 4.6 Sección Por qué Wibsite
```
┌─────────────────────────────────────────────────┐
│  H2: ¿Por qué Wibsite?                            │
│                                                    │
│  ┌─────────────────┐ ┌────────────────────────┐  │
│  │Proceso de       │ │Arquitectura Hexagonal   │  │
│  │Transformación   │ │Optimización de Recursos │  │
│  │Digital          │ │Seguridad desde el       │  │
│  │[Infografía]     │ │Diseño                   │  │
│  └─────────────────┘ └────────────────────────┘  │
│                                                    │
│  [Infografía Flujo Problema → Solución → Resultado]│
└─────────────────────────────────────────────────┘
```

### 4.7 Flujo de Datos HomePage
```
Data Flow:
  cases-data.ts ──────┬──→ filteredCases (filtro por sector)
                       │
  testimonials-data ───┤──→ TestimonialCard
                       │
  trustMetrics ────────┤──→ Métricas Clave
                       │
  clientLogos ─────────┘──→ Grid de Clientes

State:
  activeSection ← IntersectionObserver → SectionNav highlight
  activeSector ← click en sector → filtra proyectos
  visibleBackToTop ← scroll > 100vh
  stickyCTA ← scroll > 200vh
```

### 4.8 Navegación Lateral (SectionNav)
```
[Desktop only, fixed left]
  Inicio        ○
  Sectores      ● (active)
  Proyectos     ○
  Por qué W.    ○
  Pilares       ○
  Capacidades   ○
  Resultados    ○
  Métricas      ○
  Testimonios   ○
  Clientes      ○
  Contacto      ○
```

---

## 5. PÁGINA DE CASOS — CasosPage (`app/casos/page.tsx`)

### 5.1 Estructura
- Hero con badge, título, descripción, background image
- Sector filter tabs (5 sectores + "Todos")
- Grid de proyectos filtrados por sector
- Capacidades técnicas (6 cards)
- FAQ (4 preguntas)
- CTA final

### 5.2 Flujo
```
URL: /casos
State: activeSector (filtro)
↓
Filtra cases por sectorIndex
↓
Renderiza grid de cards con hero image, badge, tag, title, summary
↓
Click → /casos/[slug]
```

---

## 6. DETALLE DE CASO — CaseDetail (`app/casos/[slug]/CaseDetail.tsx`)

### 6.1 Secciones
1. **Hero** — Imagen de fondo, pitch, métricas clave, CTA
2. **Valor** — 4 cards de propuesta de valor con imágenes
3. **Desafío & Solución** — Split view numerado (lado a lado)
4. **Resultados** — Chart + testimonios relacionados
5. **Galería** — Grid de screenshots del producto
6. **Estado** — Badge de estado + CTA a contacto
7. **Arquitectura** — Diagrama + tech stack + keywords
8. **CTA** — "¿Listo para...?"
9. **Siguiente** — Navegación al siguiente caso

### 6.2 Datos
```typescript
type CaseStudy = {
  slug, tag, sector, sectorIndex, client, title, summary,
  pitch, challenge, solution,
  results: MetricItem[],
  tech: string[],
  color, accentColor,
  status: "completo" | "produccion" | "desarrollo" | "concepto",
  imageType: "screenshot" | "icon",
  keywords: string[],
  hero, feature, banner, summaryImage: string
};
```

### 6.3 Estados de Proyecto
| Estado | Color Badge | Significado |
|--------|-----------|------------|
| Completo | Emerald | Entregado y funcionando |
| En producción | Blue | Activo en cliente |
| En desarrollo | Amber | En construcción |
| En concepto | Purple | Idea validada |

---

## 7. PÁGINA DE SERVICIOS — ServiciosPage (`app/servicios/page.tsx`)

### 7.1 Estructura
- Hero con badge, título, background
- Grid de servicios (tarjetas)
- Capacidades técnicas (6 cards, igual que CasosPage)
- FAQ (4 preguntas)
- CTA

### 7.2 Diferencia con CasosPage
- Misma estructura pero enfocada en "servicios" no "productos"
- Mismas capacidades técnicas y FAQ
- Hero diferente

---

## 8. DETALLE DE SERVICIO — ServiceDetail

### 8.1 Igual estructura que CaseDetail
- Hero, Valor, Desafío & Solución, Resultados, Galería, Estado, Arquitectura, CTA, Siguiente
- Cambia: breadcrumb "Servicios" vs "Casos", navegación "Siguiente Servicio"

---

## 9. PÁGINA DE CONTACTO — ContactoPage (`app/contacto/page.tsx`)

### 9.1 Estructura
- **Hero** — Imagen de fondo + overlay + título + 3 contact cards (Email, WhatsApp, Ubicación)
- **Formulario** — Nombre, Email, Teléfono, Servicio (selector de chips), Mensaje
- **Sidebar** — "¿Qué incluye la consulta?" (5 items), trust badges (satisfacción, clientes, tiempo respuesta), testimonial, WhatsApp CTA
- **BackToTop** button

### 9.2 Envío de Formulario
- EmailJS (carga dinámica con `await import`)
- Simula envío si no hay credenciales configuradas
- Estados: idle → loading → sent | error
- Error: muestra alerta con retry + fallback a WhatsApp
- Success: pantalla de confirmación con "Enviar otro" y "Volver al inicio"

### 9.3 Datos de Contacto
```
Email: joserobertoquirogasalvador@gmail.com
WhatsApp: +591 75488354
Ubicación: Santa Cruz, Bolivia · Remoto Global
```

---

## 10. DATOS — Capa de Datos

### 10.1 `lib/cases-data.ts` — 8 Casos + 5 Sectores
- **Sectores**: Retail, Automatización, Entretenimiento, FinTech, Infraestructura
- **Casos**: `kiosco-escaner-qr`, `leadflow-pro`, `omnipresence-suite`, `rockola-virtual`, `sistema-prestamos`, `adminapp-crm`, `smartpark`, `memorial-qr` (+ `moment` filtrado por status "concepto")

### 10.2 `lib/testimonials-data.ts` — 5 Testimonios
- Cada uno vinculado a un `productSlug`
- Rating: 4 o 5 estrellas
- Trust metrics: satisfaction 98%, activeClients 10, responseTime 24h, projectsDelivered 8

### 10.3 `lib/image-registry.ts` — 18+ Imágenes
- Logos de producto (8, con fondo removido)
- Diagramas de arquitectura (8, con fondo removido)
- Screenshots (35+)
- Heroes de página: contacto, servicios, casos
- Infografías: proceso transformación digital, flujo problema→solución→resultado

### 10.4 `lib/image-data.ts` — ProjectImages por slug
- hero, feature, banner, summaryImage (paths a `/imagenes/`)

### 10.5 `lib/product-images.ts` — Galerías de Producto
- hero, banner, feature (arrays de strings), gallery (array de strings)
- 8 productos con imágenes reales, 1 ("moment") con placeholders

---

## 11. INTERACCIONES Y COMPORTAMIENTO

### 11.1 Scroll Snap
```css
html {
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
}
.scroll-snap-align-start {
  scroll-snap-align: start;
}
```
Cada sección "encaja" al scrollear. Mobile y desktop.

### 11.2 SectionNav (Desktop Only, >1024px)
- Fixed left, `top-1/2 -translate-y-1/2`
- Puntos indican sección activa (escala 1.25x)
- Labels aparecen en hover (opacity 0 → 60%)
- Click: `scrollIntoView({ behavior: "smooth" })`

### 11.3 HeroBackground (Carrusel)
- 4 slides rotan cada 5s
- AnimatePresence para transición crossfade (0.8s)
- Dot indicators abajo a la derecha
- Colores de fondo rotan: `#dae2ff`, `#f5daf4`, `#e6e8ea`, `#dae2ff`

### 11.4 AnimatedCounter
- IntersectionObserver trigger (threshold 0.3)
- Anima de 0 → target con cubic ease-out
- Elemento con `target: 0` muestra texto estático "Hecho en Santa Cruz"

### 11.5 StickyCTA
- Aparece cuando scroll > 200vh
- Slide up animation (y: 100 → 0)
- Fixed bottom, z-30
- Contenido: "¿Un proyecto?" + "Consulta gratuita de 30 min" + botón

### 11.6 BackToTop
- Aparece cuando scroll > 100vh
- Fixed bottom-28 right-6, z-40
- ChevronUp icon

### 11.7 Filtro por Sector
- Click en sector → `activeSector = id`
- `filteredCases` filtra por `sectorIndex`
- Sección Proyectos cambia título al sector seleccionado
- Segundo click en mismo sector → desfiltra

---

## 12. FLUJO DE USUARIO

### 12.1 Flujo Principal (Conversión)
```
Landing Page
│
├── Scroll vertical (snap sections)
│   ├── Hero → Ver Proyectos → /casos
│   ├── Sectores → click → filtra Proyectos
│   ├── Proyectos → click card → /casos/[slug]
│   ├── CTA Final → Agendar Consulta → /contacto
│   └── Sticky CTA → Consulta Gratis → /contacto
│
├── /casos
│   ├── Filtro por sector → grid filtrado
│   ├── Click card → /casos/[slug]
│   └── CTA → /contacto
│
├── /casos/[slug]
│   ├── Hero → métricas → CTA
│   ├── Desafío → Solución → Resultados
│   ├── Galería → screenshots
│   ├── Arquitectura → diagrama + tech stack
│   ├── Siguiente caso → /casos/[next]
│   └── CTA → /contacto
│
└── /contacto
    ├── Hero → info de contacto
    ├── Formulario → completar → enviar
    │   ├── Éxito → pantalla de confirmación
    │   └── Error → retry + WhatsApp fallback
    └── Sidebar → trust signals
```

### 12.2 Flujo de Navegación Global
```
Navbar (fixed top):
  [Logo]  Wibsite | Inicio | Casos | Servicios | Contacto | [Consulta Gratis]

Footer:
  [Logo]  Wibsite
  Productos: KioscoQR | LeadFlow | OmniPresence | Rockola | LoanManager | AdminApp | SmartPark | MemorialQR
  Servicios: Retail | Automatización | Entretenimiento | FinTech | Infraestructura
  Contacto: Email | WhatsApp | Ubicación
```

---

## 13. DISEÑO RESPONSIVE

### 13.1 Breakpoints
| Breakpoint | Width | Layout Changes |
|-----------|-------|---------------|
| Mobile | < 640px | 1 columna, SectionNav oculto, hamburger menu |
| Tablet | 640-1023px | 2 columnas grids |
| Desktop | ≥ 1024px | SectionNav visible, 3-5 columnas |

### 13.2 Mobile-specific (375px)
- Navbar: logo solo (sin texto), hamburger menu
- Hero: H1 font-size clamp, stats 2-columnas
- Sectores: scroll horizontal o 1 columna
- Proyectos: 1 columna, cards full-width
- Métricas: grid 2 columnas
- Testimonios: 1 columna
- Contacto: 1 columna, sidebar abajo
- BackToTop: bottom-28 right-4
- StickyCTA: bottom-0 (full-width)

### 13.3 Fluid Typography (Tailwind theme)
```css
.text-fluid-hero   /* H1 — clamp(2rem, 8vw, 4.5rem) */
.text-fluid-h1     /* Section titles */
.text-fluid-h1-lg  /* Larger section titles */
.text-fluid-h2     /* Subsection titles */
.text-fluid-body   /* Paragraphs */
.text-fluid-metric /* Big numbers (stats) */
.text-fluid-sm     /* Small text */
```

---

## 14. PATRONES DE DISEÑO ACTUALES

### 14.1 Cards
- **Background:** white (`bg-white`)
- **Border radius:** `rounded-2xl` (16px)
- **Padding:** `p-6` a `p-10`
- **Sombra:** `atmospheric-shadow` o `shadow-lg`
- **Hover:** `scale-[1.02]` o `hover:shadow-lg`
- **Icon container:** `w-12 h-12 rounded-xl bg-accent-light`

### 14.2 Section Headers
- Badge opcional: `rounded-full bg-muted text-xs uppercase tracking-widest`
- H2: `text-fluid-h1 font-extrabold tracking-tight`
- Descripción: `text-fluid-body text-secondary max-w-xl mx-auto`

### 14.3 Botones
| Variant | Estilo |
|---------|--------|
| Primary | `bg-accent text-white rounded-xl font-bold` |
| Secondary | `bg-white text-accent border border-border rounded-xl font-bold` |
| Ghost | `text-accent font-bold hover:underline` |
| CTA Hero | `bg-accent text-white px-8 py-4 rounded-xl font-bold shadow-xl` |

### 14.4 Secciones (Patrón General)
```tsx
<section id="ID" className="scroll-snap-align-start min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-20 BG">
  <div className="w-full max-w-7xl mx-auto">
    <MotionReveal className="text-center mb-12">
      <span className="...badge...">TAG</span>
      <h2 className="...">TÍTULO</h2>
      <p className="...">DESCRIPCIÓN</p>
    </MotionReveal>
    <MotionStagger>
      // Contenido en grid
    </MotionStagger>
  </div>
</section>
```

### 14.5 Alternancia de Backgrounds
`bg-background` (#FAFAFA) ↔ `bg-muted` (#F4F4F5) entre secciones adyacentes.

---

## 15. PROBLEMAS CONOCIDOS DEL LAYOUT ACTUAL

### 15.1 Estructurales
1. **11 secciones en 1 página** → demasiado contenido vertical, el usuario se pierde
2. **Scroll-snap mandatory** → lucha contra el scroll natural del usuario
3. **SectionNav solo desktop** → mobile no tiene navegación de sección
4. **Sección "Por qué Wibsite" con min-h removido** → inconsistencia visual
5. **Métricas y Resultados separados** → podrían unificarse
6. **Clientes sin logos reales** → solo textos placeholder

### 15.2 UI/UX
1. **Navbar transparente** → texto puede perder contraste con fondos claros
2. **Sticky CTA** → compite con BackToTop (ambos fixed bottom)
3. **Hero carrusel** → solo cambia color de fondo, las imágenes reales no se muestran
4. **Proyectos: 8 cards en 1 sección** → mucho scroll vertical
5. **Testimonios: solo 3 de 5** → slice arbitrario
6. **Galería de imágenes** usa `.webp` con nombres largos encodeados

### 15.3 Performance
1. Framer Motion en cada sección → muchas animaciones simultáneas
2. 35+ screenshots precargados → peso de imagen
3. Sin lazy loading en algunas imágenes

---

## 16. OBJETIVOS DE NEGOCIO

### 16.1 Primarios
1. **Generar leads** → formulario de contacto + WhatsApp
2. **Mostrar portafolio** → 8 proyectos con detalle técnico
3. **Generar confianza** → testimonios, métricas, clientes
4. **Demostrar expertise** → arquitectura hexagonal, IA, DevOps

### 16.2 Secundarios
1. **Posicionar "Hecho en Bolivia"** como diferenciador
2. **Educar al cliente** sobre proceso de transformación digital
3. **Mostrar versatilidad** → 5 sectores diferentes
4. **Vender consultas** → servicio gratuito de 30 min

### 16.3 KPIs (Implícitos)
- Tasa de conversión → /contacto
- Tiempo en página (ideal: >3min en landing)
- Profundidad de scroll (ideal: >70% de la página)
- Click-through a casos de estudio

---

## 17. CONSIDERACIONES PARA NUEVO LAYOUT

### 17.1 Lo que Funciona (Preservar)
- Alternancia de fondos claros/oscuros entre secciones
- MotionReveal para entrada suave de elementos
- Testimonios con rating visual
- Badge de estado en proyectos
- Filtro por sector (reduce cognitive load)
- SectionNav lateral (útil en desktop)
- Hero con stats y CTA claros

### 17.2 Lo que Podría Mejorar
- **Reducir secciones** → agrupar contenido relacionado
- **Hero más visual** → mostrar productos reales, no solo colores
- **Navegación mobile** → sección actual indicada
- **Unificar métricas** → ResultsChart + Métricas Clave juntos
- **Layout de detalle** → hero más compacto, menos scroll
- **Galería interactiva** → lightbox o modal para screenshots
- **FAQ integrado** → en lugar de página separada
- **Sticky CTA más sutil** → no compite con contenido

### 17.3 Ideas para Explorar (IA)
- Layout tipo "dashboard"/"presentación" con tarjetas expandibles
- Hero con mockups de productos rotando (3D o carrusel de imágenes)
- Sección "Proceso" visual interactivo (timeline horizontal)
- Grid de casos tipo "Pinterest" (masonry) con filtros
- Sidebar "flotante" de navegación en tablets
- Modo oscuro toggle
- Animación de "flujo" entre problema → solución → resultado
- Landing más corta (< 5 secciones) con enlaces profundos a detalle
- Hero con video demo del producto estrella

---

## 18. IMÁGENES Y ASSETS

### 18.1 Logos de Producto (en `public/imagenes/`)
```
5.1_KioscoQR_Pro___Logo-removebg-preview.png
5.2_Memorial_QR___Logo-removebg-preview.png
5.3_RockolaVirtual___Logo-removebg-preview.png
5.4_LeadFlow_Pro___Logo-removebg-preview.png
5.5_LoanManager___Logo-removebg-preview.png
5.6_AdminApp_CRM___Logo-removebg-preview.png
5.7_SmartPark___Logo-removebg-preview.png
5.8_OmniPresence_Suite___Logo-removebg-preview.png
```

### 18.2 Diagramas de Arquitectura
```
2.1_KIOSCOQR_PRO___Arquitectura_Hexagonal-removebg-preview.png
2.2_LEADFLOW_PRO___Arquitectura_Hexagonal-removebg-preview.png
2.3_OMNIPRESENCE_SUITE___Arquitectura_Híbrida_IA-removebg-preview.png
2.4_ROCKOLAVIRTUAL___Arquitectura_Hexagonal-removebg-preview.png
2.5 LOANMANAGER — Arquitectura Hexagonal.webp
2.6_ADMINAPP_CRM___Arquitectura_Hexagonal-removebg-preview.png
2.7_SMARTPARK___Arquitectura_Hexagonal-removebg-preview.png
2.8_MEMORIAL_QR___Arquitectura_Hexagonal-removebg-preview.png
```

### 18.3 Infografías
```
3.1_Proceso_de_Transformación_Digital___3_Pasos-removebg-preview.png
3.2_Flujo_Problema___Solución___Resultado-removebg-preview.png
```

### 18.4 Heroes de Página
```
4.1 Hero — Contacto.webp
4.2 Hero — Servicios.webp
4.3 Hero — Casos de Éxito.webp
```

### 18.5 Hero Images de Producto
```
hero-shot-kiosko.webp, pipelne-leadsflowpro.webp,
dashboard-multicanal-omniemprese.webp, hero-shot-rockolavirtual.webp,
appescritorio-loanmanager.webp, hero-shot-dasboardlaptop-adminapp.webp,
heroshot-mapainteractivo-smartpark.webp, hero-shot-memorialqr.webp
```

### 18.6 Screenshots (35+)
Nombres como `[Kiosco-01] Panel Admin — Dashboard.webp`,
`[LeadFlow-01] Dashboard Principal — KPIs.webp`, etc.

---

## 19. ARCHIVOS CLAVE DEL PROYECTO

| Archivo | Propósito | Líneas |
|---------|-----------|--------|
| `app/page.tsx` | Landing page principal | 664 |
| `app/contacto/page.tsx` | Página de contacto + formulario | 360 |
| `app/casos/page.tsx` | Listado de proyectos | 221 |
| `app/servicios/page.tsx` | Listado de servicios | 315 |
| `app/casos/[slug]/CaseDetail.tsx` | Detalle de caso | 540 |
| `app/servicios/[slug]/ServiceDetail.tsx` | Detalle de servicio | 529 |
| `app/layout.tsx` | Layout global (head, fonts, metadata) | 61 |
| `app/globals.css` | Estilos globales + scroll-snap | 159 |
| `components/Navbar.tsx` | Navegación principal | ~80 |
| `components/Footer.tsx` | Footer con sitemap | ~80 |
| `lib/cases-data.ts` | 8 casos de estudio + 5 sectores | 269 |
| `lib/testimonials-data.ts` | 5 testimonios + trust metrics | 75 |
| `lib/image-registry.ts` | Registro de todas las imágenes | 114 |
| `lib/image-data.ts` | ProjectImages por slug | 63 |
| `lib/product-images.ts` | Galerías de screenshots | 128 |
| `lib/animations.ts` | Variants de Framer Motion | 43 |
| `components/motion-reveal.tsx` | Animaciones de scroll | 56 |
| `components/results-chart.tsx` | Gráfico Recharts | 78 |
| `components/testimonial-card.tsx` | Card de testimonio | 59 |

---

## 20. COMANDOS ÚTILES

```bash
# Development
npm run dev

# Build estático
npm run build

# Deploy a Firebase
firebase deploy --only hosting

# Preview local del build
npx serve out
```

---

*Fin del documento de síntesis. Listo para pasar como contexto a una IA generadora de layouts.*
