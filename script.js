/* LUCX GAMES — catálogo, reproductor y preferencias locales. */
const C = "ICONS/covers/";
const PROVIDERS = {
  minijuegos: {label:"Minijuegos", icon:"🎮"},
  poki: {label:"Poki", icon:"🟣"},
  crazygames: {label:"CrazyGames", icon:"🟠"},
  scratch: {label:"Scratch", icon:"🟢"},
  gamearter: {label:"GameArter", icon:"🎯"}
};

const LOCAL_GAMES = [
  {id:"party-toons",title:"Party Toons",category:"Casual",provider:"minijuegos",type:"external",url:"https://ext.minijuegosgratis.com/party-toons/index.html",description:"Minijuego multijugador de fiesta.",badge:"DESTACADO",background:"linear-gradient(135deg,#ffb64d,#ff6c9a)",cover:C+"party-toons.png"},
  {id:"baldis-basics",title:"Baldi's Basics",category:"Terror",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/baldis-basics-in-education-and-learning",description:"Una aventura escolar de terror y acertijos.",background:"linear-gradient(135deg,#6adf55,#ffcc8a)",cover:C+"baldis-basics.png"},
  {id:"granny",title:"Granny",category:"Terror",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/granny",fallback:"https://www.minijuegos.com/juego/granny",description:"Escapá de la casa y resolvé sus acertijos.",background:"linear-gradient(135deg,#442b38,#c75b55)",cover:C+"granny.png"},
  {id:"gta-vice-city",title:"GTA Vice City",category:"Acción",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/gta-vice-city",description:"Explorá una ciudad inspirada en los años 80.",background:"linear-gradient(135deg,#ff7a55,#6c3bd1)",cover:C+"gta-vice-city.png"},
  {id:"geometry-dash",title:"Geometry Dash",category:"Acción",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/geometry-dash",description:"Saltá obstáculos al ritmo de la música.",background:"linear-gradient(135deg,#00c7d9,#633bdb)",cover:C+"geometry-dash.png"},
  {id:"five-nights-at-freddys",title:"Five Nights at Freddy's",category:"Terror",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/five-nights-at-freddys",description:"Sobreviví a tu turno vigilando las cámaras.",background:"linear-gradient(135deg,#28243f,#a64b62)",cover:C+"five-nights-at-freddys.png"},
  {id:"super-mario-bros",title:"Super Mario Bros",category:"Aventura",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/super-mario-bros",description:"Aventura clásica de plataformas.",background:"linear-gradient(135deg,#e94736,#35a95c)",cover:C+"super-mario-bros.png"},
  {id:"cuphead",title:"Cuphead",category:"Acción",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/cuphead",description:"Desafíos de plataformas con estilo de dibujos clásicos.",background:"linear-gradient(135deg,#a33c31,#e2a34c)",cover:C+"cuphead.png"},
  {id:"cat-mario",title:"Cat Mario",category:"Aventura",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/cat-mario",description:"Una aventura de plataformas llena de sorpresas.",background:"linear-gradient(135deg,#ffb64d,#e75b91)",cover:C+"cat-mario.png"},
  {id:"five-nights-at-epsteins",title:"Five Nights at Epstein's",category:"Terror",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/five-nights-at-epsteins",description:"Parodia de terror y supervivencia.",background:"linear-gradient(135deg,#25243a,#a14d72)",cover:C+"five-nights-at-epsteins.png"},
  {id:"brawl-stars",title:"Brawl Stars",category:"Acción",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/brawl-stars",fallback:"https://www.minijuegos.com/juego/brawl-stars",description:"Batallas rápidas con personajes y habilidades.",background:"linear-gradient(135deg,#1c9ee8,#7347d8)",cover:C+"brawl-stars.png"},
  {id:"deeeer-simulator",title:"Deeeer Simulator",category:"Casual",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/deeeer-simulator",description:"Caos divertido protagonizado por un ciervo.",background:"linear-gradient(135deg,#69b66b,#e4b34e)",cover:C+"deeeer-simulator.png"},
  {id:"poppy-playtime",title:"Poppy Playtime",category:"Terror",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/poppy-playtime",description:"Explorá una fábrica de juguetes misteriosa.",background:"linear-gradient(135deg,#236d9a,#bd4d9a)",cover:C+"poppy-playtime.png"},
  {id:"backrooms",title:"Backrooms",category:"Terror",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/backrooms",description:"Encontrá la salida de un laberinto extraño.",background:"linear-gradient(135deg,#c4a95e,#6b7651)",cover:C+"backrooms.png"},
  {id:"happy-wheels",title:"Happy Wheels",category:"Acción",provider:"minijuegos",type:"external",url:"https://totaljerkface.com/happy_wheels.tjf",description:"Superá circuitos con físicas disparatadas.",badge:"OFICIAL",forceFullscreen:true,background:"linear-gradient(135deg,#62b6a4,#3c5f9e)",cover:C+"happy-wheels.png"},
  {id:"the-baby-in-yellow",title:"The Baby in Yellow",category:"Terror",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/the-baby-in-yellow",description:"Completá tareas en una casa inquietante.",background:"linear-gradient(135deg,#e6c94b,#b27b31)",cover:C+"the-baby-in-yellow.png"},
  {id:"schoolboy-runaway",title:"Schoolboy Runaway",category:"Aventura",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/schoolboy-runaway",fallback:"https://www.minijuegos.com/juego/schoolboy-runaway",description:"Planeá una escapada sin que te descubran.",background:"linear-gradient(135deg,#4e8fca,#39527d)",cover:C+"schoolboy-runaway.png"},
  {id:"openguessr-geo-guessing",title:"OpenGuessr",category:"Otros",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/openguessr-geo-guessing",description:"Adiviná lugares explorando el mundo.",background:"linear-gradient(135deg,#38a6a2,#5264c8)",cover:C+"openguessr-geo-guessing.png"},
  {id:"hole-io",title:"Hole.io",category:"Casual",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/hole-io",description:"Controlá un agujero y absorbé objetos.",background:"linear-gradient(135deg,#4e75df,#9a58d1)",cover:C+"hole-io.png"},
  {id:"angry-birds",title:"Angry Birds",category:"Acción",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/angry-birds",description:"Lanzá pájaros y derribá estructuras.",background:"linear-gradient(135deg,#e94d45,#f0a23d)",cover:C+"angry-birds.png"},
  {id:"bart-simpson-saw-game",title:"Bart Simpson Saw Game",category:"Aventura",provider:"minijuegos",type:"external",url:"https://www.minijuegos.com/embed/bart-simpson-saw-game",description:"Resolvé acertijos en una aventura de Bart.",background:"linear-gradient(135deg,#e2a82f,#e66a43)",cover:C+"bart-simpson-saw-game.png"},

  {id:"plonky",title:"Plonky",category:"Aventura",provider:"poki",type:"external",url:"https://poki.com/es/g/plonky",embedUrl:"https://games.poki.com/458768/985f23e7-e73f-40f0-ba38-134a66989dcb",description:"Resolvé puzles usando la física y el entorno.",background:"linear-gradient(135deg,#58c7ef,#6d55da)",cover:"https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=1200,height=1200,fit=cover,f=png/4d646bfabbb46a408fee7b1325b25200/plonky-logo.png"},
  {id:"party-time",title:"Party Time",category:"Casual",provider:"poki",type:"external",url:"https://poki.com/es/g/party-time",description:"Carrera de obstáculos colorida y rápida.",background:"linear-gradient(135deg,#ffba4b,#ef68ac)",cover:"https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=1200,height=1200,fit=cover,f=png/1c711fe53972619adfcdcf557b335f65/party-time-logo.png"},
  {id:"67-game",title:"67 Game",category:"Acción",provider:"poki",type:"external",url:"https://poki.com/es/g/67-game",description:"Superá niveles contrarreloj con reflejos rápidos.",background:"linear-gradient(135deg,#20243e,#ed4e75)",cover:"https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=1200,height=1200,fit=cover,f=png/94c02f4d09fc4a4dc0fdcbc71bfe5fba/67-game-logo.png"},
  {id:"hide-and-paint",title:"Hide and Paint",category:"Casual",provider:"poki",type:"external",url:"https://poki.com/es/g/hide-and-paint",description:"Escondete, pintate y camuflate para ganar.",background:"linear-gradient(135deg,#4bce9c,#5b69e7)",cover:"https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=1200,height=1200,fit=cover,f=png/b9471cc178d916958fdcc307e9204907/hide-and-paint-logo.png"},
  {id:"hide-and-seek-escape-games",title:"Hide and Seek",category:"Aventura",provider:"poki",type:"external",url:"https://poki.com/es/g/hide-and-seek-escape-games",description:"Elegí ser escondido o buscador y escapá.",background:"linear-gradient(135deg,#f5a65d,#7862dd)",cover:"https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=1200,height=1200,fit=cover,f=png/d735bd780d51c9a8aa21b33eafb65dcf/hide-and-seek-escape-games-logo.png"},

  {id:"bloxdhop-io",title:"Bloxd.io",category:"Aventura",provider:"crazygames",type:"external",url:"https://www.crazygames.com/es/game/bloxdhop-io",embedUrl:"https://games.crazygames.com/es_ES/bloxdhop-io/index.html?v=2.17",description:"Construí, explorá y competí en mundos estilo voxel.",background:"linear-gradient(135deg,#49b7a0,#3f68cf)",cover:"https://imgs.crazygames.com/bloxdhop-io_16x9/20261027023447/bloxdhop-io_16x9-cover.png?metadata=none&quality=100&width=1200&height=630&fit=crop"},
  {id:"buildnow-gg",title:"BuildNow GG",category:"Acción",provider:"crazygames",type:"external",url:"https://www.crazygames.com/es/game/buildnow-gg",embedUrl:"https://games.crazygames.com/es_ES/buildnow-gg/index.html?v=2.17",description:"Construí y dispará en combates online.",background:"linear-gradient(135deg,#f57956,#5547c9)",cover:"https://imgs.crazygames.com/buildnow-gg_16x9/20251229084241/buildnow-gg_16x9-cover?metadata=none&quality=100&width=1200&height=630&fit=crop"},
  {id:"geometry-dash-online",title:"Geometry Dash Online",category:"Acción",provider:"crazygames",type:"external",url:"https://www.crazygames.com/es/game/geometry-dash-online",embedUrl:"https://games.crazygames.com/es_ES/geometry-dash-online/index.html?metadata=none",description:"Saltá al ritmo de la música y evitá los obstáculos.",background:"linear-gradient(135deg,#19c5da,#633bdb)",cover:"https://imgs.crazygames.com/games/geometry-dash-online/cover_16x9-1732744370399.png?metadata=none&quality=100&width=1200&height=630&fit=crop"},
  {id:"fragen",title:"Fragen",category:"Acción",provider:"crazygames",type:"external",url:"https://www.crazygames.com/es/game/fragen",embedUrl:"https://games.crazygames.com/es_ES/fragen/index.html?metadata=none",description:"Disparos en primera persona para jugar solo o con amigos.",background:"linear-gradient(135deg,#3e5775,#e55c5b)",cover:"https://imgs.crazygames.com/fragen_16x9/20251022094210/fragen_16x9-cover?metadata=none&quality=100&width=1200&height=630&fit=crop"},

  {id:"open-packs-lucx-beta",title:"Open Packs Lucx BETA 2.0.0",category:"Otros",provider:"scratch",type:"scratch",url:"https://scratch.mit.edu/projects/1327021554/",embedUrl:"https://scratch.mit.edu/projects/1327021554/embed/?autostart=true",description:"Abrí sobres y conseguí memes.",badge:"SCRATCH",compact:true,background:"linear-gradient(135deg,#f6cb45,#f06b9a)",cover:C+"open-packs-lucx-beta.png"}
];

// Evita duplicados aunque se agreguen juegos desde varias fuentes.
let UNIQUE_GAMES = [...new Map(LOCAL_GAMES.map(g => [g.id || g.embedUrl || g.url, g])).values()];
const GAMEARTER_API = "https://www.gamearter.com/api/v1/catalog/games";
const GAMEARTER_PAGE_SIZE = 200;
let gamearterTotal = 0, gamearterNextOffset = 0, gamearterLoading = false, gamearterDone = false;
function normalizeGameArterGame(g){
  const categoryMap={action:"Acción",adventure:"Aventura",arcade:"Acción",casual:"Casual",horror:"Terror",puzzle:"Otros",racing:"Acción",sports:"Acción",strategy:"Aventura"};
  const rawCategory=(g.genres||g.categories||[])[0]||"Otros";
  return {id:"gamearter:"+g.slug,title:g.name||g.slug,category:categoryMap[rawCategory]||"Otros",provider:"gamearter",type:"external",url:"https://www.gamearter.com/game/"+encodeURIComponent(g.slug)+"/",embedUrl:"https://www.gamearter.com/game/"+encodeURIComponent(g.slug)+"/",description:g.description||"Juego HTML5 disponible en GameArter.",background:"linear-gradient(135deg,#28b9a4,#5367df)",cover:g.thumbnail||("https://www.gamearter.com/game/"+encodeURIComponent(g.slug)+"/thumbnails/image460x344.jpg.webp")};
}
async function loadGameArterPage(){
  if(gamearterLoading||gamearterDone)return;
  gamearterLoading=true;
  if(catalogStatus)catalogStatus.textContent="Cargando juegos de GameArter…";
  try{
    const r=await fetch(`${GAMEARTER_API}?limit=${GAMEARTER_PAGE_SIZE}&offset=${gamearterNextOffset}`);
    if(!r.ok)throw new Error("GameArter respondió "+r.status);
    const data=await r.json();
    gamearterTotal=data.total||0;
    const incoming=(data.games||[]).map(normalizeGameArterGame);
    UNIQUE_GAMES=[...new Map([...UNIQUE_GAMES,...incoming].map(g=>[g.id||g.embedUrl||g.url,g])).values()];
    gamearterNextOffset=data.next_offset??(gamearterNextOffset+incoming.length);
    gamearterDone=!incoming.length||gamearterNextOffset>=gamearterTotal;
    render();
  }catch(error){if(catalogStatus)catalogStatus.textContent="No se pudo cargar GameArter ahora. Probá de nuevo.";console.error(error)}
  finally{gamearterLoading=false;updateCatalogStatus()}
}
function updateCatalogStatus(){
  if(!catalogStatus||!loadMore)return;
  const loaded=UNIQUE_GAMES.filter(g=>g.provider==="gamearter").length;
  catalogStatus.textContent=gamearterTotal?`Mostrando ${loaded} de ${gamearterTotal} juegos de GameArter${gamearterDone?"":" · hay más para cargar"}`:"Catálogo local listo";
  loadMore.hidden=gamearterDone||!gamearterTotal;
  loadMore.disabled=gamearterLoading;
  loadMore.textContent=gamearterLoading?"Cargando…":"Cargar más juegos";
}
const $=s=>document.querySelector(s), grid=$("#game-grid"), search=$("#search"), count=$("#game-count"), empty=$("#empty"), favoritesList=$("#favorites-list"), player=$("#player"), frame=$("#game-frame"), playerName=$("#player-name"), openExternal=$("#open-external"), message=$("#frame-message"), scratchStart=$("#scratch-start"), frameWrap=$("#frame-wrap"), playerStatus=$("#player-status"), themeToggle=$("#theme-toggle");
const loadMore=$("#load-more"), catalogStatus=$("#catalog-status");
let category="Todos", provider="Todos", favorites=[];
try{favorites=JSON.parse(localStorage.getItem("lucx-games-favorites")||"[]")}catch{}
const savedTheme=localStorage.getItem("lucx-games-theme"); if(savedTheme)document.body.dataset.theme=savedTheme;
function updateThemeIcon(){themeToggle.textContent=document.body.dataset.theme==="dark"?"☀":"☾";themeToggle.title=document.body.dataset.theme==="dark"?"Usar modo claro":"Usar modo oscuro"}
updateThemeIcon(); themeToggle.addEventListener("click",()=>{document.body.dataset.theme=document.body.dataset.theme==="dark"?"light":"dark";localStorage.setItem("lucx-games-theme",document.body.dataset.theme);updateThemeIcon()});
function safeText(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function providerName(id){return PROVIDERS[id]?.label||id}
function filteredGames(){const q=search.value.trim().toLocaleLowerCase("es");return UNIQUE_GAMES.filter(g=>(category==="Todos"||g.category===category)&&(provider==="Todos"||g.provider===provider)&&(`${g.title} ${g.category} ${g.type} ${providerName(g.provider)} ${g.description||""}`).toLocaleLowerCase("es").includes(q))}
function render(){count.textContent=gamearterTotal?UNIQUE_GAMES.length+Math.max(0,gamearterTotal-UNIQUE_GAMES.filter(g=>g.provider==="gamearter").length):UNIQUE_GAMES.length;const list=filteredGames();empty.hidden=list.length!==0;grid.innerHTML=list.map(g=>`<article class="game-card"><div class="cover" data-play="${safeText(g.id)}" style="background:${g.background||"#7650c9"}"><img src="${safeText(g.cover||"")}" alt="Portada de ${safeText(g.title)}" loading="lazy" onerror="this.hidden=true">${g.badge?`<span class="badge">${safeText(g.badge)}</span>`:""}<span class="provider-badge">${safeText(PROVIDERS[g.provider]?.icon||"🎮")} ${safeText(providerName(g.provider))}</span><button class="fav-btn ${favorites.includes(g.id)?"saved":""}" data-favorite="${safeText(g.id)}" aria-label="Guardar favorito">${favorites.includes(g.id)?"★":"☆"}</button></div><div class="game-info"><h3>${safeText(g.title)}</h3><div class="meta"><span>${safeText(g.category)}</span><span>${g.type==="scratch"?"Scratch · HTML5":"Online · HTML5"}</span></div><p class="game-description">${safeText(g.description||"")}</p><button class="play" data-play="${safeText(g.id)}">▶ JUGAR</button></div></article>`).join("");renderFavorites();updateCatalogStatus()}
function renderFavorites(){const saved=UNIQUE_GAMES.filter(g=>favorites.includes(g.id));favoritesList.innerHTML=saved.length?saved.map(g=>`<div class="favorite-mini" data-play="${safeText(g.id)}"><img class="mini-art" src="${safeText(g.cover||"")}" alt=""><b>${safeText(g.title)}</b></div>`).join(""):"<span class=\"muted\">Todavía no guardaste favoritos. Tocá ☆ en cualquier juego.</span>"}
function toggleFavorite(id){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];try{localStorage.setItem("lucx-games-favorites",JSON.stringify(favorites))}catch{}render()}
function fullscreenGame(){if(document.fullscreenElement){document.exitFullscreen?.().catch(()=>{});return}const target=frame.requestFullscreen?frame:player;target.requestFullscreen?.().catch(()=>frameWrap.requestFullscreen?.().catch(()=>{}))}
function showPlayer(g){playerName.textContent=g.title;openExternal.href=g.url;player.hidden=false;document.body.style.overflow="hidden";frameWrap.classList.toggle("compact-player",!!g.compact);frameWrap.classList.remove("scratch-mode");message.hidden=true;scratchStart.hidden=true;frame.src="about:blank";playerStatus.textContent="🎮 ¡Que te diviertas!";if(g.type==="scratch"){frameWrap.classList.add("scratch-mode");frame.src=g.embedUrl;message.innerHTML="Scratch controla el inicio dentro de su reproductor oficial. Si no comienza solo, usá el botón para iniciar o abrilo en Scratch.";message.hidden=false;scratchStart.hidden=false;openExternal.textContent="Abrir en Scratch ↗";playerStatus.textContent="🟢 Juego Scratch oficial"}else{frame.src=g.embedUrl||g.url;openExternal.textContent=g.embedUrl?"Abrir página del juego ↗":"Abrir juego original ↗";playerStatus.textContent=g.provider==="poki"?"🟣 Poki: si bloquea el iframe, usá el enlace original":"🎮 Reproductor externo oficial"}$("#close").focus();if(g.forceFullscreen)fullscreenGame()}
function play(id){const g=UNIQUE_GAMES.find(x=>x.id===id);if(g)showPlayer(g)}
function closePlayer(){if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});player.hidden=true;frame.src="about:blank";document.body.style.overflow=""}
grid.addEventListener("click",e=>{const f=e.target.closest("[data-favorite]");if(f){e.stopPropagation();toggleFavorite(f.dataset.favorite);return}const p=e.target.closest("[data-play]");if(p)play(p.dataset.play)});favoritesList.addEventListener("click",e=>{const p=e.target.closest("[data-play]");if(p)play(p.dataset.play)});
scratchStart.addEventListener("click",()=>{const g=UNIQUE_GAMES.find(x=>x.type==="scratch");if(g){frame.src=g.embedUrl+"&t="+Date.now();message.hidden=true;scratchStart.hidden=true;frame.focus()}});search.addEventListener("input",render);
$("#categories").addEventListener("click",e=>{const c=e.target.closest("[data-category]");if(!c)return;category=c.dataset.category;$("#categories").querySelectorAll(".chip").forEach(b=>b.classList.toggle("active",b===c));render()});
$("#providers")?.addEventListener("click",e=>{const c=e.target.closest("[data-provider]");if(!c)return;provider=c.dataset.provider;$("#providers").querySelectorAll(".chip").forEach(b=>b.classList.toggle("active",b===c));render()});
$("#close").addEventListener("click",closePlayer);$("#fullscreen").addEventListener("click",fullscreenGame);player.addEventListener("click",e=>{if(e.target===player)closePlayer()});frame.addEventListener("load",()=>message.classList.remove("loading"));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!player.hidden&&!document.fullscreenElement)closePlayer();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus()}});document.addEventListener("fullscreenchange",()=>{$("#fullscreen").textContent=document.fullscreenElement?"×":"⛶"});$("#year").textContent=new Date().getFullYear();
loadMore?.addEventListener("click",loadGameArterPage);
render();
loadGameArterPage();
