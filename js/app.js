/* ============================================================
   APP.JS — logique du site (routing, player, filtres, animations)
   Tu n'as normalement pas besoin de toucher ce fichier.
   Pour changer le contenu -> js/beats-data.js
   Pour changer les couleurs/polices -> css/style.css
   ============================================================ */

/* ---------- helpers ---------- */
const $  = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];

function coverFallback(title){
  const el = document.createElement("div");
  el.className = "cover-fallback";
  el.textContent = title.slice(0,2).toUpperCase();
  return el;
}

/* ============================================================
   ROUTER (mono-page, hash-based, marche direct sur GitHub Pages)
   ============================================================ */
const ROUTES = ["accueil","prods","contact","mentions-legales","cgv","confidentialite"];

function router(){
  let route = location.hash.replace("#/","") || "accueil";
  if(!ROUTES.includes(route)) route = "accueil";

  $$(".view").forEach(v => v.classList.remove("active"));
  const target = $("#view-" + route);
  if(target) target.classList.add("active");

  $$("nav.main-nav a, .mobile-nav a").forEach(a=>{
    a.classList.toggle("active", a.dataset.route === route);
  });

  closeMobileNav();
  window.scrollTo({top:0, behavior:"instant" in window ? "instant" : "auto"});
  initReveal();
}
window.addEventListener("hashchange", router);

/* ============================================================
   MOBILE NAV
   ============================================================ */
function closeMobileNav(){ $(".mobile-nav")?.classList.remove("open"); }
function initMobileNav(){
  $(".burger")?.addEventListener("click", ()=>{
    $(".mobile-nav").classList.toggle("open");
  });
}

/* ============================================================
   SCROLL REVEAL (subtil, respecte prefers-reduced-motion)
   ============================================================ */
function initReveal(){
  const els = $$(".reveal:not(.in)");
  if(!("IntersectionObserver" in window)){ els.forEach(e=>e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold:.15 });
  els.forEach(e=>io.observe(e));
}

/* ============================================================
   PLAYER — YouTube IFrame API, reste monte dans le DOM
   donc la lecture ne coupe pas quand on change de vue
   ============================================================ */
let ytPlayer = null;
let ytReady = false;
let currentBeat = null;
let isPlaying = false;

function loadYouTubeAPI(){
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
}
window.onYouTubeIframeAPIReady = function(){
  ytPlayer = new YT.Player("yt-player-mount", {
    height: "1", width: "1",
    playerVars: { autoplay:0, controls:0, disablekb:1, playsinline:1 },
    events: {
      onReady: ()=>{ ytReady = true; },
      onStateChange: onPlayerStateChange
    }
  });
};

function onPlayerStateChange(e){
  isPlaying = e.data === YT.PlayerState.PLAYING;
  updatePlayButtons();
  if(isPlaying) tickProgress();
}

function playBeat(beat){
  currentBeat = beat;
  const bar = $(".player-bar");
  bar.classList.add("active");
  $(".player-info .t").textContent = beat.title;
  $(".player-info .s").textContent = beat.artistRef;
  $(".player-cover").innerHTML = "";
  $(".player-cover").appendChild(coverFallback(beat.title));

  if(ytReady && beat.youtubeId && beat.youtubeId !== "VIDEO_ID_ICI"){
    ytPlayer.loadVideoById(beat.youtubeId);
  }
  updatePlayButtons();
}

function togglePlay(){
  if(!currentBeat) return;
  if(isPlaying){ ytPlayer.pauseVideo(); } else { ytPlayer.playVideo(); }
}

function updatePlayButtons(){
  $$(".play-btn").forEach(btn=>{
    const same = currentBeat && btn.dataset.id === currentBeat.id;
    btn.classList.toggle("playing", !!(same && isPlaying));
    btn.textContent = (same && isPlaying) ? "❚❚" : "▶";
  });
  const mainBtn = $(".player-controls .play-toggle");
  if(mainBtn) mainBtn.textContent = isPlaying ? "❚❚" : "▶";
}

function tickProgress(){
  if(!isPlaying || !ytPlayer || !ytPlayer.getDuration) return;
  const dur = ytPlayer.getDuration() || 0;
  const cur = ytPlayer.getCurrentTime() || 0;
  const pct = dur ? (cur/dur)*100 : 0;
  const fill = $(".player-progress .fill");
  if(fill) fill.style.width = pct + "%";
  if(isPlaying) requestAnimationFrame(tickProgress);
}

