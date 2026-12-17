# EDU-INCLUYE · Rediseño frontend + modo 100 % local + contenido de YouTube

Fecha: 2026-12-17
Rama: `feat/diseno-localstorage-youtube`
Base: `master` (`1869160`)

## Objetivo

1. Elevar el diseño de EDU-INCLUYE (Aprende LSN) a una identidad propia, moderna,
   accesible e inclusiva, no una plantilla genérica.
2. Eliminar por completo la dependencia de la API (`/api` → `edu-incluye-backend.vercel.app`):
   autenticación, contenido, progreso, práctica, favoritos y mensajes viven en `localStorage`.
3. Investigar en YouTube y agregar contenido real y verificado de Lengua de Señas
   Nicaragüense (LSN) y educación inclusiva, incrustado desde el frontend.

## Diagnóstico (evidencia)

- `src/services/api.js` usa `axios` contra `/api`; `vercel.json` reescribe `/api/:path*` al
  backend; `vite.config.js` proxyea `/api` al backend; `http-service.js` apunta directo a
  `https://edu-incluye-backend.vercel.app`.
- `Glosario.jsx`, `Curso.jsx` y `Recursos.jsx` cargan categorías, contenidos y podcasts desde
  la API; `Login.jsx`/`Register.jsx` usan `authService` (axios). Sin API la app queda vacía.
- El backend antiguo tenía 8 categorías, 65 contenidos y 2 podcasts; cada categoría repetía
  el mismo Short de YouTube en todos sus ítems (p. ej. los 26 del alfabeto comparten video).
- Diseño actual: CSS heredado con azul cian `#00B4D8`, tarjetas simples, header fijo de 80 px,
  login con logo externo (`i.ibb.co`) roto/vacío en producción, scroll vertical innecesario,
  barra de scroll visible, iconos redundantes en contraseña y contraste bajo en textos pequeños.
- Producción actual: `https://edu-incluye.vercel.app` (HTTP 200), PWA con manifest que apunta a
  `logo-192.png`/`logo-512.png` inexistentes en `public/`.
- `package.json`: React 19, Vite 7, react-router-dom 7, react-icons, axios, vite-plugin-pwa.
  Sin tests. `npm run lint` y `npm run build` como gates actuales.

## Dirección de arte «Manos que conversan»

- **Paleta**: tinta profunda `#1B1638`, papel cálido `#FBF6EE`, coral `#FF6A4D`, turquesa
  `#0FA3A3`, sol `#F4B942`, lilas `#8B7CF6`, verde `#2EAD7A`. Texto siempre en tinta o crema
  con contraste AA; acentos usados como fondo con texto tinta, no blanco sobre coral.
- **Tipografía**: Bricolage Grotesque (títulos, expresiva), DM Sans (cuerpo) y Space Mono
  (etiquetas, códigos, cifras). Cargadas con `preconnect` en `index.html`.
- **Marca**: logotipo SVG propio de dos manos/gesto y ondas de diálogo; favicon local; iconos
  PWA 192/512 reales en `public/`. Sin imágenes remotas de logo ni de tarjetas (solo YouTube
  en los reproductores/portadas).
- **Recursos visuales**: fondos de puntos, arcos de "seña", chips de colores por categoría,
  tarjetas con borde fino y sombra cálida, microetiquetas mono, numeración de secciones.
- **Movimiento**: entrada suave por página, hover elevado, respeto a
  `prefers-reduced-motion`, foco visible de 2 px en todo control interactivo.

## Modelo local (localStorage)

Claves con prefijo `edu.`:

| Clave | Contenido |
|---|---|
| `edu.users` | Lista de cuentas locales `{id, name, email, password, createdAt}` (demo: `demo@edu-incluye.app` / `demo1234`, sembrada si no hay usuarios). |
| `edu.session` | Sesión activa `{userId, name, email, token, startedAt}`. |
| `edu.progress` | `{ [contentId]: { seen: true, seenAt } }`. |
| `edu.favorites` | Arreglo de ids de señas guardadas. |
| `edu.practice` | `{ attempts, correct, streak, bestStreak, lastAt }`. |
| `edu.messages` | Mensajes del formulario de contacto `{id, name, email, message, createdAt}`. |
| `edu.prefs` | `{ lastEmail, lastCategory }`. |

