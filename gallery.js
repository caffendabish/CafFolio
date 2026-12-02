/* ================================================================
   CafFolio — one shared gallery template for all five categories.
   EDIT the CATEGORIES data below: for each real project set title, role,
   description, tools, reflection and image (e.g. "assets/gallery/concept-art/piece-01.jpg").
   Empty fields are simply hidden — nothing is invented.
   ================================================================ */
(function () {
  "use strict";

  /* Build six pieces per category. Types and years are placeholders. */
  function make(types, years) {
    return types.map(function (type, i) {
      var n = String(i + 1).padStart(2, "0");
      return { id: "piece-" + n, title: "Piece " + n, type: type, year: years[i],
               role: "", description: "", tools: [], reflection: "", image: "" };
    });
  }
  var YEARS = ["2025", "2025", "2024", "2024", "2023", "2023"];
  var CATEGORIES = {
    storyboard:         { name: "Storyboard",       pieces: make(["Shorts", "Webtoon", "Commercial", "Shorts", "Webtoon", "Commercial"], YEARS) },
    "character-design": { name: "Character design", pieces: make(["Original", "Client", "Turnarounds", "Original", "Client", "Turnarounds"], YEARS) },
    "concept-art":      { name: "Concept art",      pieces: make(["Environments", "Props", "Mood", "Environments", "Props", "Mood"], YEARS) },
    "game-art":         { name: "Game art",         pieces: make(["Sprites", "Key art", "Assets", "Sprites", "Key art", "Assets"], YEARS) },
    illustration:       { name: "Illustration",     pieces: make(["Covers", "Posters", "Campaign art", "Personal", "Covers", "Posters"], YEARS) }
  };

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
  var count = document.getElementById("gallery-count");
  var dialog = document.getElementById("piece-dialog");
  var panel = dialog.querySelector(".piece-dialog__panel");
  var announcer = document.getElementById("piece-announcer");

  /* Same five sona files as the homepage, matched by category slug */
  var SONA_FILES = {
    storyboard: "Storyboard.png", "character-design": "Character.png",
    "concept-art": "Concept.png", "game-art": "Game.png", illustration: "Illustration.png"
  };
  var bandSona = document.getElementById("band-sona");
  if (bandSona) {
    if (SONA_FILES[slug]) {
      bandSona.src = "assets/Sona/" + SONA_FILES[slug];
      bandSona.width = 1000; bandSona.height = 1416;
    } else bandSona.hidden = true;
  }

  document.title = category.name + " — CafFolio";
  document.getElementById("gallery-title").textContent = category.name;
  document.getElementById("gallery-title").tabIndex = -1; /* focus target after a page transition */

  var WINDOWS = ["var(--window-a)", "var(--window-b)", "var(--window-c)", "var(--window-d)"];
  function windowColor(i) { return WINDOWS[i % 4]; }
  function imgTag(piece, alt) {
    return piece.image ? '<img src="' + piece.image + '" alt="' + alt.replace(/"/g, "&quot;") + '" loading="lazy" decoding="async">' : "";
  }

  function renderGrid() {
    visible = filter === "All" ? pieces.slice() : pieces.filter(function (p) { return p.type === filter; });
    count.textContent = visible.length + (visible.length === 1 ? " piece" : " pieces");
    grid.innerHTML = visible.map(function (piece, vi) {
      var i = pieces.indexOf(piece);
      return '<li><button class="piece-card" type="button" data-piece="' + vi + '" ' +
        'style="--window-fill:' + windowColor(i) + '; --i:' + Math.min(vi, 7) + '">' +
        '<span class="piece-cover">' + imgTag(piece, "") + '</span>' +
        '<span class="gallery-piece__name">' + piece.title + '</span>' +
        '<span class="visually-hidden">' + [piece.type, piece.year].filter(Boolean).join(", ") + '</span>' +
        '</button></li>';
    }).join("");
  }

  /* More works: the same round sona portraits as the homepage roster */
  function renderMore() {
    var others = ORDER.filter(function (s) { return s !== slug; });
    document.getElementById("gallery-more").innerHTML = others.map(function (s) {
      return '<a class="more-card more-card--portrait" href="gallery.html?c=' + s + '" data-expand>' +
        '<span class="roster-portrait"><img src="assets/Sona/' + SONA_FILES[s] + '" alt="" width="120" height="120" loading="lazy" decoding="async" onerror="this.hidden=true"></span>' +
        '<span class="more-card__name">' + CATEGORIES[s].name + '</span>' +
        '<span class="visually-hidden">open gallery</span></a>';
    }).join("");
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    el.textContent = value || "";
    el.hidden = !value;
  }

  function setPiece(index, announce) {
    currentIndex = index; /* index within the visible (filtered) set */
    var p = visible[index];
    var art = document.getElementById("piece-dialog-art");
    art.style.background = windowColor(pieces.indexOf(p));
    art.innerHTML = imgTag(p, p.title);
    var eyebrow = document.querySelector(".piece-dialog__eyebrow");
    eyebrow.hidden = !(p.type || p.year);
    eyebrow.innerHTML = [p.type, p.year].filter(Boolean).map(function (v) { return "<span>" + v + "</span>"; }).join(" · ");
    document.getElementById("piece-dialog-title").textContent = p.title;
    setText("piece-dialog-role", p.role);
    setText("piece-dialog-desc", p.description);
    var extras = document.getElementById("piece-dialog-extras");
    var hasTools = p.tools && p.tools.length;
    extras.hidden = !(hasTools || p.reflection);
    document.getElementById("piece-dialog-tools").innerHTML = (p.tools || []).map(function (tool) { return "<span>" + tool + "</span>"; }).join("");
    document.getElementById("piece-dialog-tools").previousElementSibling.hidden = !hasTools;
    document.getElementById("piece-dialog-tools").hidden = !hasTools;
    document.getElementById("piece-dialog-reflection").textContent = p.reflection || "";
    document.getElementById("piece-dialog-reflection").hidden = !p.reflection;
    document.getElementById("piece-dialog-reflection").previousElementSibling.hidden = !p.reflection;
    document.getElementById("piece-dialog-counter").textContent = (index + 1) + " / " + visible.length;
    if (announce) announcer.textContent = [p.title, p.type, p.year].filter(Boolean).join(", ");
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

  function openPieceById(id, opener, push) {
    var index = visible.findIndex(function (p) { return p.id === id; });
    if (index >= 0) openPiece(index, opener, push);
  }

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

  renderGrid();
  renderMore();

  /* Deep link: gallery.html?c=concept-art#piece-03 opens that piece directly */
  var deep = (location.hash || "").replace(/^#/, "");
  if (pieces.some(function (p) { return p.id === deep; })) openPieceById(deep, grid.querySelector("[data-piece]"), false);
})();
