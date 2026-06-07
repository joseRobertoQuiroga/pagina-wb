# Objetivo 5: Jerarquía Visual — Variedad de Formatos

## Problema
Todo el contenido tiene el **mismo formato**: títulos grandes + párrafos descriptivos. No hay variación que guíe la atención del usuario.

---

## 5.1 Sistema de Bloques de Contenido

### Taxonomía de formatos a usar

| Formato | Cuándo usar | Ejemplo de uso |
|---------|------------|----------------|
| 📝 Párrafo | Contexto general, descripciones cortas | Hero text |
| 💡 Highlight | Dato importante, estadística clave | "40% menos filas" |
| 📊 Chart | Datos comparativos, métricas | Resultados del proyecto |
| 🖼️ Imagen | Mostrar producto, UI, demo | Galería, hero |
| 📋 Lista | Características, pasos, beneficios | "Beneficios clave" |
| 💬 Blockquote | Testimonio, cita relevante | Opinión de cliente |
| 🔗 Card link | Navegación a detalle | Cards de proyectos |
| 🏷️ Badge | Estado, categoría, etiqueta | Status, tag |
| 📐 Diagrama | Flujo, arquitectura, proceso | "Cómo funciona" |
| 🎬 Video/GIF | Producto en acción, demo | Walkthrough |

---

## 5.2 Intercalar Formatos en Páginas Largas

### Ejemplo: ServiceDetail (estructura actual vs propuesta)

**Actual** (7 secciones de texto monótono):
```
Título → Párrafo → Párrafo → Galería → Lista → Tags → Lista → Lista → Números → CTA
```

**Propuesta** (ritmo visual variado):
```
┌─────────────────────────────────────┐
│ Título + Video loop de fondo        │ ← Hero visual
│ Resumen en 3 highlights numerados   │ ← Highlights
├─────────────────────────────────────┤
│ "El Problema" — diagrama animado    │ ← Diagrama
│ "La Solución" — screenshot anotada  │ ← Imagen + callouts
├─────────────────────────────────────┤
│ Galería + GIFs de funcionalidad     │ ← Visual puro
├─────────────────────────────────────┤
│ Planes en tabla comparativa         │ ← Tabla
│ "Cliente ideal" — 3 persona cards   │ ← Cards visuales
├─────────────────────────────────────┤
│ Stack tecnológico con logos reales  │ ← Logos
│ Resultados en chart interactivo     │ ← Chart
│ Testimonio de cliente               │ ← Blockquote
├─────────────────────────────────────┤
│ CTA con video de fondo              │ ← Video
└─────────────────────────────────────┘
```

---

## 5.3 Colores de Énfasis para Datos Clave

### Problema actual
La paleta es 95% gris (`#3F3F46`, `#E4E4E7`, `#FAFAFA`) + azul (`#2563EB`). No hay colores semánticos.

### Propuesta: Colores semánticos limitados

| Color | Uso | Hex |
|-------|-----|-----|
| Azul (existente) | Acciones, links, acentos | `#2563EB` |
| Esmeralda | Éxito, métricas positivas, completado | `#059669` |
| Ámbar | Advertencia, en desarrollo | `#D97706` |
| Violeta | Concepto, innovación | `#7C3AED` |
| Rosa | Destacados, features especiales | `#DB2777` |

### Ejemplo de implementación
```tsx
const metricColor = (value: number) => {
  if (value >= 80) return "text-emerald-600";
  if (value >= 40) return "text-amber-600";
  return "text-secondary";
};
```

---

## 5.4 Pirámide de Lectura (F-shaped Pattern)

### Regla para cada sección
```
1. Título visual (icono + texto grande)  → 1s de atención
2. Highlight/dato clave (número grande)  → 2s
3. Badges/categorías                     → 3s
4. Párrafo descriptivo (opcional)        → 10s si interesa
```

### Aplicar a:
- **Cards de proyectos**: mover métrica clave arriba del título
- **ServiceDetail**: cada sección empieza con un highlight visual antes del texto
- **Home**: cada sección tiene un callout visual antes del contenido

---

## Plan de Implementación

| Orden | Cambio | Archivos |
|-------|--------|----------|
| 1 | Agregar highlights numerados en ServiceDetail | `ServiceDetail.tsx` |
| 2 | Reemplazar listas de beneficios con cards visuales | `ServiceDetail.tsx`, `CaseDetail.tsx` |
| 3 | Agregar colores semánticos a métricas y estados | `globals.css`, componentes |
| 4 | Reestructurar secciones con pirámide F-shaped | Todas las páginas |
| 5 | Agregar blockquotes testimoniales intercalados | Todas las páginas |
