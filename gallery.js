/* ================================================================
   CafFolio — one shared gallery template for all five categories.
   Edit CATEGORIES below to change titles, descriptions, chips or pieces.
   Image paths are empty by default; drop files in assets/gallery/ later.
   ================================================================ */
(function () {
  "use strict";

  var ICONS = {
    storyboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>',
    "character-design": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="5"/><path d="M4 22c1-6 5-10 11-10s10 4 11 10" stroke-linecap="round"/></svg>',
    "concept-art": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 18l6-10 4 6 3-4 6 8z"/><circle cx="17" cy="6" r="2"/></svg>',
    "game-art": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 8h6a6 6 0 016 6v1a4 4 0 01-7 3l-1-1h-4l-1 1a4 4 0 01-7-3v-1a6 6 0 016-6z"/><path d="M8 12v4M6 14h4M17 12h.01M20 15h.01"/></svg>',
    illustration: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 4h12l4 4v16H6z"/><path d="M17 4v5h5M9 14l3-3 5 6M9 19h7"/></svg>'
  };

  /* EDITABLE DATA — at most 9 pieces per category; 6 placeholders by default */
  var CATEGORIES = {
    illustration: {
      name: "Illustration", desc: "Covers, posters, and campaign art",
      chips: ["Covers", "Posters", "Campaign art", "Personal"],
      pieces: [
        { id: "piece-01", title: "Piece 01", type: "Covers",       year: "2025", role: "Concept and final art", description: "A quiet cover built around a single cinematic moment.", image: "" },
        { id: "piece-02", title: "Piece 02", type: "Posters",      year: "2025", role: "Art direction and final art", description: "A poster study in soft teal and warm light.", image: "" },
        { id: "piece-03", title: "Piece 03", type: "Campaign art", year: "2024", role: "Concept and final art", description: "Key campaign imagery for a small studio launch.", image: "" },
        { id: "piece-04", title: "Piece 04", type: "Personal",     year: "2024", role: "Personal work", description: "A personal piece exploring shape and silhouette.", image: "" },
        { id: "piece-05", title: "Piece 05", type: "Covers",       year: "2023", role: "Illustration", description: "A quiet, character-led book cover proposal.", image: "" },
        { id: "piece-06", title: "Piece 06", type: "Posters",      year: "2023", role: "Concept and final art", description: "A limited-palette poster for an imagined film.", image: "" }
      ]
    },
    storyboard: {
      name: "Storyboard", desc: "Sequences and shot planning",
      chips: ["Shorts", "Webtoon", "Commercial"],
      pieces: [
        { id: "piece-01", title: "Piece 01", type: "Shorts",     year: "2025", role: "Storyboard artist", description: "A short sequence planned around tight, suspenseful framing.", image: "" },
        { id: "piece-02", title: "Piece 02", type: "Webtoon",    year: "2025", role: "Boarding and layout", description: "Panel rhythm studies for a serialized webtoon chapter.", image: "" },
        { id: "piece-03", title: "Piece 03", type: "Commercial", year: "2024", role: "Storyboard artist", description: "Shot planning for a calm, product-led commercial.", image: "" },
        { id: "piece-04", title: "Piece 04", type: "Shorts",     year: "2024", role: "Director and boards", description: "A wordless short told almost entirely in wide shots.", image: "" },
        { id: "piece-05", title: "Piece 05", type: "Webtoon",    year: "2023", role: "Boarding and layout", description: "A slow-burn scene broken into quiet beats.", image: "" },
        { id: "piece-06", title: "Piece 06", type: "Commercial", year: "2023", role: "Storyboard artist", description: "A clean boarding pass for a seasonal campaign.", image: "" }
      ]
    },
    "character-design": {
      name: "Character design", desc: "Original and client characters",
      chips: ["Original", "Client", "Turnarounds"],
      pieces: [
        { id: "piece-01", title: "Piece 01", type: "Original",    year: "2025", role: "Character designer", description: "An original lead built around a soft, readable silhouette.", image: "" },
        { id: "piece-02", title: "Piece 02", type: "Client",      year: "2025", role: "Concept and final art", description: "A client character refined across three directions.", image: "" },
        { id: "piece-03", title: "Piece 03", type: "Turnarounds", year: "2024", role: "Character designer", description: "A clean turnaround with a few expressive pose notes.", image: "" },
        { id: "piece-04", title: "Piece 04", type: "Original",    year: "2024", role: "Personal work", description: "A small cast exploring shape language and contrast.", image: "" },
        { id: "piece-05", title: "Piece 05", type: "Client",      year: "2023", role: "Character designer", description: "A supporting cast for an unannounced game project.", image: "" },
        { id: "piece-06", title: "Piece 06", type: "Turnarounds", year: "2023", role: "Concept and final art", description: "A front and three-quarter sheet with costume notes.", image: "" }
      ]
    },
    "concept-art": {
      name: "Concept art", desc: "Worlds, props, and mood",
      chips: ["Environments", "Props", "Mood"],
      pieces: [
        { id: "piece-01", title: "Piece 01", type: "Environments", year: "2025", role: "Concept artist", description: "An environment study about distance and quiet light.", image: "" },
        { id: "piece-02", title: "Piece 02", type: "Props",        year: "2025", role: "Concept and final art", description: "A small prop set designed to feel lived in.", image: "" },
        { id: "piece-03", title: "Piece 03", type: "Mood",         year: "2024", role: "Art direction", description: "A mood frame setting the tone for a larger world.", image: "" },
        { id: "piece-04", title: "Piece 04", type: "Environments", year: "2024", role: "Concept artist", description: "A location study with a cinematic, restrained palette.", image: "" },
        { id: "piece-05", title: "Piece 05", type: "Props",        year: "2023", role: "Concept artist", description: "Everyday objects drawn with a little mystery.", image: "" },
        { id: "piece-06", title: "Piece 06", type: "Mood",         year: "2023", role: "Art direction", description: "A keyframe exploring dusk, fog and silhouette.", image: "" }
      ]
    },
    "game-art": {
      name: "Game art", desc: "Sprites, assets, and key art",
      chips: ["Sprites", "Key art", "Assets"],
      pieces: [
        { id: "piece-01", title: "Piece 01", type: "Sprites",  year: "2025", role: "Game artist", description: "A compact sprite sheet with readable poses.", image: "" },
        { id: "piece-02", title: "Piece 02", type: "Key art",  year: "2025", role: "Concept and final art", description: "Key art built around one strong, quiet moment.", image: "" },
        { id: "piece-03", title: "Piece 03", type: "Assets",   year: "2024", role: "Game artist", description: "A small asset set designed to tile cleanly.", image: "" },
        { id: "piece-04", title: "Piece 04", type: "Sprites",  year: "2024", role: "Game artist", description: "Idle and action frames for a nimble character.", image: "" },
        { id: "piece-05", title: "Piece 05", type: "Key art",  year: "2023", role: "Art direction", description: "A storefront-ready image with a cinematic crop.", image: "" },
        { id: "piece-06", title: "Piece 06", type: "Assets",   year: "2023", role: "Game artist", description: "Interface-adjacent props in a restrained palette.", image: "" }
      ]
    }
  };

  /* REPLACE: give each real project a tools array and a short reflection on
     Mysona / Cinematic / Adaptive. Empty by default — nothing is invented. */
  Object.keys(CATEGORIES).forEach(function (key) {
    CATEGORIES[key].pieces.forEach(function (piece) {
      piece.tools = piece.tools || [];
      piece.reflection = piece.reflection || "";
    });
  });

  var ORDER = ["storyboard", "character-design", "concept-art", "game-art", "illustration"];

  function slugFromUrl() {
    var value = new URLSearchParams(window.location.search).get("c");
    return CATEGORIES[value] ? value : "illustration";
  }

  var slug = slugFromUrl();
  var category = CATEGORIES[slug];
  var filter = "All";
  var pieces = category.pieces;
  var visible = pieces.slice();
  var currentIndex = 0;
  var lastFocus = null;

  var grid = document.getElementById("gallery-grid");
  var chips = document.getElementById("gallery-chips");
  var count = document.getElementById("gallery-count");
  var dialog = document.getElementById("piece-dialog");
  var panel = dialog.querySelector(".piece-dialog__panel");
  var announcer = document.getElementById("piece-announcer");

  document.title = category.name + " — CafFolio";
  document.getElementById("gallery-title").textContent = category.name;
  document.getElementById("gallery-title").tabIndex = -1; /* focus target after a page transition */
  document.getElementById("gallery-desc").textContent = category.desc;

  function fillColor(i) { return i % 2 === 0 ? "var(--card-a)" : "var(--card-b)"; }

  function renderChips() {
    var list = ["All"].concat(category.chips.slice(0, 4));
    chips.innerHTML = list.map(function (name) {
      return '<button class="gallery-chip" type="button" data-chip="' + name + '" aria-pressed="' +
        (name === filter) + '">' + name + '</button>';
    }).join("");
  }

  function renderGrid() {
    visible = filter === "All" ? pieces.slice() : pieces.filter(function (p) { return p.type === filter; });
    count.textContent = visible.length + (visible.length === 1 ? " piece" : " pieces");
    grid.innerHTML = visible.map(function (piece, vi) {
      var i = pieces.indexOf(piece);
      return '<li><button class="piece-card" type="button" data-piece="' + vi + '" ' +
        'style="--card-fill:' + fillColor(i) + '">' +
        '<span class="cat-card__cover"><!-- REPLACE COVER ART: <img src="assets/gallery/' + slug + '/' + piece.id + '.jpg" alt=""> --></span>' +
        '<span class="gallery-piece__icon" aria-hidden="true">' + ICONS[slug] + '</span>' +
        '<span class="gallery-piece__name">' + piece.title + '</span>' +
        '<span class="gallery-piece__tag">' + piece.type + '</span>' +
        '<span class="visually-hidden">' + piece.year + '</span>' +
        '</button></li>';
    }).join("");
  }

  function renderMore() {
    var others = ORDER.filter(function (s) { return s !== slug; });
    document.getElementById("gallery-more").innerHTML = others.map(function (s) {
      var c = CATEGORIES[s];
      return '<a class="more-card" href="gallery.html?c=' + s + '" data-expand ' +
        'style="--card-fill:' + fillColor(ORDER.indexOf(s)) + '" ' +
        'aria-label="Open ' + c.name + ' gallery">' +
        '<span class="gallery-piece__icon" aria-hidden="true">' + ICONS[s] + '</span>' +
        '<span class="more-card__name">' + c.name + '</span></a>';
    }).join("");
  }

  function setFilter(name) {
    filter = name;
    renderChips();
    grid.classList.add("is-updating");
    renderGrid();
    requestAnimationFrame(function () { grid.classList.remove("is-updating"); });
    var activeChip = chips.querySelector('[aria-pressed="true"]');
    if (activeChip && activeChip.scrollIntoView) activeChip.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function setPiece(index, announce) {
    currentIndex = index; /* index within the visible (filtered) set */
    var p = visible[index];
    document.getElementById("piece-dialog-art").style.background = fillColor(pieces.indexOf(p));
    document.getElementById("piece-dialog-type").textContent = p.type;
    document.getElementById("piece-dialog-year").textContent = p.year;
    document.getElementById("piece-dialog-title").textContent = p.title;
    document.getElementById("piece-dialog-role").textContent = p.role;
    document.getElementById("piece-dialog-desc").textContent = p.description;
    var extras = document.getElementById("piece-dialog-extras");
    var hasExtras = (p.tools && p.tools.length) || p.reflection;
    extras.hidden = !hasExtras;
    if (hasExtras) {
      document.getElementById("piece-dialog-tools").innerHTML = (p.tools || []).map(function (tool) {
        return "<span>" + tool + "</span>";
      }).join("");
      document.getElementById("piece-dialog-reflection").textContent = p.reflection || "";
    }
    document.getElementById("piece-dialog-counter").textContent = (index + 1) + " / " + visible.length;
    if (announce) announcer.textContent = p.title + ", " + p.type + ", " + p.year;
  }

  function openPiece(index, opener, push) {
    lastFocus = opener || document.activeElement;
    dialog.hidden = false;
    document.body.classList.add("dialog-open");
    setPiece(index, true);
    document.getElementById("piece-dialog-close").focus();
    if (push !== false) {
      try { history.pushState({ cafPiece: visible[index].id }, "", "#" + visible[index].id); } catch (e) { /* ignore */ }
    }
  }

  function closePiece(fromHistory) {
    if (dialog.hidden) return;
    dialog.hidden = true;
    document.body.classList.remove("dialog-open");
    if (!fromHistory && history.state && history.state.cafPiece) {
      history.back();
    } else if (!fromHistory) {
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ }
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function move(delta) {
    setPiece((currentIndex + delta + visible.length) % visible.length, true);
    try { history.replaceState({ cafPiece: visible[currentIndex].id }, "", "#" + visible[currentIndex].id); } catch (e) { /* ignore */ }
  }

  /* Open a piece by id; if the active filter hides it, show All first. */
  function openPieceById(id, opener, push) {
    var full = pieces.findIndex(function (p) { return p.id === id; });
    if (full < 0) return;
    if (!visible.some(function (p) { return p.id === id; })) setFilter("All");
    openPiece(visible.findIndex(function (p) { return p.id === id; }), opener, push);
  }

  chips.addEventListener("click", function (event) {
    var button = event.target.closest("[data-chip]");
    if (button) setFilter(button.getAttribute("data-chip"));
  });

  grid.addEventListener("click", function (event) {
    var button = event.target.closest("[data-piece]");
    if (button) openPiece(Number(button.getAttribute("data-piece")), button, true);
  });

  document.getElementById("piece-dialog-close").addEventListener("click", function () { closePiece(false); });
  dialog.querySelector("[data-close]").addEventListener("click", function () { closePiece(false); });
  document.getElementById("piece-prev").addEventListener("click", function () { move(-1); });
  document.getElementById("piece-next").addEventListener("click", function () { move(1); });

  document.addEventListener("keydown", function (event) {
    if (dialog.hidden) return;
    if (event.key === "Escape") { event.preventDefault(); closePiece(false); return; }
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); return; }
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); return; }
    if (event.key !== "Tab") return;
    var focusable = panel.querySelectorAll("button, a[href]");
    if (!focusable.length) return;
    var first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  window.addEventListener("popstate", function () {
    var hash = (location.hash || "").replace(/^#/, "");
    var found = pieces.findIndex(function (p) { return p.id === hash; });
    if (!dialog.hidden && found < 0) closePiece(true);
    else if (found >= 0) { dialog.hidden = true; document.body.classList.remove("dialog-open"); openPieceById(hash, grid.querySelector("[data-piece]"), false); }
  });

  renderChips();
  renderGrid();
  renderMore();

  /* Deep link: gallery.html?c=concept-art#piece-03 opens that piece directly */
  var deep = (location.hash || "").replace(/^#/, "");
  if (pieces.some(function (p) { return p.id === deep; })) openPieceById(deep, grid.querySelector("[data-piece]"), false);
})();
