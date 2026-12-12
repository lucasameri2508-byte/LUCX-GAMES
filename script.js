/* LUCX GAMES — catálogo de juegos externos y enlaces oficiales. */
const GAMES = [
  {
    "id": "party-toons",
    "title": "Party Toons",
    "category": "Casual",
    "type": "external",
    "url": "https://ext.minijuegosgratis.com/party-toons/index.html",
    "emoji": "🎉",
    "description": "Minijuego multijugador de fiesta.",
    "badge": "DESTACADO",
    "background": "linear-gradient(135deg,#ffb64d,#ff6c9a)",
    "cover": "ICONS/covers/party-toons.svg"
  },
  {
    "id": "baldis-basics",
    "title": "Baldi's Basics",
    "category": "Terror",
    "type": "link",
    "url": "https://gamejolt.com/games/baldisbasics/1046260",
    "emoji": "📏",
    "description": "Una aventura escolar de terror y acertijos.",
    "badge": "GAME JOLT",
    "background": "linear-gradient(135deg,#6adf55,#ffcc8a)",
    "cover": "ICONS/covers/baldis-basics.svg"
  },
  {
    "id": "granny",
    "title": "Granny",
    "category": "Terror",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/granny",
    "emoji": "👵",
    "description": "Escapá de la casa y resolvé sus acertijos.",
    "background": "linear-gradient(135deg,#442b38,#c75b55)",
    "cover": "ICONS/covers/granny.svg"
  },
  {
    "id": "gta-vice-city",
    "title": "GTA Vice City",
    "category": "Acción",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/gta-vice-city",
    "emoji": "🚘",
    "description": "Explorá una ciudad inspirada en los años 80.",
    "background": "linear-gradient(135deg,#ff7a55,#6c3bd1)",
    "cover": "ICONS/covers/gta-vice-city.svg"
  },
  {
    "id": "geometry-dash",
    "title": "Geometry Dash",
    "category": "Acción",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/geometry-dash",
    "emoji": "🟦",
    "description": "Saltá obstáculos al ritmo de la música.",
    "background": "linear-gradient(135deg,#00c7d9,#633bdb)",
    "cover": "ICONS/covers/geometry-dash.svg"
  },
  {
    "id": "five-nights-at-freddys",
    "title": "Five Nights at Freddy's",
    "category": "Terror",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/five-nights-at-freddys",
    "emoji": "🐻",
    "description": "Sobreviví a tu turno vigilando las cámaras.",
    "background": "linear-gradient(135deg,#28243f,#a64b62)",
    "cover": "ICONS/covers/five-nights-at-freddys.svg"
  },
  {
    "id": "super-mario-bros",
    "title": "Super Mario Bros",
    "category": "Aventura",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/super-mario-bros",
    "emoji": "🍄",
    "description": "Aventura clásica de plataformas.",
    "background": "linear-gradient(135deg,#e94736,#35a95c)",
    "cover": "ICONS/covers/super-mario-bros.svg"
  },
  {
    "id": "cuphead",
    "title": "Cuphead",
    "category": "Acción",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/cuphead",
    "emoji": "☕",
    "description": "Desafíos de plataformas con estilo de dibujos clásicos.",
    "background": "linear-gradient(135deg,#a33c31,#e2a34c)",
    "cover": "ICONS/covers/cuphead.svg"
  },
  {
    "id": "cat-mario",
    "title": "Cat Mario",
    "category": "Aventura",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/cat-mario",
    "emoji": "🐱",
    "description": "Una aventura de plataformas llena de sorpresas.",
    "background": "linear-gradient(135deg,#ffb64d,#e75b91)",
    "cover": "ICONS/covers/cat-mario.svg"
  },
  {
    "id": "five-nights-at-epsteins",
    "title": "Five Nights at Epstein's",
    "category": "Terror",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/five-nights-at-epsteins",
    "emoji": "🎭",
    "description": "Parodia de terror y supervivencia.",
    "background": "linear-gradient(135deg,#25243a,#a14d72)",
    "cover": "ICONS/covers/five-nights-at-epsteins.svg"
  },
  {
    "id": "brawl-stars",
    "title": "Brawl Stars",
    "category": "Acción",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/brawl-stars",
    "emoji": "⭐",
    "description": "Batallas rápidas con personajes y habilidades.",
    "background": "linear-gradient(135deg,#1c9ee8,#7347d8)",
    "cover": "ICONS/covers/brawl-stars.svg"
  },
  {
    "id": "deeeer-simulator",
    "title": "Deeeer Simulator",
    "category": "Casual",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/deeeer-simulator",
    "emoji": "🦌",
    "description": "Caos divertido protagonizado por un ciervo.",
    "background": "linear-gradient(135deg,#69b66b,#e4b34e)",
    "cover": "ICONS/covers/deeeer-simulator.svg"
  },
  {
    "id": "poppy-playtime",
    "title": "Poppy Playtime",
    "category": "Terror",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/poppy-playtime",
    "emoji": "🧸",
    "description": "Explorá una fábrica de juguetes misteriosa.",
    "background": "linear-gradient(135deg,#236d9a,#bd4d9a)",
    "cover": "ICONS/covers/poppy-playtime.svg"
  },
  {
    "id": "backrooms",
    "title": "Backrooms",
    "category": "Terror",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/backrooms",
    "emoji": "🚪",
    "description": "Encontrá la salida de un laberinto extraño.",
    "background": "linear-gradient(135deg,#c4a95e,#6b7651)",
    "cover": "ICONS/covers/backrooms.svg"
  },
  {
    "id": "happy-wheels",
    "title": "Happy Wheels",
    "category": "Acción",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/happy-wheels",
    "emoji": "🚲",
    "description": "Superá circuitos con físicas disparatadas.",
    "background": "linear-gradient(135deg,#62b6a4,#3c5f9e)",
    "cover": "ICONS/covers/happy-wheels.svg"
  },
  {
    "id": "the-baby-in-yellow",
    "title": "The Baby in Yellow",
    "category": "Terror",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/the-baby-in-yellow",
    "emoji": "👶",
    "description": "Completá tareas en una casa inquietante.",
    "background": "linear-gradient(135deg,#e6c94b,#b27b31)",
    "cover": "ICONS/covers/the-baby-in-yellow.svg"
  },
  {
    "id": "schoolboy-runaway",
    "title": "Schoolboy Runaway",
    "category": "Aventura",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/schoolboy-runaway",
    "emoji": "🎒",
    "description": "Planeá una escapada sin que te descubran.",
    "background": "linear-gradient(135deg,#4e8fca,#39527d)",
    "cover": "ICONS/covers/schoolboy-runaway.svg"
  },
  {
    "id": "openguessr-geo-guessing",
    "title": "OpenGuessr",
    "category": "Otros",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/openguessr-geo-guessing",
    "emoji": "🌍",
    "description": "Adiviná lugares explorando el mundo.",
    "background": "linear-gradient(135deg,#38a6a2,#5264c8)",
    "cover": "ICONS/covers/openguessr-geo-guessing.svg"
  },
  {
    "id": "hole-io",
    "title": "Hole.io",
    "category": "Casual",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/hole-io",
    "emoji": "🕳️",
    "description": "Controlá un agujero y absorbé objetos.",
    "background": "linear-gradient(135deg,#4e75df,#9a58d1)",
    "cover": "ICONS/covers/hole-io.svg"
  },
  {
    "id": "angry-birds",
    "title": "Angry Birds",
    "category": "Acción",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/angry-birds",
    "emoji": "🐦",
    "description": "Lanzá pájaros y derribá estructuras.",
    "background": "linear-gradient(135deg,#e94d45,#f0a23d)",
    "cover": "ICONS/covers/angry-birds.svg"
  },
  {
    "id": "bart-simpson-saw-game",
    "title": "Bart Simpson Saw Game",
    "category": "Aventura",
    "type": "external",
    "url": "https://www.minijuegos.com/embed/bart-simpson-saw-game",
    "emoji": "🛹",
    "description": "Resolvé acertijos en una aventura de Bart.",
    "background": "linear-gradient(135deg,#e2a82f,#e66a43)",
    "cover": "ICONS/covers/bart-simpson-saw-game.svg"
  }
];
const $ = (s) => document.querySelector(s);
const grid = $("#game-grid"), search = $("#search"), count = $("#game-count");
const empty = $("#empty"), favoritesList = $("#favorites-list"), player = $("#player");
const frame = $("#game-frame"), playerName = $("#player-name"), openExternal = $("#open-external");
let category = "Todos", favorites = [];
try { favorites = JSON.parse(localStorage.getItem("lucx-games-favorites") || "[]"); } catch {}
function safeText(v) { return String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function filteredGames() {
  const q = search.value.trim().toLocaleLowerCase("es");
  return GAMES.filter(g => (category === "Todos" || g.category === category) && (`${g.title} ${g.category} ${g.description || ""}`).toLocaleLowerCase("es").includes(q));
}
function render() {
  count.textContent = GAMES.length;
  const list = filteredGames(); empty.hidden = list.length !== 0;
  grid.innerHTML = list.map(g => `
    <article class="game-card">
      <div class="cover" data-play="${safeText(g.id)}" style="background:${g.background || "#7650c9"}">
        <img src="${safeText(g.cover || "")}" alt="Portada de ${safeText(g.title)}" loading="lazy" onerror="this.hidden=true">
        ${g.badge ? `<span class="badge">${safeText(g.badge)}</span>` : ""}
        <button class="fav-btn ${favorites.includes(g.id) ? "saved" : ""}" data-favorite="${safeText(g.id)}" aria-label="Guardar favorito">${favorites.includes(g.id) ? "★" : "☆"}</button>
      </div>
      <div class="game-info"><h3>${safeText(g.title)}</h3><div class="meta"><span>${safeText(g.category)}</span><span>${g.type === "link" ? "Game Jolt" : "Online · HTML5"}</span></div>
      <p class="game-description">${safeText(g.description || "")}</p><button class="play" data-play="${safeText(g.id)}">▶ JUGAR</button></div>
    </article>`).join("");
  renderFavorites();
}
function renderFavorites() {
 const saved=GAMES.filter(g=>favorites.includes(g.id));
 favoritesList.innerHTML=saved.length?saved.map(g=>`<div class="favorite-mini" data-play="${safeText(g.id)}"><img class="mini-art" src="${safeText(g.cover)}" alt=""><b>${safeText(g.title)}</b></div>`).join(""):'<span class="muted">Todavía no guardaste favoritos. Tocá ☆ en cualquier juego.</span>';
}
function toggleFavorite(id) { favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id]; try{localStorage.setItem("lucx-games-favorites",JSON.stringify(favorites));}catch{} render(); }
function play(id) {
 const g=GAMES.find(x=>x.id===id); if(!g)return;
 playerName.textContent=g.title; openExternal.href=g.url;
 if(g.type==="link") {
   frame.src="about:blank"; player.hidden=false; document.body.style.overflow="hidden";
   $("#frame-message").hidden=false; $("#frame-wrap").classList.add("link-only");
   openExternal.textContent="Abrir en Game Jolt ↗"; $("#close").focus(); return;
 }
 $("#frame-message").hidden=true; $("#frame-wrap").classList.remove("link-only");
 frame.src=g.url; openExternal.textContent="Abrir juego original ↗";
 player.hidden=false; document.body.style.overflow="hidden"; $("#close").focus();
}
function closePlayer(){player.hidden=true;frame.src="about:blank";document.body.style.overflow="";}
grid.addEventListener("click",e=>{const f=e.target.closest("[data-favorite]");if(f){toggleFavorite(f.dataset.favorite);return;}const p=e.target.closest("[data-play]");if(p)play(p.dataset.play);});
favoritesList.addEventListener("click",e=>{const p=e.target.closest("[data-play]");if(p)play(p.dataset.play);});
search.addEventListener("input",render);
$("#categories").addEventListener("click",e=>{const c=e.target.closest("[data-category]");if(!c)return;category=c.dataset.category;$("#categories").querySelectorAll(".chip").forEach(b=>b.classList.toggle("active",b===c));render();});
$("#close").addEventListener("click",closePlayer);
$("#fullscreen").addEventListener("click",()=>{const a=$("#frame-wrap");if(a.requestFullscreen)a.requestFullscreen();});
player.addEventListener("click",e=>{if(e.target===player)closePlayer();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!player.hidden)closePlayer();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus();}});
$("#year").textContent=new Date().getFullYear(); render();
