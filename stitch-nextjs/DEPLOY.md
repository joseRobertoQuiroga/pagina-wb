# Wibsite Software — Guía de Despliegue en Firebase Hosting

## Estructura del proyecto

```
stitch-nextjs/
├── app/
│   ├── page.tsx              → / (Home)
│   ├── servicios/page.tsx    → /servicios
│   ├── casos/page.tsx        → /casos
│   ├── casos/[slug]/         → /casos/:slug (6 cases detalle)
│   └── contacto/page.tsx     → /contacto
├── components/
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/
│   └── cases-data.ts         → Data de casos de éxito
├── out/                      → Build estático listo para Firebase
├── firebase.json
└── .firebaserc
```

## Deploy rápido en Firebase Hosting

### 1. Instalar Firebase CLI
```bash
npm install -g firebase-tools
```

### 2. Login en Firebase
```bash
firebase login
```

### 3. Crear proyecto en Firebase Console
- Ve a https://console.firebase.google.com
- Crea un proyecto nuevo (ej: "stitch-software-bo")
- En `.firebaserc` cambia `"tu-proyecto-firebase"` por tu Project ID real

### 4. Build y deploy
```bash
npm run build       # genera la carpeta /out
firebase deploy     # sube /out a Firebase Hosting
```

### 5. Tu sitio quedará en:
`https://tu-proyecto-firebase.web.app`

## Scripts disponibles

```bash
npm run dev      # Desarrollo local → http://localhost:3000
npm run build    # Build estático → carpeta /out
npm run start    # Preview del build
```

## Personalización rápida

| Archivo | Qué cambiar |
|---|---|
| `app/page.tsx` | Hero copy, stats, servicios preview |
| `lib/cases-data.ts` | Casos de éxito reales |
| `app/contacto/page.tsx` | Email, WhatsApp, servicios del form |
| `components/Footer.tsx` | Links y datos de la empresa |
| `components/Navbar.tsx` | Logo, nombre, links de navegación |
