# Contexto del proyecto: Mi Pokédex Switch

Este archivo resume lo necesario para seguir trabajando en el proyecto sin explicar todo desde cero. Léelo antes de cambiar algo. Al terminar un cambio, actualiza este archivo si cambió algo de lo que describe, y agrega una entrada en `CHANGELOG.md`.

## Qué es

Pokédex personal en español para los 7 juegos principales de Pokémon en Nintendo Switch: Let's Go, Espada/Escudo, DB/PR, Leyendas Arceus, Escarlata/Púrpura, Leyendas Z-A y Rojo Fuego/Verde Hoja. Por juego tiene:

- La Pokédex regional, con tipos, método de evolución, ubicaciones y marcas de visto/capturado.
- Líderes de gimnasio, Alto Mando y campeón, con equipos ocultos para evitar spoilers.
- Las mecánicas propias del juego y la caza de shinies.

También tiene una tabla de tipos con calculadora de debilidades.

- **Publicada en:** https://csebas25.github.io/PokedexPokemon/ (GitHub Pages, rama `main`, carpeta raíz).
- **Usuario:** la usa sobre todo desde el celular, instalada como app (PWA). Todo el texto de la interfaz está en español.
- **Origen:** nació como artifact de Claude ("Mi Pokédex Switch") y se pasó a este repo en diciembre de 2026. Esa versión en Claude sigue existiendo, pero quedó atrás. **La versión oficial es la de este repo**, y los cambios se hacen aquí.

## Stack y reglas técnicas

- Sitio **100 % estático**: HTML, CSS y JavaScript sin frameworks, sin build y sin dependencias. No agregues npm, bundlers ni frameworks sin consultarlo.
- Los scripts son **clásicos, no módulos**, y se cargan en este orden al final de `index.html`: `js/data/data.js` → `js/data/loc_*.js` → `js/app.js` → `js/sw-register.js`. `app.js` depende de `window.PD`, que definen los archivos de datos. No uses `defer`, `async` ni `type="module"` sin revisar ese orden.
- `js/app.js` está envuelto entero en un bloque `{ ... }` para no ensuciar el ámbito global.
- Usa **rutas relativas siempre**, nunca empezando con `/`: el sitio vive bajo `/PokedexPokemon/`.
- Antes de meter en HTML cualquier texto que venga de datos o archivos, escápalo con `esc()`.
- Fuentes: Google Fonts (Chakra Petch y Rubik). Sin conexión se usan las del sistema.
- Responsive y pensado primero para celular. Los botones miden al menos 44 px de alto. Soporta modo claro y oscuro con `light-dark()`.
- **Modern Web Guidance**: antes de tocar HTML, CSS o JS de interfaz, consulta las guías (`npx -y modern-web-guidance@latest search "<consulta>"`). Si npm está bloqueado en la sesión, clona `https://github.com/GoogleChrome/modern-web-guidance` y lee `skills/modern-web-guidance/guides/`. El escáner `legacy-scan` necesita npm (ts-morph, linkedom).
- **Política de navegadores:** se permiten funciones *Baseline Newly available* si degradan bien sin ellas (como `content-visibility` o `:has()`). Nada de polyfills ni dependencias externas. Si una función todavía no está en Chrome y Safari (por ejemplo, `<input switch>`), usa la alternativa con ARIA.

## Estructura

```
index.html              Solo la estructura (≈5 KB)
css/app.css             Todos los estilos, en el orden en que estaban originalmente
js/app.js               Toda la lógica
js/sw-register.js       Registra el service worker (no corre al abrir el archivo directo, con file://)
js/data/data.js         window.PD: tipos/evoluciones (FAM), nombres en español (ES), listas nacionales (NAT2, NAT4), formas (ALT, ALTNAME), datos de Gen. 3 (FRLG), versiones (VER), CAP
js/data/loc_<juego>.js  window.PD.LOC.<juego> = { "especie": "dónde se encuentra" }
sw.js                   Service worker (va en la raíz para controlar todo el sitio)
manifest.webmanifest    Datos de la PWA
icons/                  Íconos propios (lente azul sobre rojo); no usan logos oficiales
progreso/progreso.json  (opcional) Respaldo de progreso que la app sincroniza; todavía no existe
README.md               Uso para personas
CHANGELOG.md            Historial por fase
```

