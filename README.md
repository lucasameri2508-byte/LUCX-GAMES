# LUCX GAME'S

Portal de videojuegos estilo Poki, preparado para GitHub Pages. Admite juegos externos mediante URL y juegos HTML alojados dentro del repositorio.

## Estructura

- `index.html`: página principal.
- `style.css`: diseño.
- `script.js`: catálogo de juegos y funcionamiento.
- `GAMES/`: juegos HTML alojados en el repositorio.
- `ICONS/`: iconos del sitio.

## Agregar un juego externo por URL

1. Abrí `script.js`.
2. Dentro del array `GAMES`, agregá un objeto (separado por coma del anterior):

```js
{
  id: "nombre-unico",
  title: "Nombre del juego",
  category: "Acción",
  type: "external",
  url: "https://ejemplo.com/juego/index.html",
  emoji: "🎮",
  description: "Descripción breve",
  badge: "NUEVO",
  background: "linear-gradient(135deg,#7951df,#bd8cff)"
}
```

Usá la URL directa de la página del juego. Algunos sitios impiden que su contenido se muestre dentro de otra página mediante iframe. En ese caso, el botón **Abrir juego original** permite intentar abrirlo en una pestaña nueva. No hay una forma confiable de forzar que un sitio que lo bloquea se reproduzca dentro del portal.

## Agregar un juego HTML local

1. Creá una carpeta dentro de `GAMES`, por ejemplo `GAMES/mi-juego/`.
2. Copiá allí el juego completo: `index.html`, archivos JS/CSS, imágenes, sonidos y demás recursos, conservando sus carpetas.
3. Agregá este objeto al array `GAMES` de `script.js`:

```js
{
  id: "mi-juego",
  title: "Mi juego",
  category: "Aventura",
  type: "local",
  url: "GAMES/mi-juego/index.html",
  emoji: "🕹️",
  description: "Descripción breve",
  badge: "NUEVO",
  background: "linear-gradient(135deg,#7951df,#bd8cff)"
}
```

Categorías disponibles: `Acción`, `Aventura`, `Casual`, `Terror`, `Carreras` y `Otros`.

## Publicar en GitHub Pages

1. Creá un repositorio público llamado `LUCX-GAMES`.
2. Subí el contenido de esta carpeta a la raíz del repositorio (no subas solamente el ZIP).
3. Entrá en **Settings → Pages**.
4. En **Build and deployment**, seleccioná **Deploy from a branch**.
5. Elegí la rama `main` y la carpeta `/ (root)`, y guardá.
6. Esperá a que GitHub termine de publicar.

La URL tendrá este formato: `https://TU-USUARIO.github.io/LUCX-GAMES/`.

## Nota sobre permisos

Agregá únicamente juegos y recursos que tengas permiso para alojar o enlazar. Un enlace externo no significa que el juego se haya descargado o copiado a GitHub.