function initPlayerControls(){
  loadYouTubeAPI();
  $(".player-controls .play-toggle")?.addEventListener("click", togglePlay);
  $(".player-progress")?.addEventListener("click", (e)=>{
    if(!ytPlayer || !ytPlayer.getDuration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    ytPlayer.seekTo(pct * ytPlayer.getDuration(), true);
  });
}

/* ============================================================
   CATALOGUE — tracklist + filtres
   ============================================================ */
function allTags(){
  const t = new Set();
  BEATS.forEach(b=>b.tags.forEach(x=>t.add(x)));
  return [...t].sort();
}

function renderTracklist(list){
  const wrap = $("#tracklist");
  wrap.innerHTML = "";
  if(!list.length){
    wrap.innerHTML = `<p class="form-note" style="padding-block:2rem">Aucune prod ne correspond a ta recherche.</p>`;
    return;
  }
  list.forEach((b, i)=>{
    const row = document.createElement("div");
    row.className = "track-row reveal";
    row.innerHTML = `
      <div class="idx">${String(i+1).padStart(2,"0")}</div>
      <div class="cov"></div>
      <button class="play-btn" data-id="${b.id}" aria-label="Ecouter ${b.title}">▶</button>
      <div class="title">${b.title}<small>${b.artistRef}</small></div>
      <div class="spec">${b.bpm} BPM · ${b.key}</div>
      <div class="price">${b.freeNonProfit ? "Gratuit*" : "Achat"}</div>
    `;
    row.querySelector(".cov").appendChild(coverFallback(b.title));
    row.querySelector(".play-btn").addEventListener("click", (ev)=>{
      ev.stopPropagation();
      if(currentBeat && currentBeat.id === b.id){ togglePlay(); }
      else { playBeat(b); }
    });
    row.addEventListener("click", ()=> openModal(b));
    wrap.appendChild(row);
  });
  initReveal();
}

function applyFilters(){
  const q = ($("#search-input")?.value || "").toLowerCase().trim();
  const activeTag = $(".filter-chip.active")?.dataset.tag || "all";
  const filtered = BEATS.filter(b=>{
    const matchTag = activeTag === "all" || b.tags.includes(activeTag);
    const hay = (b.title + " " + b.artistRef + " " + b.tags.join(" ")).toLowerCase();
    const matchQ = !q || hay.includes(q);
    return matchTag && matchQ;
  });
  renderTracklist(filtered);
}

function initCatalog(){
  renderTracklist(BEATS);

  const chipsWrap = $("#tag-filters");
  const chips = ["all", ...allTags()];
  chipsWrap.innerHTML = chips.map(t=>
    `<button class="filter-chip${t==="all"?" active":""}" data-tag="${t}">${t === "all" ? "Tout" : t}</button>`
  ).join("");
  $$(".filter-chip", chipsWrap).forEach(c=>{
    c.addEventListener("click", ()=>{
      $$(".filter-chip", chipsWrap).forEach(x=>x.classList.remove("active"));
      c.classList.add("active");
      applyFilters();
    });
  });
  $("#search-input")?.addEventListener("input", applyFilters);
}

/* ============================================================
   LA ROUE — carousel des prods a la une (accueil)
   ============================================================ */
function initWheel(){
  const wheel = $("#featured-wheel");
  if(!wheel) return;
  wheel.innerHTML = "";
  BEATS.forEach(b=>{
    const card = document.createElement("div");
    card.className = "wheel-card";
    card.innerHTML = `
      <div class="cover"></div>
      <div class="tag">${b.freeNonProfit ? "Free NP" : "Type Beat"}</div>
      <div class="meta">
        <div class="name">${b.title}</div>
        <div class="sub">${b.bpm} BPM · ${b.key}</div>
      </div>
    `;
    card.querySelector(".cover").appendChild(coverFallback(b.title));
    card.addEventListener("click", ()=>{ playBeat(b); location.hash = "#/prods"; });
    wheel.appendChild(card);
  });

  const cards = () => $$(".wheel-card", wheel);
  function highlightCenter(){
    const center = wheel.scrollLeft + wheel.clientWidth/2;
    let closest = null, min = Infinity;
    cards().forEach(c=>{
      const mid = c.offsetLeft + c.offsetWidth/2;
      const d = Math.abs(mid - center);
      if(d < min){ min = d; closest = c; }
    });
    cards().forEach(c=>c.classList.toggle("is-center", c === closest));
  }
  wheel.addEventListener("scroll", ()=>requestAnimationFrame(highlightCenter));
  highlightCenter();

  $(".wheel-nav .prev")?.addEventListener("click", ()=> wheel.scrollBy({left:-230, behavior:"smooth"}));
  $(".wheel-nav .next")?.addEventListener("click", ()=> wheel.scrollBy({left:230, behavior:"smooth"}));
}

/* ============================================================
   MODAL — fiche detail + licences
   ============================================================ */
function openModal(beat){
  const backdrop = $("#beat-modal");
  $("#modal-title").textContent = beat.title;
  $("#modal-sub").textContent = `${beat.artistRef} — ${beat.bpm} BPM · ${beat.key}`;
  const grid = $("#modal-licenses");
  grid.innerHTML = LICENSES.map(l=>{
    const price = beat.prices?.[l.key];
    if(price == null) return "";
    return `<div class="license-card">
      <div class="lname">${l.name}</div>
      <div class="lprice">${price}€</div>
      <div class="form-note">${l.desc}</div>
    </div>`;
  }).join("");
  $("#modal-play").onclick = ()=> playBeat(beat);
  $("#modal-contact").href = `#/contact`;
  backdrop.classList.add("open");
}
function initModal(){
  $("#beat-modal .modal-close")?.addEventListener("click", ()=> $("#beat-modal").classList.remove("open"));
  $("#beat-modal")?.addEventListener("click", (e)=>{ if(e.target.id === "beat-modal") e.currentTarget.classList.remove("open"); });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", ()=>{
  initMobileNav();
  initCatalog();
  initWheel();
  initModal();
  initPlayerControls();
  router();
});
