# Rediseño EduIncluye + práctica visual con señas del diccionario

## Objetivo
1. Rehacer la interfaz completa para que deje de sentirse genérica/hecha por IA y tenga identidad propia de EduIncluye (LSN, Nicaragua).
2. Convertir la “clase dinámica” de adivinar palabras en un quiz **visual**: el usuario ve una ilustración de seña real (recortada del *Diccionario del Idioma de Señas de Nicaragua* que ya distribuye el proyecto) y elige la palabra.

## Diagnóstico con evidencia
- Capturas actuales 390/1440 (`/home/jb/workspace/edu-qa/current`): fondo crema con dot-grid, glow/degrades en login, orbes y watermark, titular gigante bicolor, 4 KPIs idénticos con iconos pastel, pills en mayúsculas con tracking (`TU RUTA DE APRENDIZAJE`, `CONTINUAR DONDE QUEDASTE`), tarjetas burbuja con sombras suaves, nav inferior oscura con triple indicador (pill + color + punto amarillo).
- Login: doble punto en “Bienvenido de nuevo..”, `shimmer`/copy emocional genérico, duplicación de datos (3 bullets + 3 pills), contraste bajo en textos pequeños.
- `src/pages/Practica.jsx`: el quiz muestra **solo texto** (`current.prompt`); no existe ninguna imagen de seña (`practica.json` no tiene campo de imagen; `public/` solo tiene PDF y logos).
- `public/Diccionario-LSN.pdf` (215 pág., 21 MB): 19 páginas contienen 22 de las palabras del quiz; cada celda trae ilustración + rótulo (el rótulo ocupa ~15–17 % inferior).
- Línea base: `npm test` 10/10 OK, `npm run lint` OK, `npm run build` OK.

## Dirección de arte (5 líneas)
- **Producto:** app para aprender Lengua de Señas Nicaragüense con videos, vocabulario y práctica visual; público hispanohablante, muchos usuarios móviles.
- **Carácter:** didáctica, dibujada a mano, rigurosa.
- **Mundo:** el diccionario impreso de LSN y el cuaderno de clase: papel cálido, tinta azul-grafito, subrayados a lápiz rojo.
- **Momentos:** las ilustraciones originales del diccionario en la práctica y la “seña del día” en inicio; la identidad viene del material real, no de adornos.
- **Firma:** subrayado rojo tipo lápiz en el énfasis de títulos + numeración de ficha (`01`, `02`…) en mono.

## Sistema visual
- Tipografía: `Fraunces` (solo títulos), `Instrument Sans` (UI), `IBM Plex Mono` (cifras/índices). Sin mayúsculas con tracking; sentence case.
- Color: papel `#F5F0E6`, superficie `#FFFDF8`, tinta `#1E2430`, tinta secundaria `#5C6470`, línea hairline; **un acento** rojo `#B43B25` (texto/botones) y acento secundario ocre para marcadores; semánticos verde/rojo apagados. Sin gradientes de hue, glows, blobs, dot-grid ni sombras de color.
- Radios: controles 8px, tarjetas 12px, paneles 14px. Sin píldoras para todo. Sombras neutras mínimas o ninguna; bordes hairline.
- Shell: topbar papel con hairline; nav inferior **sólida** tinta, activo con barra superior roja + icono/texto claros, sin triple indicador; safe-area y padding inferior correctos.
- Marca: monograma plano tinta con mano papel y cuadro rojo; `logo.svg` actualizado.

