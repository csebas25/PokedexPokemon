# Pokédex Pokémon

Pokédex personal para los juegos principales de Pokémon en Nintendo Switch.

Por juego muestra la Pokédex regional con tipos, método de evolución y marcas de visto y capturado. Incluye una tabla de tipos con calculadora de debilidades, los líderes de gimnasio, el Alto Mando y el campeón (con equipos ocultos para evitar spoilers), y las mecánicas de cada juego, como la caza de shinies.

## Usarla

La app es un sitio estático: no necesita servidor, build ni dependencias.

- **En línea:** con GitHub Pages activado, está en `https://csebas25.github.io/PokedexPokemon/`.
- **En local:** abre `index.html` en el navegador.

### Instalarla en el celular

- **Android (Chrome):** abre el link, menú ⋮ → *Instalar app* (o *Agregar a la pantalla principal*).
- **iPhone (Safari):** abre el link, botón Compartir → *Agregar a inicio*.

Después de abrirla una vez con conexión, funciona sin internet. Cuando subas cambios, la app los descarga la siguiente vez que la abras con conexión.

Si agregas, quitas o renombras archivos, actualiza la lista `ASSETS` y sube `VERSION` en `sw.js` para que se limpie la caché vieja.

## Estructura

```
index.html              Estructura de la página (HTML)
css/app.css             Todos los estilos
js/app.js               Lógica de la app (pestañas, Pokédex, marcas, tabla de tipos, respaldo)
js/sw-register.js       Registra el service worker
js/data/data.js         Datos de Pokémon y juegos
js/data/loc_*.js        Ubicaciones por juego (BDSP, FRLG, Leyendas Arceus, Z-A, Espada/Escudo, Escarlata/Púrpura)
progreso/progreso.json  Progreso sincronizado (respaldo exportado)
sw.js                   Service worker (modo sin conexión); debe quedar en la raíz
manifest.webmanifest    Nombre, colores e íconos para instalarla como app
icons/                  Íconos
```

Los scripts se cargan en orden al final de `index.html`: primero `js/data/*.js` y después `js/app.js`. No uses `defer` ni `type="module"` sin revisar ese orden.

## Progreso

Las marcas de visto y capturado se guardan en el navegador (`localStorage`, clave `pdx-switch`). Se guardan por dispositivo y por navegador, así que no se sincronizan entre ellos.

Cada vez que marcas un Pokémon, la app guarda y comprueba que se haya guardado. En **Tu progreso** ves cuántas marcas hay guardadas en el dispositivo. Si el navegador no deja guardar (por ejemplo, en modo privado), aparece un aviso rojo arriba. Al marcar el primer Pokémon, la app también pide almacenamiento persistente, para que el navegador no borre los datos cuando le falta espacio.

**Importante en iPhone:** la app instalada en la pantalla de inicio y Safari guardan cosas por separado. Usa siempre la misma, o pasa las marcas con Exportar e Importar.

Para respaldarlas o pasarlas a otro dispositivo, ve al final de la página, a **Tu progreso**:

- **Exportar progreso** descarga un archivo `pokedex-progreso-AAAA-MM-DD.json`.
- **Importar progreso** lee ese archivo y lo **combina** con lo que ya tienes. Si un Pokémon está capturado en cualquiera de los dos, queda capturado, y no se borra ninguna marca.
- **Sincronizar con GitHub** trae las marcas de `progreso/progreso.json` en este repo y las combina igual.

La app revisa `progreso/progreso.json` cada vez que se abre con conexión. Si encuentra un respaldo nuevo (según su fecha `exportado`), lo combina solo. Como el repo es público, ese archivo también lo es.

## Fases

1. **Base:** la app tal cual, publicada en GitHub Pages.
2. **PWA:** instalable en el celular y usable sin conexión.
3. **Datos:** exportar e importar el progreso.
4. **Orden:** separar el CSS y el JS de `index.html`.
5. **Sincronización:** traer el progreso guardado en el repo.
6. **Guardado seguro:** comprobar cada guardado y avisar si el navegador no guarda.

El detalle de cada fase está en [CHANGELOG.md](CHANGELOG.md). El contexto técnico para seguir trabajando (estructura, formatos de datos, reglas y cómo probar) está en [CLAUDE.md](CLAUDE.md).
