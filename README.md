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

Si cambias la lista de archivos de la app, sube `VERSION` en `sw.js` para que se limpie la caché vieja.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `index.html` | Interfaz, estilos y lógica de la app |
| `data.js` | Datos de Pokémon y juegos |
| `loc_*.js` | Ubicaciones por juego (BDSP, FRLG, Leyendas Arceus, Z-A, Espada/Escudo, Escarlata/Púrpura) |
| `manifest.webmanifest` | Nombre, colores e íconos para instalarla como app |
| `sw.js` | Service worker: guarda la app en caché para usarla sin conexión |
| `icons/` | Íconos de la app |

## Progreso

Las marcas de visto y capturado se guardan en el navegador (`localStorage`, clave `pdx-switch`). Se guardan por dispositivo y por navegador, así que no se sincronizan entre ellos.

Para respaldarlas o pasarlas a otro dispositivo, ve al final de la página, a **Tu progreso**:

- **Exportar progreso** descarga un archivo `pokedex-progreso-AAAA-MM-DD.json`.
- **Importar progreso** lee ese archivo y lo **combina** con lo que ya tienes. Si un Pokémon está capturado en cualquiera de los dos, queda capturado, y no se borra ninguna marca.

## Fases

1. **Base:** la app tal cual, publicada en GitHub Pages.
2. **PWA:** instalable en el celular y usable sin conexión.
3. **Datos:** exportar e importar el progreso.
4. **Orden:** separar el CSS y el JS de `index.html`.