### Dentro de `js/app.js`

- **`GAMES`**: un objeto por juego, con `id` (`lgpe`, `swsh`, `bdsp`, `pla`, `sv`, `za`, `frlg`), `tab`, `name`, `year`, `region`, `gen` y `chips`.
  - `dex: [[nombre, lista, ubicaciones?], ...]`: una o más Pokédex por juego. La lista es un string `"a, b, c"` o un array.
  - Otros campos: `places`, `rr`, `groups` (líderes, Alto Mando, campeón, creados con `L(nombre, tipo, lugar, equipo, nombreEn, extra)`), `odds`, `feat`, `extra`, `iris`, `locNote`, `noteBoss`, `items`, `title`.
- **`DEX`**: listas regionales extra (Galar, Isla Armadura, Corona Nieves, Sinnoh, Hisui, Paldea, Kitakami, Arándano, Lumiose, etc.).
- **Render**: `go()` lee el `#hash` (`#swsh`, `#tipos`…) y llama a `hero()`, `dex()`, `boss()` y `mech()`. La tabla de tipos usa `types()` y `calc()`.
- **Tarjetas de la Pokédex**: `dex()` define `card(i)` y la guarda en `DX` (junto con `idx` y `arr`).
  - Al tocar un Pokémon se reemplaza solo esa tarjeta (y, en modo sin spoilers, las de su evolución directa). No vuelvas a redibujar toda la lista al marcar: pasaría de ~56 ms a ~220 ms por toque.
  - Estructura: `.mon` es un `div` no interactivo; `.mk` es el `<button>` (el nombre) con un `::after` que cubre la tarjeta (`z-index:1`); los enlaces van con `z-index:2`. Cualquier hijo con `opacity` o `transform` crea su propia capa, así que mantén esos `z-index`.
  - El estado para lectores de pantalla va en `<span class="vh">`.
- **Carga**: `<main aria-busy="true">` está oculto por CSS hasta que `app.js` termina el primer `go()`. Así se evita un CLS de 0,78.
- **Nombres**: `nice(especie)` usa `PD.ES`, luego `FIX`, y si no hay nada, capitaliza.
- **Tipos**: códigos de dos letras: `no fu ag pl el hi lu ve ti vo ps bi ro fa dr si ac ha`. `TN` los traduce a nombres, `TC` a colores y `EF` a la efectividad.

## Progreso del usuario (lo más delicado)

- Se guarda en `localStorage['pdx-switch']` como `{ marks: { "<juego>/<especie>": 1|2 }, spoil: bool }`. El 1 significa visto y el 2 capturado; si no hay marca, la clave no existe. Ejemplo: `"swsh/grookey": 2`.
- Las marcas son **por juego**, y se comparten entre la Pokédex regional y la nacional del mismo juego. Al cargar, una migración (`MIG`) convierte claves viejas del tipo `juego/dex/índice`.
- **`save()` comprueba cada guardado** leyéndolo de vuelta (fase 6). Si falla, aparece el aviso `#noSave` y el indicador `#bkStore` lo dice. No vuelvas a envolver `localStorage` en un `try/catch` vacío: así se perdieron las marcas en la versión de Claude.
- Al guardar la primera marca se llama a `navigator.storage.persist()`.
- **Respaldo** (sección *Tu progreso* al pie):
  - *Exportar* descarga `{app:'pdx-switch', formato:1, exportado:ISO, datos:st}`.
  - *Importar* lee ese formato o el contenido crudo de `localStorage`.
  - *Sincronizar con GitHub* lee `progreso/progreso.json`. Al abrir la app se aplica sola una vez por cada valor distinto de `exportado`, que se recuerda en `localStorage['pdx-sync']`.
  - **La combinación nunca borra**: por cada clave gana la marca más alta. No cambies esto sin preguntar.
- En iPhone, la app instalada y Safari tienen almacenamientos separados.
- El repo es **público**, así que `progreso/progreso.json` también lo es.

