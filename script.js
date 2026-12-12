/*
 LUCX GAME'S — catálogo mixto: juegos externos por URL y juegos HTML locales.
 Para agregar o editar juegos, modificá el array GAMES de abajo.
*/
const GAMES = [
  {
    id: "party-toons",
    title: "Party Toons",
    category: "Casual",
    type: "external",
    url: "https://ext.minijuegosgratis.com/party-toons/index.html",
    emoji: "🎉",
    description: "Minijuego multijugador de fiesta.",
    badge: "DESTACADO",
    background: "linear-gradient(135deg,#ffb64d,#ff6c9a)"
  },
  {
    id: "Baldi's Basics in Education and Learning",
    title: "Baldi's Basics in Education and Learning",
    category: "Terror",
    type: "local",
    url: "https://gamejolt.net/?token=8V8hXzd5LdXxeSKmGRga4vjwnFeA3f",
    emoji: "📏",
    description: "Un juego de una escuela donde te persigue baldi.",
    badge: "JUEGO LOCAL",
    background: "linear-gradient(135deg,#6adf55,#ffcc8a)"
  }
];

const $ = (selector) => document.querySelector(selector);
const grid = $("#game-grid"), search = $("#search"), count = $("#game-count");
const empty = $("#empty"), favoritesList = $("#favorites-list"), player = $("#player");
const frame = $("#game-frame"), playerName = $("#player-name"), openExternal = $("#open-external");
let category = "Todos";
let favorites = [];
try { favorites = JSON.parse(localStorage.getItem("lucx-games-favorites") || "[]"); } catch {}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function filteredGames() {
  const q = search.value.trim().toLocaleLowerCase("es");
  return GAMES.filter(g => (category === "Todos" || g.category === category) &&
    (`${g.title} ${g.category} ${g.description || ""}`).toLocaleLowerCase("es").includes(q));
}
function render() {
  count.textContent = GAMES.length;
  const list = filteredGames();
  empty.hidden = list.length !== 0;
  grid.innerHTML = list.map(g => `
    <article class="game-card">
      <div class="cover" style="background:${g.background || "linear-gradient(135deg,#8e64e8,#5a32b4)"}" data-play="${safeText(g.id)}">
        ${g.badge ? `<span class="badge">${safeText(g.badge)}</span>` : ""}
        <span class="emoji">${safeText(g.emoji || "🎮")}</span>
        <button class="fav-btn ${favorites.includes(g.id) ? "saved" : ""}" data-favorite="${safeText(g.id)}" aria-label="Guardar favorito">${favorites.includes(g.id) ? "★" : "☆"}</button>
      </div>
      <div class="game-info"><h3>${safeText(g.title)}</h3>
        <div class="meta"><span>${safeText(g.category || "Otros")}</span><span>${g.type === "local" ? "HTML5 · Local" : "Online · Externo"}</span></div>
        <button class="play" data-play="${safeText(g.id)}">▶ JUGAR</button>
      </div>
    </article>`).join("");
  renderFavorites();
}
function renderFavorites() {
  const saved = GAMES.filter(g => favorites.includes(g.id));
  favoritesList.innerHTML = saved.length ? saved.map(g => `
    <div class="favorite-mini" data-play="${safeText(g.id)}">
      <span class="mini-art" style="background:${g.background || "#eee6ff"}">${safeText(g.emoji || "🎮")}</span>
      <b>${safeText(g.title)}</b>
    </div>`).join("") : '<span class="muted">Todavía no guardaste favoritos. Tocá ☆ en cualquier juego.</span>';
}
function toggleFavorite(id) {
  favorites = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
  try { localStorage.setItem("lucx-games-favorites", JSON.stringify(favorites)); } catch {}
  render();
}
function play(id) {
  const game = GAMES.find(g => g.id === id);
  if (!game) return;
  playerName.textContent = game.title;
  const target = game.type === "external" ? game.url : game.url;
  frame.src = target;
  openExternal.href = target;
  openExternal.textContent = game.type === "external" ? "Abrir juego original ↗" : "Abrir aparte ↗";
  player.hidden = false;
  document.body.style.overflow = "hidden";
  $("#close").focus();
}
function closePlayer() {
  player.hidden = true;
  frame.src = "about:blank";
  document.body.style.overflow = "";
}
grid.addEventListener("click", e => {
  const fav = e.target.closest("[data-favorite]");
  if (fav) { toggleFavorite(fav.dataset.favorite); return; }
  const target = e.target.closest("[data-play]");
  if (target) play(target.dataset.play);
});
favoritesList.addEventListener("click", e => {
  const target = e.target.closest("[data-play]");
  if (target) play(target.dataset.play);
});
search.addEventListener("input", render);
$("#categories").addEventListener("click", e => {
  const chip = e.target.closest("[data-category]");
  if (!chip) return;
  category = chip.dataset.category;
  $("#categories").querySelectorAll(".chip").forEach(b => b.classList.toggle("active", b === chip));
  render();
});
$("#close").addEventListener("click", closePlayer);
$("#fullscreen").addEventListener("click", () => {
  const area = $("#frame-wrap");
  if (area.requestFullscreen) area.requestFullscreen();
});
player.addEventListener("click", e => { if (e.target === player) closePlayer(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !player.hidden) closePlayer();
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); search.focus(); }
});
$("#year").textContent = new Date().getFullYear();
render();
