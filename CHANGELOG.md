# Cambios

## Fase 4: orden del código
- `index.html` pasó de ~87 KB a ~5 KB: ahora solo tiene la estructura.
- Los 7 bloques `<style>` se juntaron, en el mismo orden, en `css/app.css`.
- El script principal pasó a `js/app.js` y el registro del service worker a `js/sw-register.js`.
- `data.js` y `loc_*.js` se movieron a `js/data/` con `git mv`, así que conservan su historial.
- `sw.js`: lista de archivos actualizada y `VERSION` en `v2`.
- Verificado: las 8 pestañas generan exactamente el mismo contenido que antes, la captura de pantalla es idéntica píxel por píxel, y siguen funcionando el modo sin conexión y el respaldo.

## Fase 3: respaldo del progreso
- Sección **Tu progreso** al pie, con *Exportar progreso* (descarga un JSON) e *Importar progreso*.
- La importación combina con lo que ya tienes: gana la marca más alta y no se borra nada.
- Valida el archivo y muestra mensajes claros.

## Fase 2: PWA
- Se puede instalar en el celular (`manifest.webmanifest` e íconos propios).
- Funciona sin conexión gracias al service worker (`sw.js`): la página se pide a la red primero y los JS y las fuentes salen de la caché.
- Agregados los metas para iOS y Android, y el encabezado respeta el notch.

## Fase 1: base
- La app "Mi Pokédex Switch" tal como estaba en Claude, sin cambios de código.
- README, `.gitignore` y `.nojekyll` para GitHub Pages.
