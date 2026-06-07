# Objetivo 3: Simplificación UX — Menos Texto, Menos Opciones

## Problema
Las páginas están **sobrecargadas de información y opciones**. El usuario sufre fatiga de decisión antes de llegar al contenido real.

---

## 3.1 Servicios: Reducir Sistemas de Filtrado

### Estado actual: 4 sistemas de filtrado en paralelo
1. UseCase filters (¿Qué necesitas?)
2. Sector tabs (Retail, Automatización, etc.)
3. Comparison mode toggle
4. Grid/List view toggle

### Propuesta: 2 sistemas máximo

```diff
- 4 sistemas de filtrado simultáneos
+ Máximo 2: sector tabs + un buscador unificado
```

**Acciones concretas:**
1. Eliminar `useCaseFilter` — reemplazar por un buscador textual que filtre por keywords
2. Mover `comparisonMode` a una acción secundaria dentro de cada card (no como toggle global)
3. Unificar grid/list en un dropdown compacto en vez de botones lado a lado

### Código a modificar
```tsx
// app/servicios/page.tsx — Simplificar filtros
// Eliminar las líneas 23-28 (useCases)
// Eliminar bloque "buscador" (líneas 362-395)
// Reemplazar con un search input simple en línea:
```

---

## 3.2 ServiceDetail: Reducir de 7 a 4 Secciones

### Estado actual
Navegación sticky con 7 secciones: Resumen, Galería, Beneficios, Tecnología, Precios, Cliente Ideal, Resultados.

### Propuesta: 4 secciones + contenido integrado

| Sección | Contiene | Justificación |
|---------|----------|--------------|
| 1. Resumen | Problema + Solución + Métrica clave | Integrar en una sola vista |
| 2. Galería + Demo | Imágenes + video | Visual sin texto |
| 3. Planes | Precios + Cliente ideal | Información de decisión |
| 4. Stack | Tecnología + Estado | Técnico (menos prioritario) |

Beneficios: moverlos al hover/inline dentro de la galería en vez de sección separada.

---

## 3.3 Cards: Reducir Densidad de Información

### Problema
Cada card en Servicios tiene **11 elementos distintos**: imagen, tech pills, tag, status, título, pitch, timeline, métrica, CTA, badge, icono.

### Solución: 3 zonas claras

```
┌─────────────────────────┐
│     [imagen hero]       │  ← 1. Imagen grande con hover
│  tag  [status]          │
├─────────────────────────┤
│ Título                  │  ← 2. Info esencial (3 datos)
│ Pitch (1 línea)         │
│ Timeline · Métrica      │
├─────────────────────────┤
│ [tech tags]  Ver →      │  ← 3. Acciones
└─────────────────────────┘
```

**Elementos a eliminar de las cards:**
- Badge de sector (ya está en el tag)
- Icono de proyecto (redundante con la imagen)
- Hover crossfade de imagen (confuso — usar hover zoom en vez)
- tech pills duplicadas (ya están en el detalle)

---

## 3.4 CaseDetail: Dividir Muros de Texto

### Problema
Desafío y Solución son párrafos de 3-5 líneas sin ningún quiebre visual.

### Solución: Texto escaneable con formato

```tsx
// En lugar de:
<p className="text-[#3F3F46] leading-relaxed text-lg">{cs.challenge}</p>

// Usar:
<div className="prose prose-gray max-w-none">
  {cs.challenge.split('. ').map((sentence, i) => (
    <p key={i} className="flex items-start gap-3 mb-4">
      <span className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
        <span className="text-xs font-bold text-accent">{i + 1}</span>
      </span>
      <span>{sentence}.</span>
    </p>
  ))}
</div>
```

---

## 3.5 Home: Reducir de 7 a 5 Secciones

### Propuesta de fusión

```
1. Hero (sin cambios)         ← stats visibles en mobile
2. Sectores + Proyectos       ← unificar en "Soluciones"
3. Por qué Wibsite            ← convertir a infografía visual
4. Capacidades + Resultados   ← unificar en "Qué logramos"
5. CTA Final
```

**Esto elimina 2 secciones completas** y acorta el scroll en ~40%.

---

## Plan de Implementación

| Orden | Cambio | Archivo | Dificultad |
|-------|--------|---------|------------|
| 1 | Simplificar filtros de Servicios | `app/servicios/page.tsx` | Media |
| 2 | Compactar ServiceDetail a 4 secciones | `app/servicios/[slug]/ServiceDetail.tsx` | Alta |
| 3 | Reducir densidad de cards | `app/servicios/page.tsx` y `app/casos/page.tsx` | Baja |
| 4 | Dividir muros de texto en CaseDetail | `app/casos/[slug]/CaseDetail.tsx` | Baja |
| 5 | Unificar secciones de Home | `app/page.tsx` | Media |
