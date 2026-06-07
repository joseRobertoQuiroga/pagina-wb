# Objetivo 6: UX Móvil y Accesibilidad

## Problema
La versión móvil oculta información clave, los tiempos de carga no tienen feedback visual, y la accesibilidad es mínima.

---

## 6.1 Stats Visibles en Móvil (Home)

### Estado actual
```tsx
<MotionReveal delay={0.25} className="hidden lg:flex flex-col gap-4">
  {/* Stats panel — solo visible en lg+ */}
</MotionReveal>
```

### Solución
```tsx
// Mostrar stats siempre, pero adaptar layout:
<MotionReveal delay={0.25} className="flex flex-col gap-4">
  {/* Ahora visible en todos los tamaños */}
</MotionReveal>
```

En móvil, reducir padding y usar grid 2x2 más compacto:
```tsx
// Responsive: grid 2x2 en móvil, 4 columnas en desktop
<div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
```

---

## 6.2 Skeleton Loaders para Imágenes

### Problema
Las imágenes usan `loading="lazy"` pero sin placeholder — el layout salta al cargar.

### Solución: Componente `ImageWithSkeleton`
```tsx
// components/image-with-skeleton.tsx
"use client";
import { useState } from "react";

export default function ImageWithSkeleton({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-muted ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-muted via-white/20 to-muted animate-shimmer" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
```

### CSS para shimmer
```css
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
.animate-shimmer {
  animation: shimmer 1.5s infinite;
}
```

---

## 6.3 Touch Feedback en Móvil

### Problema
Los botones tienen `hover:` effects que no funcionan en touch y no tienen `active:` states.

### Solución: Active states globales
```css
/* globals.css */
@media (hover: none) {
  button:active, a:active {
    transform: scale(0.97);
    transition: transform 0.1s;
  }
}
```

---

## 6.4 Accesibilidad: ARIA Labels y Roles

### Checklist de implementación

| Elemento | Atributo | Prioridad |
|----------|----------|-----------|
| Navbar links | `aria-current="page"` en enlace activo | Alta |
| Botones de filtro | `aria-pressed` para estado toggle | Alta |
| Imágenes decorativas | `alt=""` (vacío) | Alta |
| Acordeones (FAQ, capacidades) | `aria-expanded`, `aria-controls` | Alta |
| Sticky nav sections | `role="tablist"` y `role="tab"` | Media |
| Formulario | `aria-required`, `aria-invalid`, `aria-describedby` | Alta |
| Resultados de búsqueda | `aria-live="polite"` | Media |
| Modales (product gallery) | `role="dialog"`, `aria-modal="true"` | Alta |
| Skip to content | `a#skip-to-content` al inicio | Alta |

### Ejemplo concreto para acordeones
```tsx
<button
  onClick={() => setExpandedFaq(isOpen ? null : i)}
  aria-expanded={isOpen}
  aria-controls={`faq-panel-${i}`}
  id={`faq-trigger-${i}`}
>
  {item.q}
</button>
<div
  id={`faq-panel-${i}`}
  role="region"
  aria-labelledby={`faq-trigger-${i}`}
  hidden={!isOpen}
>
  {item.r}
</div>
```

---

## 6.5 Dark Mode

### Implementación con Tailwind
```ts
// tailwind.config.ts
export default {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",
        // ... variables CSS para dark mode
      }
    }
  }
};
```

### Variables CSS
```css
:root {
  --color-background: #FAFAFA;
  --color-foreground: #09090B;
  --color-secondary: #3F3F46;
  --color-border: #E4E4E7;
  --color-muted: #E8ECF0;
}

.dark {
  --color-background: #09090B;
  --color-foreground: #FAFAFA;
  --color-secondary: #A1A1AA;
  --color-border: #27272A;
  --color-muted: #18181B;
}
```

### Toggle en Navbar
```tsx
const [dark, setDark] = useState(false);
useEffect(() => {
  document.documentElement.classList.toggle("dark", dark);
}, [dark]);

<button onClick={() => setDark(!dark)} aria-label="Cambiar modo oscuro">
  {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
</button>
```

---

## 6.6 Skip to Content Link
```tsx
// En layout.tsx, después del body:
<a
  href="#main-content"
  className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:text-accent focus:p-4 focus:rounded-xl"
>
  Saltar al contenido principal
</a>
```

Luego agregar `id="main-content"` al div principal de cada página.

---

## Plan de Implementación

| Orden | Mejora | Archivos |
|-------|--------|----------|
| 1 | Stats visibles en móvil | `app/page.tsx` |
| 2 | Crear `ImageWithSkeleton` | `components/image-with-skeleton.tsx` |
| 3 | Agregar active states táctiles | `app/globals.css` |
| 4 | ARIA labels en acordeones y botones | `app/servicios/page.tsx`, `ServiceDetail.tsx` |
| 5 | Skip to content link | `app/layout.tsx` + todas las pages |
| 6 | Dark mode (opcional, post-MVP) | `tailwind.config.ts`, `globals.css`, `Navbar.tsx` |