Utilidades puras en `src/lib/storage.js` (con `try/catch`, sin lanzar si el navegador bloquea
almacenamiento) y helpers de progreso (`getOverallStats`, `getCategoryProgress`). Tests con
`node --test` + `localStorage` simulado y validación de datos.

## Contenido de YouTube (verificado con oEmbed el 2026-12-17)

Fuentes reales de LSN y educación inclusiva (título/canal confirmados con
`https://www.youtube.com/oembed`):

- **Alfabeto**: `_lE3XGkKRrY` — «Alfabeto Manual» — Canal 15 · Agarra la Seña; `bmUc9cvpLDI` —
  «Alfabeto Dactilológico» — Plataforma Virtual BICU.
- **Saludos**: `rukz6uuLbzg` — «Señas básicas» — BICU; `4uExp1eff-E` — «Normas de Cortesía
  Básicos y Vocabulario» — Revista Seña Nica.
- **Números**: `mNArxlfH1k4` — «Números | Curso de Introducción al Idioma de Señas de
  Nicaragua» — BICU. Short de apoyo: `SOrseU8r04o`.
- **Días**: `afC-VuFDJv0` — «Mi seña, tu seña || Aprendamos los días de la semana…» — VOSTV+.
  Short de apoyo: `wVuDj9V3olo`.
- **Familia**: `y6DDAj6pVIY` — «Aprende los miembros de la familia en lenguaje de señas» —
  Teletón Nicaragua. Short de apoyo: `JtfSS8Gtw8s`.
- **Comidas**: `ax901i73gYs` — «Los víveres» — Agarra la Seña; `9tCzZ3XYpUI` — «Las frutas»;
  `bQihXnWTsYE` — «Las verduras».
- **Frases y entorno**: `tQU8TsI42jA` — «Práctica de oraciones»; `mbeen02_H1k` — «Explicando el
  entorno»; `N2re2iqEGQM` — «Haciendo peticiones»; `gC6zGDYrYME` — «Nicaragua y sus
  departamentos» — todas de Agarra la Seña.
- **Colores**: short `HYHEGcQD3x4` + «Objetos del aula» `4BOsDLTT5KE` (BICU) como apoyo.
- **Cultura sorda e historias**: `cruUObjgPBw` — «Todo Sobre la Lengua de Señas Nicaragüense» —
  Revista Seña Nica; `DOiZa0KjwoQ` — «Mi seña, tu seña || Aprendamos el lenguaje de señas
  nicaragüense» — VOSTV+; podcasts `tWOGbVOz1Jo` y `ggKePiVLu1k`.
- **Docencia e inclusión**: `8piMCwX0i34` — «Estrategias pedagógicas para estudiantes con
  discapacidad auditiva» — UNICEF Nicaragua; `URhaHzmlIYo` — «Curso de lenguaje de señas
  fortalece la inclusión educativa» — Canal 4 Nicaragua.

Los videos se integran con iframe `youtube-nocookie.com/embed/<id>` bajo demanda (fachada con
portada y botón «Ver video»), con enlace alternativo a YouTube. Los datos quedan en
`src/data/categories.json`, `contents.json`, `videos.json`, `practica.json`.

## Etapas

- [x] **E1 · Datos locales y utilidades**: `categories.json` (8), `contents.json` (65),
  `videos.json` (22), `practica.json` (21); `src/lib/{storage,catalog,learning,toast}.js`;
  tests de datos y almacenamiento (10/10); `axios` y `src/services/*` eliminados;
  `vercel.json` sin rewrite `/api`; `vite.config.js` sin proxy, preview en 4175 y PWA con
  iconos locales. Gate: `npm test` 10/10, `npm run lint` 0 errores, `npm run build` OK.
- [x] **E2 · Sistema de diseño y shell**: tokens «Manos que conversan», Bricolage Grotesque +
  DM Sans + Space Mono, `main/layout/auth/pages.css`, `index.html` (es, metas, favicon),
  `BrandMark`, `Header`, `BottomNav` (5 pestañas, solo móvil/tablet), `Footer`, `AppLayout`,
  `Toaster`, `VideoPlayer`, `VideoModal`, `AuthContext` + `useAuth`, `ScrollToTop`.
  Branding local `public/logo.svg`, `logo-192.png`, `logo-512.png`.
