# EduIncluye · Aprende Lengua de Señas Nicaragüense

Aplicación web educativa (PWA) para aprender **Lengua de Señas Nicaragüense (LSN)** a tu ritmo:
categorías de vocabulario, lecciones con video real de YouTube, práctica interactiva, seguimiento
de progreso, favoritos y biblioteca de recursos.

> **Modo 100 % local:** esta versión no usa backend ni API. Cuentas, sesión, progreso,
> favoritos, práctica y mensajes se guardan en `localStorage` del navegador. Los videos se
> incrustan desde YouTube bajo demanda.

## Demo

- Producción: https://edu-incluye.vercel.app
- Cuenta demo local: `demo@edu-incluye.app` / `demo1234` (incluye progreso de ejemplo).
- También puedes crear una cuenta local nueva; su recorrido empieza en cero.

## Contenido

- **8 categorías:** Saludos y cortesía, Días de la semana, Números, Colores, Comidas y víveres,
  Familia, Frases y entorno, Alfabeto manual.
- **65 señas** con descripción propia.
- **22 videos curados de YouTube** (verificados con oEmbed):

| Tema | Canales |
|---|---|
| Lengua de señas | Canal 15 · Agarra la Seña, Plataforma Virtual BICU, Teletón Nicaragua, Revista Seña Nica, VOSTV+ |
| Cultura sorda | Revista Seña Nica, VOSTV+, CD-SINAPRED |
| Docencia e inclusión | UNICEF Nicaragua, Canal 4 Nicaragua |
| Historias | La Precopa · El Podcast, Sinergéticos |

Los videos pertenecen a sus respectivos canales y se abren con enlace alternativo a YouTube.
El diccionario LSN en PDF se sirve desde `public/Diccionario-LSN.pdf`.

## Datos locales (`localStorage`)

| Clave | Uso |
|---|---|
| `edu.users` | Cuentas locales (se siembra la cuenta demo). |
| `edu.session` | Sesión activa. |
| `edu.progress` | Señas vistas por id de contenido. |
| `edu.favorites` | Señas guardadas en favoritos. |
| `edu.practice` | Intentos, aciertos, racha y mejor racha. |
| `edu.messages` | Mensajes del formulario de contacto. |
| `edu.prefs` | Último correo y última categoría visitada. |

La lógica está en `src/lib/storage.js` con utilidades puras y pruebas en `tests/`.

## Stack y estructura

- React 19 + Vite 7 + React Router 7 + `react-icons` + `vite-plugin-pwa` (sin axios ni API).
- Datos: `src/data/{categories,contents,videos,practica}.json`.
- Catálogo y aprendizaje: `src/lib/{catalog,learning,storage,toast}.js`.
- Shell y componentes: `src/components/` (Header, BottomNav móvil, VideoPlayer, VideoModal, etc.).
- Páginas: `src/pages/` (Login, Register, Home, Glosario, Curso, Leccion, Practica, Recursos,
  Perfil, Contacto, NotFound).
- Estilos: `src/styles/{main,layout,auth,pages}.css` (tokens, shell, auth y páginas).
- Pruebas: `tests/data.test.mjs` y `tests/storage.test.mjs` (`node --test`).

## Comandos

```bash
npm install
npm run dev       # desarrollo en http://localhost:7475
npm test          # pruebas de datos y almacenamiento local
npm run lint      # ESLint
npm run build     # build de producción + PWA
npm run preview   # preview en http://127.0.0.1:4175
```

## PWA

`vite-plugin-pwa` genera el manifest y service worker; los iconos `logo-192.png` y
`logo-512.png` y el favicon `logo.svg` son locales. El diseño incluye navegación inferior tipo
app por debajo de 920 px, con safe-area para iOS/Android.
