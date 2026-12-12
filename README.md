# LUCX GAME'S

Portal de juegos HTML5 para publicar gratis con GitHub Pages.

## Cómo verlo en tu PC
1. Extraé el ZIP.
2. Abrí `index.html` con Chrome o Edge.
3. Probá el juego de ejemplo: **Atrapa las estrellas**.

## Cómo agregar tus propios juegos HTML
1. Dentro de `GAMES`, creá una carpeta para el juego. Ejemplo: `GAMES/mi-juego/`.
2. Copiá dentro de esa carpeta todos los archivos del juego: `index.html`, carpetas de imágenes, sonidos, scripts, etc.
3. Abrí `script.js`.
4. Dentro del array `GAMES`, agregá un objeto separado por coma:

```js
{
  id: "mi-juego",
  title: "Mi juego",
  category: "Acción",
  folder: "GAMES/mi-juego/index.html",
  emoji: "🎯",
  description: "Descripción corta",
  badge: "NUEVO",
  background: "linear-gradient(135deg,#7b4de0,#bd8cff)"
}
```

Categorías disponibles: `Acción`, `Aventura`, `Casual`, `Terror`, `Carreras` y `Otros`.

**Importante:** el juego debe tener un `index.html` principal y sus archivos deben mantener la misma estructura de carpetas. Si el juego usa archivos externos, servidores, inicio de sesión o funciones que el navegador bloquea dentro de un iframe, puede necesitar ajustes. Subí solamente juegos que tengas permiso para usar y compartir.

## Publicarlo con GitHub Pages
1. En GitHub, creá un repositorio público llamado `LUCX-GAMES`.
2. Subí el contenido de esta carpeta (no el ZIP): `index.html`, `style.css`, `script.js`, `ICONS`, `GAMES` y `README.md`.
3. Entrá en **Settings → Pages**.
4. En **Build and deployment**, elegí **Deploy from a branch**.
5. Seleccioná la rama `main` y la carpeta `/ (root)`. Guardá.
6. Esperá a que GitHub publique el sitio. La dirección será:
   `https://TU-USUARIO.github.io/LUCX-GAMES/`

Cada vez que agregues un juego, subí también su carpeta y actualizá `script.js`.
