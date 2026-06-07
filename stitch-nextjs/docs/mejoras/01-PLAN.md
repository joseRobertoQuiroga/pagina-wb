# Plan Maestro de Mejoras — Wibsite

## Diagnóstico Base

**6 vistas principales**, 23 rutas estáticas, **0 videos**, **0 diagramas**, **0 charts**, **0 testimonios**, **0 contenido audiovisual**. Predominio absoluto de texto.

---

## Priorización (Alto → Bajo Impacto Visual)

| # | Objetivo | Impacto | Esfuerzo | Archivo Guía |
|---|----------|---------|----------|--------------|
| 1 | Contenido Visual (diagramas, charts, infografías) | 🔥 Alto | Medio | `02-visual.md` |
| 2 | Contenido Audiovisual (videos, GIFs, demos) | 🔥 Alto | Alto | `03-audiovisual.md` |
| 3 | Simplificación UX (menos texto, menos opciones) | 🔥 Alto | Medio | `04-simplificar-ux.md` |
| 4 | Prueba Social (testimonios, logos, casos) | 🔥 Alto | Bajo | `05-prueba-social.md` |
| 5 | Jerarquía Visual (variedad de formatos) | ⚡ Medio | Medio | `06-jerarquia-visual.md` |
| 6 | UX Móvil y Accesibilidad | ⚡ Medio | Medio | `07-movil-accesibilidad.md` |
| 7 | Micro-interacciones y Animaciones | 🎯 Medio-Bajo | Alto | `08-micro-interacciones.md` |

---

## Dependencias

```
01-visual  ──►  todas las páginas (imágenes nuevas)
02-audio   ──►  01 (usa las imágenes como base)
03-ux      ──►  puede ir en paralelo
04-social  ──►  puede ir en paralelo
05-hierarchy ─► 01 + 03 (depende del nuevo contenido)
06-mobile  ──►  puede ir en paralelo
07-micro   ──►  puede ir después
```

## Stack a usar

| Recurso | Herramienta | Propósito |
|---------|------------|-----------|
| Imágenes vectoriales | Excalidraw / Draw.io | Diagramas de arquitectura, flujos |
| Charts | recharts (npm) | Gráficos de resultados interactivos |
| Videos demo | OBS + FFmpeg | Captura de producto en acción |
| GIFs | ScreenToGif / FFmpeg | Loops cortos de funcionalidad |
| Ilustraciones | midjourney / DALL·E / Leonardo.ai | Imágenes decorativas, héroes |
| Iconografía | Lucide (ya instalado) | Consistencia visual |
| Mapas | Leaflet + react-leaflet | Mapa de ubicación en contacto |

---

## Vistas Afectadas por cada Mejora

| Vista | Visual | Audio | UX | Social | Jerarquía | Mobile | Micro |
|-------|--------|-------|----|--------|-----------|--------|-------|
| Home `/` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Servicios `/servicios` | ✅ | ✅ | 🔴 crítico | ✅ | ✅ | ✅ | ✅ |
| Casos `/casos` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Contacto `/contacto` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| ServiceDetail `/servicios/[slug]` | ✅ | ✅ | 🔴 crítico | ✅ | ✅ | ✅ | ✅ |
| CaseDetail `/casos/[slug]` | ✅ | ✅ | 🔴 crítico | ✅ | ✅ | ✅ | ✅ |
