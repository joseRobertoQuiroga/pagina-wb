# Objetivo 2: Contenido Audiovisual — Videos, GIFs, Demos

## Problema
**Cero contenido audiovisual** en todo el sitio. Para una empresa que vende productos de software, no mostrar el producto en acción es la omisión más grave.

---

## 2.1 Videos Demo de Producto (por proyecto)

### Estructura para cada video (30-60 segundos)

```
Duración: 30-60s
Formato: 16:9, 1920x1080, 30fps
Estilo: Screen recording + overlay de metadatos
Audio: Voz en off opcional o música ambiente
CTAs: "Solicitar demo" al final
```

### Script base para cada producto

```
[0:00-0:05] Título del producto + tag + estado
[0:05-0:15] "El problema:" mostrar el pain point (ej: filas en caja)
[0:15-0:40] "La solución:" walkthrough de funcionalidades clave
[0:40-0:50] "Resultados:" mostrar métricas reales
[0:50-1:00] CTA: "Solicita una demo →" + link
```

### Herramientas para grabar
| Herramienta | Propósito |
|------------|-----------|
| OBS Studio | Grabación de pantalla gratuita |
| FFmpeg | Recorte, compresión, conversión a WebM |
| ScreenToGif | GIFs cortos de funcionalidades específicas |

### Conversión para web
```bash
# De MP4 a WebM (más eficiente)
ffmpeg -i demo.mp4 -c:v libvpx-vp9 -b:v 1M -c:a libopus demo.webm

# Miniatura de preview
ffmpeg -i demo.mp4 -ss 00:00:02 -vframes 1 thumbnail.jpg
```

---

## 2.2 GIFs de Funcionalidades Clave

### Dónde ponerlos
- **ServiceDetail** en cards de beneficios (cada beneficio un GIF)
- **Home** en sección "Capacidades" (cada card un micro-GIF)
- **Casos** como hover preview en las cards

### Qué grabar (por producto)

| Producto | GIF 1 | GIF 2 | GIF 3 |
|----------|-------|-------|-------|
| KioscoQR | Escaneo de producto | Precio en pantalla | Publicidad en inactivo |
| LeadFlow | Dashboard de leads | Workflow n8n | Kanban de pipeline |
| OmniPresence | Chat multicanal | Lead scoring | Transferencia a humano |
| Rockola Virtual | Cola de canciones | Búsqueda | Pantalla en bar |
| AdminApp CRM | Dashboard offline | Inventario | Reportes PDF |
| Sistema Préstamos | Nuevo préstamo | Cálculo de cuotas | Reporte |
| SmartPark | Mapa 2D | Reserva Telegram | Control acceso |
| Memorial QR | Escaneo QR | Álbum digital | Timeline |

### Formato recomendado
```
Tamaño: 480x320px
FPS: 15
Duración: 3-5 segundos
Formato: WebM (con fallback a GIF)
Peso: < 500KB
```

---

## 2.3 Hero Video Background

### Dónde ponerlo
- **Home**: reemplazar el image slider con un video de showcase de productos (opcional, mantener slider como fallback)

### Concepto

```
Montaje de 15 segundos:
- Clips rápidos de cada producto funcionando (1-2s cada uno)
- Transiciones con morph/blur
- Música electrónica sutil de fondo
- Sin texto (el título va encima del video)
- Loop infinito
```

### Prompt para stock footage (si no se tiene material propio)

```
Búsquedas en Pexels / Pixabay:
- "software developer coding"
- "digital dashboard animation"
- "technology interface"
- "data visualization abstract"
```

---

## 2.4 Video de Fondo para CTA

### Dónde ponerlo
- **CTA final** en todas las páginas: video loop sutil detrás del texto

### Concepto

```
Grabación de 10 segundos:
- Código fluyendo en un editor (VS Code con tema oscuro)
- Cámara lenta
- Bokeh de luces azules
- Opacidad 15% para no interferir con el texto
```

---

## Plan de Implementación

### Fase 1 (contenido rápido)
1. Grabar 1 GIF por producto funcional (funcionalidad principal)
2. Agregar componente `<ProductDemo>` que carga video con fallback a imagen
3. Implementar en ServiceDetail y CaseDetail

### Fase 2 (producción)
4. Grabar videos demo completos (30-60s) para cada producto
5. Producir hero video montaje para Home
6. Agregar thumbnails de video a las cards de proyectos

### Fase 3 (final)
7. Producir videos de testimonial/fondo para CTAs
8. Optimizar todos los assets con FFmpeg
9. Implementar lazy loading con `loading="lazy"` + `preload="none"`
