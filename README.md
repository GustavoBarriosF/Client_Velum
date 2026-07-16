# Veltrix Funding — Client

Aplicación web (dashboard de cliente) de una **prop trading firm**. Permite a los traders comprar y gestionar _challenges_ de evaluación, seguir sus métricas, participar en competencias, gestionar su wallet, referidos y certificados, todo conectado a un backend propio y a la API de MetaTrader 5 (MT5).

Construido con **Next.js 14 (App Router)** sobre una base de plantilla de administración MUI.

## Stack principal

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router) + React 18
- **UI:** [MUI v5](https://mui.com/) (`@mui/material`, `@mui/lab`, `@mui/x-date-pickers`, `@mui/x-tree-view`), Emotion, Framer Motion, React Spring
- **Estado:** Redux Toolkit + `react-redux` + `redux-persist`
- **Formularios y validación:** Formik + Yup
- **Gráficas:** ApexCharts (`react-apexcharts`) y amCharts 5
- **Internacionalización:** i18next / react-i18next con soporte RTL (`stylis-plugin-rtl`) — idiomas: inglés, árabe, chino y francés
- **Realtime / integraciones:** `socket.io-client`, chatbot de Kommunicate, Google reCAPTCHA, Nodemailer
- **Utilidades:** exportación a Excel (`xlsx`), generación de PDF (`jspdf`, `react-pdf`), captura con `html2canvas`, permisos con CASL
- **Lenguaje:** JavaScript/JSX (con `typescript` disponible para tipos), alias de importación `@/*` → `src/*`

## Funcionalidades

- **Evaluación / Challenges** (`src/app/Dashboard/evaluation`)
  - Compra de challenges y _free trial_ (`get-challenge`)
  - Gestión de challenges activos, estadísticas, métricas y análisis (`my-challenge`)
  - **Competencias / torneos** con tablas de posiciones (`competitions`)
  - **Certificados** descargables
  - **Wallet** del cliente
- **Referidos y cupones** (`src/app/Dashboard/referrals`)
- **Herramientas** (`src/app/Dashboard/tools`): perfil, noticias y autenticador **2FA**
- **Autenticación** (`src/app/auth`): login, registro (incl. registro extranjero), recuperación de contraseña, verificación en dos pasos, y validación por email / contraseña vía enlaces con código
- **Landing page** pública y páginas legales: términos y condiciones, política de privacidad, política de cookies y divulgación de riesgos
- **Dashboards** de resumen (moderno / ecommerce) y múltiples widgets, tarjetas y banners

## Estructura del proyecto

```
src/
├── app/                  # Rutas del App Router de Next.js
│   ├── (landingpage)/    # Landing page pública
│   ├── auth/             # Login, registro, recuperación, 2FA, validaciones
│   ├── Dashboard/        # Área privada del cliente
│   │   ├── evaluation/   # Challenges, competencias, certificados, wallet
│   │   ├── referrals/    # Referidos y cupones
│   │   ├── tools/        # Perfil, noticias, autenticador 2FA
│   │   ├── dashboards/   # Vistas de resumen
│   │   ├── widgets/      # Tarjetas, gráficas, banners
│   │   └── layout/       # Layouts vertical/horizontal, sidebar, header
│   ├── api/              # Handlers de API / datos mock (Next API routes)
│   └── components/       # Componentes compartidos de UI
├── controllers/          # Llamadas al backend y a la API de MT5 (fetch)
├── store/                # Redux Toolkit (slices, providers, persist)
├── hooks/                # useUser, useClient, useInactivityLogout
├── lib/                  # Datos de challenges y helpers (toast)
├── utils/                # varGlobal (hosts), tema, idiomas
└── public/               # Imágenes, documentos y assets estáticos
```

## Configuración

Los endpoints del backend y servicios se definen en [`src/utils/varGlobal.js`](src/utils/varGlobal.js):

- `HOST_BACKEND` — API principal del backend (challenges, usuarios, wallet, etc.)
- `APIs_VELUM_SERVER` — servidor de Velum/Veltrix
- Hosts de la API de MT5 usados por los handlers (p. ej. [`src/app/api/connect.js`](src/app/api/connect.js))

La autenticación se maneja con cookies (`token`, `user`) mediante `js-cookie` (ver [`src/hooks/useUser.js`](src/hooks/useUser.js)).

## Requisitos previos

- Node.js (compatible con Next.js 14)
- npm

## Puesta en marcha

Instala las dependencias:

```bash
npm install
```

Levanta el servidor de desarrollo (con Turbopack):

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Scripts disponibles

| Script          | Descripción                                         |
| --------------- | --------------------------------------------------- |
| `npm run dev`   | Servidor de desarrollo (`next dev --turbo`)         |
| `npm run build` | Build de producción                                 |
| `npm run start` | Sirve el build de producción                        |
| `npm run lint`  | Linter de Next.js                                   |

## Despliegue

- **Proceso:** gestionado con **PM2** según [`ecosystem.config.js`](ecosystem.config.js) — app `VeltrixAppClient` corriendo en el **puerto 3012** en modo `fork` con reinicio automático.
- **CI/CD:** [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) despliega vía SSH al hacer push a la rama `VeltrixFunding`: hace `git pull`, `npm install`, `npm run build` y `pm2 restart all` en el servidor.
