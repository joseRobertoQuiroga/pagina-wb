# Objetivo 1: Contenido Visual — Diagramas, Charts, Infografías

## Problema
Las 6 vistas principales **carecen de cualquier elemento visual** que no sea una screenshot o un icono. No hay diagramas de flujo, gráficos de resultados, infografías de procesos, ni ilustraciones narrativas.

---

## 1.1 Diagramas de Arquitectura (ServiceDetail y CaseDetail)

### Dónde ponerlos
- **ServiceDetail**: en la sección "Resumen" o entre "El Problema" y "La Solución"
- **CaseDetail**: entre "El Desafío" y "Nuestra Solución" (antes/después)

### Prompt para generar (Excalidraw / Draw.io)

```
Crea un diagrama de arquitectura hexagonal para un producto de software.
Formato: diagrama técnico limpio con capas concéntricas.
Capas (de dentro a fuera):
1. Core / Dominio (entidades, reglas de negocio)
2. Aplicación (casos de uso, puertos)
3. Infraestructura (DB, APIs externas, UI)
Tecnologías a incluir: [tech stack del proyecto específico]
Estilo: Clean, minimal, azul #2563EB + grises, sin fondos.
Etiquetas en español.
```

### Implementación en código
```tsx
// components/architecture-diagram.tsx
"use client";
type Props = { tech: string[]; title: string };
export default function ArchitectureDiagram({ tech, title }: Props) {
  // SVG inline con capas animadas al hacer scroll
  // usar MotionReveal para la animación de entrada
  // cada capa es un <motion.rect> con scale progresivo
}
```

Crear componente en `components/architecture-diagram.tsx`.

---

## 1.2 Charts de Resultados (reemplazar números estáticos)

### Dónde ponerlos
- **Home** sección "Resultados": reemplazar `AnimatedCounter` con mini bar charts
- **ServiceDetail** sección "Resultados": bar chart horizontal con métricas
- **CaseDetail** sidebar "Resultados Clave": sparkline o mini chart por métrica

### Instalación
```bash
npm install recharts
```

### Ejemplo de implementación
```tsx
import { BarChart, Bar, XAxis, ResponsiveContainer } from "recharts";

// En la sección de resultados:
<ResponsiveContainer width="100%" height={200}>
  <BarChart data={cs.results.map(r => ({ name: r.label, value: parseInt(r.metric) }))}>
    <XAxis dataKey="name" hide />
    <Bar dataKey="value" fill="#2563EB" radius={[4,4,0,0]} />
  </BarChart>
</ResponsiveContainer>
```

### Prompts para generar assets visuales de charts

```
Genera una infografía de métricas de rendimiento para un producto SaaS.
Métricas:
- 40% menos filas en caja
- 350x más oportunidades de venta
- 100% atención continua
- 100% offline nativo

Estilo: Tarjetas individuales con fondo blanco, número grande en azul #2563EB,
etiqueta descriptiva abajo, mini sparkline chart verde en la esquina.
Formato: SVG responsive.
```

---

## 1.3 Infografías de Procesos

### Dónde ponerlas
- **Home** sección "Por qué Wibsite": reemplazar cards de texto con infografía visual
- **Servicios** sección hero: mostrar flujo "Problema → Solución → Resultado"

### Prompt para generar

```
Ilustración de proceso de transformación digital en 3 pasos:
Paso 1: "Diagnóstico" — icono de lupa sobre engranajes
Paso 2: "Arquitectura" — icono de hexágono con nodos conectados
Paso 3: "Despliegue" — icono de cohete/avión con check
Cada paso conectado por flechas. Estilo clean, colores azul #2563EB y gris #E8ECF0.
Fondo transparente. Formato: SVG.
```

---

## 1.4 Ilustraciones Narrativas para Héroes

### Dónde ponerlas
- **Contacto**: ilustración junto al formulario (reemplazar espacio vacío)
- **Servicios**: ilustración de fondo en hero
- **Casos**: ilustración de portafolio en hero

### Prompts para Midjourney / DALL·E

```
Hero section: "Contacto"
Escena: escritorio moderno con laptop abierta, taza de café, bocetos de UI en papel.
Luz natural del atardecer entrando por una ventana. Estilo: flat illustration, colores
cálidos (azul + blanco + toques ámbar). Sin personas. Formato: 1200x800px.

Hero section: "Servicios"
Escena: dashboard abstracto con nodos conectados, gráficos de barras, engranajes
digitales. Estilo: isométrico, colores azul #2563EB, blanco, gris claro.
Sin texto. Formato: 1400x900px.

Hero section: "Casos de Éxito"
Escena: portafolio abierto con pantallas de proyectos saliendo como hologramas.
Estilo: tech startup, 3D isometric suave, colores azul/blanco. Formato: 1400x900px.
```

---

## Plan de Implementación

### Fase 1 (prioridad máxima)
1. Crear `components/architecture-diagram.tsx` — SVG con capas animadas
2. Instalar `recharts` y crear `components/results-chart.tsx`
3. Reemplazar stats de Home con bar charts

### Fase 2
4. Agregar diagrama de arquitectura en ServiceDetail entre problema/solución
5. Agregar charts en resultados de ServiceDetail y CaseDetail
6. Crear infografía de 3 pasos en Home "Por qué Wibsite"

### Fase 3
7. Generar ilustraciones de héroe para cada página vía prompts
8. Agregar imágenes como background/banner en cada hero
