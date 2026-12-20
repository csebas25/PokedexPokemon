# Cambios

## Fase 6: guardado seguro
- Antes, si el navegador no dejaba guardar, el error se ignoraba sin decir nada y las marcas se perdían sin que lo notaras. Esto fue lo que pasó en la versión de Claude.
- Ahora cada guardado se comprueba leyéndolo de vuelta.
- Al abrir la app se prueba el almacenamiento. Si no funciona, aparece un aviso rojo arriba antes de que marques nada.
- *Tu progreso* muestra "✓ N marcas guardadas en este dispositivo".
- Al marcar el primer Pokémon se pide almacenamiento persistente (`navigator.storage.persist()`), para que el navegador no borre los datos por falta de espacio.
- `sw.js` pasa a `VERSION` `v4`.

## Fase 5: sincronización con GitHub
- La app lee `progreso/progreso.json` desde el sitio publicado y lo **combina** con el progreso local: gana la marca más alta y no se borra nada.
- Se aplica sola una vez por cada respaldo nuevo (compara la fecha `exportado`). El botón **Sincronizar con GitHub** la fuerza.
- El service worker nunca guarda en caché `progreso/`, así que siempre se lee la versión más reciente. `VERSION` pasa a `v3`.
- Se reutiliza la misma lógica de combinación de la fase 3.
- La versión de la app en Claude ahora tiene **Enviar a Claude** y **Descargar archivo**, para pasar las marcas hechas ahí.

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
