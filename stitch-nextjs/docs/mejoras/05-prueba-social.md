# Objetivo 4: Prueba Social — Testimonios, Logos, Casos

## Problema
El sitio no tiene **ningún elemento de prueba social**: ni testimonios, ni logos de clientes, ni casos de éxito destacados, ni métricas de satisfacción.

---

## 4.1 Testimonios Ficticios (placeholder hasta tener reales)

### Dónde ponerlos
- **Home**: nueva sección entre Resultados y CTA
- **ServiceDetail**: en la sección de resultados
- **Contacto**: sidebar cerca del formulario
- **Casos**: como hover card sobre imágenes

### Formato de datos
```ts
// lib/testimonials-data.ts
export const testimonials = [
  {
    quote: "Redujimos las filas en caja un 40% en el primer mes. El kiosco QR transformó la experiencia de nuestros clientes.",
    author: "Carlos Méndez",
    role: "Gerente de Operaciones",
    company: "Farmacias Santa Cruz",
    avatar: "/testimonials/avatar-1.jpg", // placeholder: iniciales con color
    rating: 5,
    product: "KioscoQR Pro",
    productSlug: "kiosco-escaner-qr",
  },
  // ... más testimonios, uno por producto
];
```

### Componente de avatar con iniciales (placeholder)
```tsx
function AvatarPlaceholder({ name, className = "" }: { name: string; className?: string }) {
  const initial = name.charAt(0);
  const colors = ["bg-blue-100 text-blue-600", "bg-emerald-100 text-emerald-600", "bg-purple-100 text-purple-600"];
  const color = colors[name.length % colors.length];
  return (
    <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center font-bold text-sm ${className}`}>
      {initial}
    </div>
  );
}
```

### Implementación
```tsx
// components/testimonial-card.tsx
"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

type Props = {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  rating: number;
};

export default function TestimonialCard({ quote, author, role, company, avatar, rating }: Props) {
  return (
    <motion.div
      variants={motionItem}
      className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow"
    >
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <blockquote className="text-sm text-secondary leading-relaxed mb-6 italic">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="flex items-center gap-3">
        {avatar ? (
          <img src={avatar} alt={author} className="w-10 h-10 rounded-full object-cover" />
        ) : (
          <AvatarPlaceholder name={author} />
        )}
        <div>
          <div className="font-bold text-sm text-foreground">{author}</div>
          <div className="text-xs text-secondary">{role}, {company}</div>
        </div>
      </div>
    </motion.div>
  );
}
```

---

## 4.2 Logos de Clientes (Marcas Reales o Placeholder)

### Dónde ponerlos
- **Home**: carrusel de logos debajo del hero
- **Servicios**: entre filtros y resultados
- **Contacto**: encima del formulario

### Datos
```ts
export const clientLogos = [
  { name: "Farmacias Santa Cruz", slug: "farmacias-sc" },
  { name: "Universidad Privada", slug: "uni-privada" },
  { name: "Cadena Retail", slug: "retail-chain" },
  { name: "Agencia Digital", slug: "agencia-digital" },
  // placeholder — reemplazar con logos reales
];
```

### Componente carrusel
```tsx
function ClientLogos() {
  return (
    <div className="flex overflow-hidden mask-fade-edges">
      <MotionStagger className="flex gap-12 items-center py-8 animate-scroll">
        {clientLogos.map((client) => (
          <motion.div key={client.slug} variants={motionItem}>
            <div className="w-24 h-12 bg-muted rounded-xl flex items-center justify-center text-[8px] text-secondary font-bold uppercase tracking-widest">
              {client.name}
            </div>
          </motion.div>
        ))}
      </MotionStagger>
    </div>
  );
}
```

---

## 4.3 Contador de Satisfacción

### Dónde ponerlo
- **Home**: en la sección de resultados (junto a los charts)
- **Contacto**: como badge de confianza

```tsx
<div className="flex items-center gap-4 bg-white rounded-2xl p-6">
  <div className="text-center">
    <div className="text-3xl font-extrabold text-accent">98%</div>
    <div className="text-xs text-secondary">Satisfacción</div>
  </div>
  <div className="text-center">
    <div className="text-3xl font-extrabold text-accent">+10</div>
    <div className="text-xs text-secondary">Clientes activos</div>
  </div>
  <div className="text-center">
    <div className="text-3xl font-extrabold text-accent">24h</div>
    <div className="text-xs text-secondary">Respuesta promedio</div>
  </div>
</div>
```

---

## Plan de Implementación

| Orden | Elemento | Archivos |
|-------|----------|----------|
| 1 | Crear `lib/testimonials-data.ts` | Nuevo |
| 2 | Crear `components/testimonial-card.tsx` | Nuevo |
| 3 | Agregar testimonios a Home (sección nueva) | `app/page.tsx` |
| 4 | Agregar testimonios a ServiceDetail | `app/servicios/[slug]/ServiceDetail.tsx` |
| 5 | Agregar logos de clientes a Home y Servicios | `app/page.tsx`, `app/servicios/page.tsx` |
| 6 | Agregar badge de confianza en Contacto | `app/contacto/page.tsx` |
