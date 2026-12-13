# LUCX-GAMES

Portal de juegos estilo arcade para GitHub Pages. Incluye juegos locales de Minijuegos, Poki, CrazyGames y Scratch, además de un catálogo remoto de GameArter que se carga desde su API pública.

## Cómo publicar

1. Extraé el ZIP.
2. Subí el contenido de `LUCX-GAMES-main` a la raíz de tu repositorio GitHub.
3. En GitHub abrí **Settings → Pages → Deploy from a branch → main → /(root)**.
4. Esperá unos minutos y abrí tu URL de GitHub Pages.

## Catálogo grande de GameArter

LUCX-GAMES consulta automáticamente `https://www.gamearter.com/api/v1/catalog/games` sin API key. La API permite hasta 200 juegos por página; la aplicación carga la primera tanda al abrirse y el botón **Cargar más juegos** trae las siguientes tandas hasta completar el catálogo disponible. La API respondió con 1.862 juegos durante la última verificación.

Cada juego remoto se identifica como `gamearter:<slug>`, conserva su portada y se reproduce desde su URL oficial en un iframe. La aplicación evita duplicados entre los juegos locales y los remotos, y mantiene los filtros, favoritos y fullscreen directo sobre el iframe.

GameArter indica que sus juegos pueden embebirse oficialmente, que los archivos permanecen en su CDN y que el dominio del sitio debe publicar sus registros `ads.txt` si se quiere cumplir su configuración de anuncios. La página no descarga ni redistribuye los archivos de juego.

## Cómo superar los 6.000 juegos

Para superar los 6.000 hay que solicitar acceso de publisher a GameDistribution. Su página para publishers ofrece integración directa de más de 21.000 títulos. El contacto indicado por el proveedor es `partnership@azerion.com`. Cuando entreguen el feed o las credenciales, hay que agregar una segunda fuente en el mismo formato que GameArter: `id`, `title`, `provider`, `embedUrl`, `cover`, `category` y `description`.

Minijuegos, Poki y CrazyGames pueden bloquear algunos iframes mediante anti-bot o `Content-Security-Policy`. En esos casos LUCX-GAMES mantiene la ficha y el botón para abrir el juego original; no intenta saltarse las restricciones del proveedor.

Link ⬇
https://lucasameri2508-byte.github.io/LUCX-GAMES/