## Etapas
1. **Assets + datos** (`public/senas/*.webp`, `src/data/practica.json`, tests): 22 ilustraciones recortadas sin rótulo desde el PDF; preguntas con `image`, `source`, `excludeOptions` para señas ambiguas (Hermano/Hermana, Abuelo/Abuela). Criterio: 22 archivos existen, sin texto, `npm test` verde.
2. **Sistema visual + shell + auth**: `redesign.css`, fuentes en `index.html`, `BrandMark`, `Header`, `BottomNav`, `AuthShell`, `Login`/`Register` copy; `index.html` theme color. Criterio: login 1440/390 revisado, 0 overflow, contraste AA.
3. **Inicio + Categorías**: nueva Home (continuar + seña del día + banda de progreso única + categorías + video), `CategoryCard`, `Glosario` compacto, `PageIntro`/`ProgressBar`. Criterio: capturas 390/1440 sin patrón de 4 KPIs ni pastel.
4. **Práctica visual**: `Practica.jsx` con imagen de seña, 4 opciones, pista de letras, feedback con descripción y fuente; stats compactas. Criterio: se ve la imagen antes de las opciones en 390×844; acierto/error persisten en localStorage; tests verdes.
5. **Resto de pantallas**: CSS de Curso, Lección, Recursos, Perfil, Contacto, Register, NotFound; sentence case en kickers; capturas 390/768/1440; `npm test`, `npm run lint`, `npm run build`; detectores `unslop-anything`/`impeccable` sin críticos.

## Riesgos / rollback
- Assets extraídos de PDF escaneado (línea, B/N): se presentan como “ilustración”, no como foto; se documenta fuente (Diccionario LSN, p. X). Rollback: revertir commits de `feat/redesign-senas-visual`.
- El modo local (localStorage) y flujos de auth/progreso no cambian; solo presentación y datos del quiz.

## Estado
- [x] Etapa 1 assets + datos (commit `acd5a2f`)
- [x] Etapa 2 sistema visual + shell + auth (`redesign.css`, fuentes, `BrandMark`, `AuthShell`, `Login/Register`, nav oscura sólida, iconos PWA nuevos)
- [x] Etapa 3 inicio + categorías (Home con continuar + seña del día + banda de progreso única; Glosario con PageIntro compacto)
- [x] Etapa 4 práctica visual (quiz con 22 ilustraciones LSN, 4 opciones, pista de letras, feedback con fuente, dos columnas en escritorio, stats en localStorage)
- [x] Etapa 5 resto + QA final (Curso, Lección, Recursos, Perfil, Contacto, NotFound; sentence case; responsive)

## Evidencia de cierre (2026-12-19)
- Ilustraciones regeneradas más ajustadas (recorte al contenido + 10 px de margen) y revisadas visualmente en dos láminas: días, saludos, comidas, colores y familia corresponden a su palabra; sin celdas problemáticas.
- QA navegador 390 px y 1440 px en `/home`, `/practica`, `/glosario`, `/recursos`, `/curso?cat=dias`, `/curso/dias-lunes`, `/perfil`, `/contacto`: **0 overflow horizontal** (`scrollWidth == clientWidth` en todas).
- Práctica: en 390×844 la ilustración + 4 opciones quedan visibles antes de la nav (última opción termina en y≈767, nav inicia en y≈783); en 1440×900 la seña y las 4 opciones se muestran en dos columnas (opciones y≈493–607).
- Flujo del quiz verificado en navegador: imagen local `/senas/*.webp` cargada, feedback con fuente (`Diccionario del Idioma de Señas de Nicaragua, p. 108`), persistencia en `edu.practice`, siguiente seña 01→02, pista de letras, reinicio con confirmación.
- Nav “Categorías” activa en `/curso*`; `Header` y `BottomNav` sin tapar el último CTA (padding inferior 84 px + safe-area).
- Build de producción (`vite preview` en 4175): inicio, práctica y home sin overflow; service worker registrado; PWA precachea 32 entradas (682 KiB) incluyendo las 22 ilustraciones WebP.
- `npm run lint` OK; `npm test` 10/10; `npm run build` OK.
- Gates: `impeccable detect src` sin hallazgos tras neutralizar pseudos viejos (quedan solo referencias de la hoja heredada); `sloplint` reporta reglas de estilo heredadas (eyebrows, literales de color, `#fff`) sin defectos funcionales; `security-audit/advise` no añade hallazgos (sin dependencias nuevas; su auditoría completa con contenedor queda a decisión del usuario).
