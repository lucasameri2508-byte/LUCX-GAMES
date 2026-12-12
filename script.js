/*
  LUCX GAME'S — catálogo de juegos.
  Para agregar un juego, copiá un objeto dentro de la lista GAMES.
  La ruta debe apuntar al index.html del juego dentro de la carpeta GAMES.
*/
const GAMES = [
  {
    id: "atrapa-estrellas",
    title: "Atrapa las estrellas",
    category: "Casual",
    folder: "GAMES/atrapa-estrellas/index.html",
    emoji: "⭐",
    description: "Un mini juego para probar tu portal.",
    badge: "PARA PROBAR",
    background: "linear-gradient(135deg,#ffb84d,#ff7b78)"
  }
];

const gameGrid = document.getElementById("game-grid");
const searchInput = document.getElementById("search-input");
const categoryRow = document.getElementById("category-row");
const countLabel = document.getElementById("game-count");
const emptyLibrary = document.getElementById("empty-library");
const favoritesStrip = document.getElementById("favorites-strip");
const overlay = document.getElementById("player-overlay");
const frame = document.getElementById("game-frame");
const playerTitle = document.getElementById("player-title");
const openGame = document.getElementById("open-game");
let activeCategory = "Todos";
let favorites = loadFavorites();

function loadFavorites() {
  try { return JSON.parse(localStorage.getItem("lucx-games-favorites") || "[]"); }
  catch { return []; }
}
function saveFavorites() {
  try { localStorage.setItem("lucx-games-favorites", JSON.stringify(favorites)); }
  catch { /* El portal sigue funcionando aunque el navegador bloquee el almacenamiento. */ }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);
}
function visibleGames() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  return GAMES.filter(game => {
    const matchesCategory = activeCategory === "Todos" || game.category === activeCategory;
    const matchesQuery = (game.title + " " + game.category + " " + (game.description || ""))
      .toLocaleLowerCase("es").includes(query);
    return matchesCategory && matchesQuery;
  });
}
function renderGames() {
  const list = visibleGames();
  countLabel.textContent = GAMES.length;
  emptyLibrary.hidden = GAMES.length !== 0;
  gameGrid.innerHTML = list.map(game => `
    <article class="game-card">
      <div class="game-cover" style="background:${game.background || "linear-gradient(135deg,#8e64e8,#5a32b4)"}" data-play="${escapeHTML(game.id)}">
        ${game.badge ? `<span class="cover-badge">${escapeHTML(game.badge)}</span>` : ""}
        <span class="cover-emoji">${escapeHTML(game.emoji || "🎮")}</span>
        <button class="favorite-button ${favorites.includes(game.id) ? "saved" : ""}" data-favorite="${escapeHTML(game.id)}" aria-label="Guardar favorito">${favorites.includes(game.id) ? "★" : "☆"}</button>
      </div>
      <div class="game-info">
        <h3>${escapeHTML(game.title)}</h3>
        <div class="game-meta"><span>${escapeHTML(game.category || "Otros")}</span><span>HTML5 · Gratis</span></div>
        <button class="play-button" data-play="${escapeHTML(game.id)}">▶ JUGAR</button>
      </div>
    </article>
  `).join("");
  if (GAMES.length && !list.length) {
    gameGrid.innerHTML = `<div class="empty-library" style="grid-column:1/-1"><div class="empty-icon">🔎</div><h3>No encontramos ese juego</h3><p>Probá con otro nombre o categoría.</p></div>`;
  }
  renderFavorites();
}
function renderFavorites() {
  const saved = GAMES.filter(game => favorites.includes(game.id));
  favoritesStrip.innerHTML = saved.length ? saved.map(game => `
    <div class="favorite-mini" data-play="${escapeHTML(game.id)}">
      <span class="mini-art" style="background:${game.background || "#eee6ff"}">${escapeHTML(game.emoji || "🎮")}</span>
      <b>${escapeHTML(game.title)}</b>
    </div>
  `).join("") : `<span class="favorites-empty">Todavía no guardaste favoritos. Tocá ☆ en cualquier juego.</span>`;
}
function toggleFavorite(id) {
  favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
  saveFavorites();
  renderGames();
}
function playGame(id) {
  const game = GAMES.find(item => item.id === id);
  if (!game) return;
  playerTitle.textContent = game.title;
  frame.src = game.folder;
  openGame.href = game.folder;
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("close-player").focus();
}
function closePlayer() {
  overlay.hidden = true;
  frame.src = "about:blank";
  document.body.style.overflow = "";
}
gameGrid.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) { toggleFavorite(favoriteButton.dataset.favorite); return; }
  const playTarget = event.target.closest("[data-play]");
  if (playTarget) playGame(playTarget.dataset.play);
});
favoritesStrip.addEventListener("click", event => {
  const target = event.target.closest("[data-play]");
  if (target) playGame(target.dataset.play);
});
searchInput.addEventListener("input", renderGames);
categoryRow.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  categoryRow.querySelectorAll(".category-chip").forEach(chip => chip.classList.toggle("active", chip === button));
  renderGames();
});
document.getElementById("close-player").addEventListener("click", closePlayer);
document.getElementById("fullscreen-button").addEventListener("click", () => {
  const target = document.getElementById("game-frame-wrap");
  if (target.requestFullscreen) target.requestFullscreen();
});
overlay.addEventListener("click", event => { if (event.target === overlay) closePlayer(); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !overlay.hidden) closePlayer();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault(); searchInput.focus();
  }
});
document.getElementById("year").textContent = new Date().getFullYear();
renderGames();
