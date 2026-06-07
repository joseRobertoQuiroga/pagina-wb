# Objetivo 7: Micro-interacciones y Animaciones Avanzadas

## Problema
Las animaciones actuales son todas iguales: `fade-up` de 0.2s en cada elemento. No hay variedad de movimiento, ni micro-interacciones que respondan al usuario.

---

## 7.1 Variedad de Animaciones de Entrada

### Estado actual
```tsx
// Mismo fade-up para absolutamente todo
<MotionReveal delay={0.1}>
```

### Propuesta: Biblioteca de variantes

```ts
// lib/animations.ts
export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

export const slideLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0 },
};

export const slideRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0 },
};

export const cardHover = {
  rest: { scale: 1, boxShadow: "0 0 0 rgba(0,0,0,0)" },
  hover: { scale: 1.02, boxShadow: "0 8px 24px rgba(0,0,0,0.08)" },
};
```

### Reglas de uso

| Tipo de elemento | Animación | Timing |
|-----------------|-----------|--------|
| Hero títulos | `fadeUp` (default) | 0.2s |
| Imágenes | `scaleIn` | 0.3s |
| Cards | `fadeUp` con stagger | 0.15s |
| Números/métricas | `scaleIn` | 0.4s |
| Sidebars | `slideRight` | 0.2s |
| Galería | `fadeIn` con stagger | 0.1s |
| Badges/tags | `scaleIn` rápido | 0.1s |

---

## 7.2 Micro-interacciones en Botones

### Estado actual
```tsx
className="hover:scale-[0.97] transition-all duration-150"
```

### Propuesta: Variantes con whileHover/whileTap
```tsx
<motion.button
  whileHover={{ scale: 0.97 }}
  whileTap={{ scale: 0.95 }}
  transition={{ type: "spring", stiffness: 400, damping: 17 }}
>
  Agendar Consulta <ArrowRight size={16} />
</motion.button>
```

### Para todos los botones principales (CTA, links a contacto)
```tsx
// components/animated-button.tsx
"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
};

const springTransition = { type: "spring" as const, stiffness: 400, damping: 17 };

export function AnimatedButton({ children, href, onClick, variant = "primary", className }: Props) {
  const base = "inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition-colors";
  const styles = {
    primary: "bg-accent text-white hover:bg-accent-dark",
    secondary: "bg-white text-accent border border-border hover:bg-muted",
  };

  return (
    <motion.button
      whileHover={{ scale: 0.97 }}
      whileTap={{ scale: 0.95 }}
      transition={springTransition}
      onClick={onClick}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
```

---

## 7.3 Contadores con Animación de Rebote

### Problema
El `AnimatedCounter` actual usa `ease-out cúbico`. Se ve plano.

### Propuesta: Spring animation + rebote
```tsx
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const counted = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          // Con spring physics
          const spring = { stiffness: 100, damping: 12, mass: 1 };
          let current = 0;
          const step = () => {
            if (current < target) {
              current += Math.ceil((target - current) * 0.12);
              if (current > target) current = target;
              setCount(current);
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <motion.span
      ref={ref}
      initial={{ scale: 0.5, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
    >
      {count}{suffix}
    </motion.span>
  );
}
```

---

## 7.4 Scroll Progress Indicator

### Dónde ponerlo
- **ServiceDetail** y **CaseDetail**: barra de progreso en el tope

```tsx
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const h = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 h-1 bg-accent z-50"
      style={{ width: `${progress}%` }}
      initial={{ width: 0 }}
    />
  );
}
```

---

## 7.5 Parallax Scroll en Héroes

### Dónde ponerlo
- **ServiceDetail** y **CaseDetail**: imagen de fondo con parallax

```tsx
// En el hero de ServiceDetail:
<motion.div
  className="absolute inset-0"
  style={{
    backgroundImage: `url(${cs.hero})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
  initial={{ scale: 1.1 }}
  whileInView={{ scale: 1 }}
  viewport={{ once: true }}
/>
```

---

## 7.6 Stagger con Efecto Cascada

### Dónde ponerlo
- **Home** "Capacidades": las 8 cards entran en cascada con rotación sutil

```tsx
<MotionStagger className="grid ...">
  {capabilities.map((cap, i) => (
    <motion.div
      key={cap.title}
      variants={{
        hidden: { opacity: 0, y: 30, rotate: i % 2 === 0 ? -1 : 1 },
        visible: { opacity: 1, y: 0, rotate: 0 },
      }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      {/* card content */}
    </motion.div>
  ))}
</MotionStagger>
```

---

## Plan de Implementación

| Orden | Micro-interacción | Archivo | Dificultad |
|-------|------------------|---------|------------|
| 1 | Variantes de animación (`lib/animations.ts`) | Nuevo | Baja |
| 2 | `AnimatedButton` component | Nuevo | Baja |
| 3 | Spring counter | `app/page.tsx` | Media |
| 4 | Scroll progress | `ServiceDetail.tsx`, `CaseDetail.tsx` | Baja |
| 5 | Parallax heroes | `ServiceDetail.tsx`, `CaseDetail.tsx` | Baja |
| 6 | Stagger con cascada | `app/page.tsx` | Baja |