## Service worker (`sw.js`)

- Al instalar guarda en caché todo lo que está en `ASSETS`.
- La página usa red primero, con la caché como respaldo. JS e íconos salen de la caché y se actualizan en segundo plano. Las fuentes de Google usan caché primero.
- `progreso/` va siempre a la red y nunca se guarda en caché.
- **Regla:** si agregas, quitas o renombras un archivo de la app, actualiza `ASSETS` **y sube `VERSION`** (va en `v5`). Si cambias el contenido de un archivo, también conviene subir `VERSION`, para que los celulares con la app instalada lo bajen pronto.

## Cómo trabajar

- **Ramas por fase o tarea**: `fase-N/nombre` (fases 1 a 6 ya hechas), o `fix/...` y `feat/...` para cambios sueltos. Cada una lleva su PR con una descripción en español: qué cambia, por qué, qué se probó y notas.
- **⚠ Lección aprendida**: los PRs encadenados (#2 a #6, cada uno con base en la rama anterior) se fusionaron en esas ramas y **no llegaron a `main`**. Hubo que abrir el #7 para llevarlos. Ahora la regla es que **cada PR apunte a `main`**. Si hace falta encadenar, avisa explícitamente al usuario que debe borrar la rama base al hacer merge, o cambiar la base del siguiente PR.
- **Abrir PRs**: en las sesiones de Claude, GraphQL está bloqueado, así que `gh pr create` falla. Usa la API REST:
  `gh api repos/csebas25/PokedexPokemon/pulls -f title=... -f head=RAMA -f base=main -F body=@archivo.md`
- **Push**: `git -c push.negotiate=true push -u origin RAMA`. El repo se renombró a `PokedexPokemon` con mayúsculas; GitHub redirige, pero conviene usar ese nombre.
- **Configuración de GitHub Pages**: Claude no puede cambiarla por API (la ruta está bloqueada). La cambia el usuario en `https://github.com/csebas25/PokedexPokemon/settings/pages`, desde el navegador, porque la app de GitHub no tiene esa opción.
- **Probar antes de cada PR**: sirve el sitio con `python3 -m http.server` y prueba con Playwright y Chrome en tamaño celular (390×844). Revisa:
  - que no haya errores de JS y que todas las pestañas carguen;
  - si tocaste el progreso: marcar, cerrar el navegador por completo (perfil persistente) y reabrir;
  - si tocaste el service worker: recargar sin conexión;
  - en refactors: comparar el HTML y una captura de pantalla contra `main`. Para capturas de página completa, desactiva `content-visibility` (`.mon{content-visibility:visible!important}`), porque las tarjetas fuera de pantalla tienen una altura estimada.
  - en rendimiento: Chrome con `Emulation.setCPUThrottlingRate` en 4 y Event Timing, tocando tarjetas en la Pokédex nacional de Espada/Escudo (400).

## Historial resumido

| Fase | PR | Qué hizo |
| --- | --- | --- |
| 1 | #1 | La app del artifact tal cual, más README, `.gitignore` y `.nojekyll` |
| 2 | #2 | PWA: manifest, íconos, service worker, modo sin conexión |
| 3 | #3 | Exportar e importar progreso, combinando sin borrar |
| 4 | #4 | Separar CSS y JS; datos movidos a `js/data/` (resultado idéntico, píxel por píxel) |
| 5 | #5 | Sincronizar desde `progreso/progreso.json` |
| 6 | #6 | Guardado verificado, aviso si no guarda, almacenamiento persistente |
| — | #7 | Lleva las fases 2 a 6 a `main` |
| — | #8 | `CLAUDE.md` |
| — | #9 | Modernización con Modern Web Guidance: respuesta al tocar de 220 a 56 ms, CLS de 0,78 a 0, tarjetas accesibles |

## Pendientes e ideas

- `progreso/progreso.json` todavía no existe: las marcas hechas en la versión de Claude nunca se guardaron, así que no había nada que migrar.
- La sincronización solo va del repo a la app. Para subir progreso al repo hay que exportarlo y hacer commit del archivo, o pedírselo a Claude.