- [x] **E3 · Acceso local**: Login y Registro split-screen, cuenta demo con progreso de ejemplo,
  validación, mostrar/ocultar contraseña, registro local que inicia sesión y parte en cero.
  QA: demo → `/home`; registro → `/home` con stats `0%, 0, 0%, 0`; logout limpia sesión.
- [x] **E4 · Home y progreso**: saludo, 4 métricas, «Continuar donde quedaste» con miniatura de
  video, 4 categorías, video de la semana, práctica rápida. QA demo: 31 %, racha 4,
  precisión 79 %, 3 favoritas; en móvil 390 sin overflow y nav inferior de 78 px.
- [x] **E5 · Categorías, curso y lección**: Glosario con búsqueda/filtros y 8 tarjetas de color;
  Curso con hero, video, repaso corto, vocabulario y «Completada»; Lección con acciones
  visto/favorito, playlist y anterior/siguiente. QA: marcar «Viernes» persiste tras recargar
  (5/7), favorito persiste, iframe `youtube-nocookie` carga al pulsar, lección enlaza
  Jueves→Sábado.
- [x] **E6 · Práctica, Recursos, Perfil y Contacto**: quiz con pista de letras, racha y reset con
  confirmación; biblioteca de 22 videos con filtros y modal (Escape cierra); perfil editable con
  exportar JSON, reiniciar progreso y borrar datos; contacto guarda en `localStorage`; 404 de
  marca. QA real de todos los flujos; 0 peticiones a la API.
- [x] **E7 · QA, PWA y despliegue**: `npm test` 10/10, `npm run lint` sin errores, `build` OK;
  **30/30** rutas × 390/768/1440 sin overflow; nav inferior visible ≤920 px (78 px, pestañas de
  65 px) y oculta en 1440; holgura de 26 px sobre la nav al final del scroll móvil; manifest e
  iconos 192/512 responden 200; SW y caché limpiados antes de medir el build nuevo.
  Integración: commit funcional `063d0c7` + docs `445e57b`; merge `--no-ff` `8066b5f` en
  `master`; deploy de producción Ready `edu-incluye-jhgl5rhs5-benchavs-projects.vercel.app`
  (14 s), producción sirviendo `assets/index-CP6VmPpf.js` / `assets/index-CIZhAWI3.css`,
  verificado en navegador a 1440 y 390 con cero peticiones al backend.

## Validación

- `npm test` (datos + almacenamiento) y `npm run lint` sin errores; `npm run build` OK.
- `grep` sin referencias a `axios`, `edu-incluye-backend`, `/api`, `fetch(` en `src/`.
- Navegador: 390/768/1440 sin overflow; bottom nav solo <900 px; video de YouTube carga en
  modal/curso al pulsar; login demo y registro; marcar visto actualiza progreso y Home; quiz
  persiste; contacto guarda mensaje; perfil exporta/resetea; recargar conserva la sesión.
- Producción: deployment `Ready`, HTML con assets nuevos y cadenas nuevas en el bundle.

## Riesgos y rollback

- Todo es frontend/local; sin backend ni datos remotos que perder. Rollback: `git revert` del
  merge o volver a `1869160` y push.
- Los videos de YouTube dependen de red; los reproductores se cargan solo al pulsar y siempre
  hay enlace externo. El diccionario PDF sigue servido desde `public/`.

## Estado

- [x] E1–E7 completadas el 2026-12-17.
- Evidencia de QA: `npm test` 10/10; `npm run lint` 0 errores; `npm run build` OK; 30/30 rutas ×
  viewport sin overflow; holgura móvil de 26 px sobre la nav inferior; 0 peticiones a `/api`;
  manifest e iconos 200.
- Capturas: `~/workspace/edu-v2-*.png` (login, home, categorías, curso, práctica, recursos,
  perfil, contacto) y `edu-v2-prod-*.png` (producción 1440/390).
- Producción: https://edu-incluye.vercel.app — deployment Ready
  `edu-incluye-jhgl5rhs5-benchavs-projects.vercel.app`, assets
  `index-CP6VmPpf.js` / `index-CIZhAWI3.css`, verificado en navegador el 2026-12-17.
