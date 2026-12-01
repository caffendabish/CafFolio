/* CafFolio — card played from a hand (no libraries).
   Swap the whole effect by editing runCardTransition() only.
   Native View Transitions are preferred; the WAAPI fallback mirrors them. */
(function () {
  "use strict";
  var KEY = "cafTransition", running = false;
  var PLAY = 180, GROW = 270, BACK = 300, REDUCED = 100;
  var EASE_OUT = "cubic-bezier(.22,.61,.36,1)", EASE_GROW = "cubic-bezier(.65,0,.35,1)";

  function reduced() { return !!(matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function native() { return !!(CSS.supports && CSS.supports("view-transition-name: x") && CSS.supports("selector(:has(*))")); }
  function storage() { try { return sessionStorage; } catch (e) { return null; } }
  function save(d) { var s = storage(); if (s) try { s.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function take() {
    var s = storage(); if (!s) return null;
    try { var d = JSON.parse(s.getItem(KEY)); s.removeItem(KEY); return (d && Date.now() - d.t < 10000) ? d : null; }
    catch (e) { return null; }
  }
  function allowed(link, event) {
    if (!link || !link.href || running) return false;
    if (event && (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return false;
    if (link.target === "_blank" || link.hasAttribute("download")) return false;
    return /^(https?|file|oc-preview):/.test(link.protocol);
  }
  function slug(link) { try { return new URL(link.href).searchParams.get("c") || "illustration"; } catch (e) { return "illustration"; } }
  function color(el) { try { return getComputedStyle(el).backgroundColor; } catch (e) { return "#E5E1DA"; } }
  function veil(c, name) {
    var el = document.createElement("div");
    el.className = "caf-arrival-layer"; el.style.background = c;
    el.setAttribute("aria-hidden", "true"); el.tabIndex = -1;
    if (name) el.classList.add(name);
    document.documentElement.appendChild(el);
    return el;
  }
  function announce(text) {
    var live = document.getElementById("page-announcer");
    if (live) live.textContent = text;
  }
  function arrive() {
    var d = take(); if (!d) return;
    var band = document.getElementById("gallery-band"), title = document.getElementById("gallery-title");
    if (d.type === "back") {
      if (reduced()) return;
      document.body.classList.add("caf-home-arriving");
      setTimeout(function () { document.body.classList.remove("caf-home-arriving"); }, 500);
      var v = veil("var(--page-bg)", "caf-crossfade");
      requestAnimationFrame(function () { v.style.opacity = "0"; });
      setTimeout(function () { v.remove(); }, REDUCED + 30);
      return;
    }
    if (band && d.color) {
      band.style.background = d.color;
      if (d.dark) band.classList.add("gallery-band--dark");
      else band.classList.add("gallery-band--pastel");
    }
    announce((d.name || "Gallery") + " gallery");
    document.body.classList.add("caf-arriving");
    setTimeout(function () { document.body.classList.remove("caf-arriving"); }, 600);
    if (title) { title.tabIndex = -1; setTimeout(function () { title.focus({ preventScroll: true }); }, reduced() ? 0 : 520); }
    if (d.type === "crossfade" || reduced() || !band) {
      var q = veil(d.color, "caf-crossfade");
      requestAnimationFrame(function () { q.style.opacity = "0"; });
      setTimeout(function () { q.remove(); }, REDUCED + 30);
      return;
    }
    var cover = veil(d.color, "caf-shrink"), b = band.getBoundingClientRect();
    cover.animate([
      { transform: "scale(1)", opacity: .95 },
      { transform: "translate(" + b.left + "px," + b.top + "px) scale(" + b.width / innerWidth + "," + b.height / innerHeight + ")", opacity: 0 }
    ], { duration: 70, easing: EASE_OUT, fill: "forwards" });
    setTimeout(function () { cover.remove(); }, 130);
  }

  /* VARIANT SWAP POINT: one card is played from the hand, then becomes the page. */
  function runCardTransition(options) {
    var link = options.link, card = options.card || link, event = options.event;
    if (!allowed(link, event)) return false;
    var r;
    try { r = card.getBoundingClientRect(); } catch (e) { return false; }
    if (!r.width || !r.height) return false;
    var data = {
      type: reduced() ? "crossfade" : "forward", color: color(card),
      dark: color(card).indexOf("47, 93, 102") > -1,
      name: options.name || "", rect: { x: r.left, y: r.top, w: r.width, h: r.height },
      slug: slug(link), t: Date.now()
    };
    save(data);
    if (reduced()) { location.assign(link.href); return true; }
    running = true;

    if (native()) {
      card.style.viewTransitionName = "category-card";
      var band = document.getElementById("gallery-band");
      if (band) band.style.viewTransitionName = "none";
      location.assign(link.href);
      return true;
    }

    var others = (options.others || []).filter(function (c) { return c !== card; });
    var info = document.querySelector(".carousel-controls");
    card.style.transition = "transform " + PLAY + "ms " + EASE_OUT;
    card.style.transform = "translate3d(0,-16px,0) rotate(0deg) scale(1.08)";
    others.forEach(function (c) {
      c.style.transition = "transform " + PLAY + "ms " + EASE_OUT + ", opacity " + PLAY + "ms " + EASE_OUT;
      c.style.transform = "translateY(40px)"; c.style.opacity = "0";
    });
    if (info) { info.style.transition = "opacity " + PLAY + "ms " + EASE_OUT; info.style.opacity = "0"; }

    setTimeout(function () {
      var clone = card.cloneNode(true);
      clone.classList.add("caf-expand-clone");
      clone.setAttribute("aria-hidden", "true"); clone.tabIndex = -1;
      clone.removeAttribute("id");
      clone.style.cssText = "position:fixed;left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px;margin:0;border-radius:12px;z-index:9999;pointer-events:none;will-change:transform;";
      document.documentElement.appendChild(clone);
      var label = clone.querySelector(".cat-card__name, .gallery-piece__name, .more-card__name");
      if (label) label.animate([{ opacity: 1 }, { opacity: 0 }], { duration: GROW, easing: EASE_GROW, fill: "forwards" });
      try {
        var anim = clone.animate([
          { transform: "none" },
          { transform: "translate(" + (-r.left) + "px," + (-r.top) + "px) scale(" + innerWidth / r.width + "," + innerHeight / r.height + ")" }
        ], { duration: GROW, easing: EASE_GROW, fill: "forwards" });
        anim.onfinish = function () { clone.style.willChange = "auto"; location.assign(link.href); };
      } catch (e) { clone.remove(); location.assign(link.href); }
      setTimeout(function () { if (clone.parentNode) { clone.style.willChange = "auto"; clone.remove(); } location.assign(link.href); }, GROW + 80);
    }, PLAY + 10);
    return true;
  }

  function back(link, band, event) {
    if (!allowed(link, event) || !band) return false;
    save({ type: "back", t: Date.now() });
    if (reduced()) { location.assign(link.href); return true; }
    running = true;
    band.animate([{ transform: "none", opacity: 1 }, { transform: "scale(.35)", opacity: 0 }], { duration: BACK, easing: EASE_GROW, fill: "forwards" });
    setTimeout(function () { location.assign(link.href); }, BACK + 20);
    return true;
  }

  window.CafTransitions = { run: runCardTransition, back: back, arrive: arrive };
  document.addEventListener("DOMContentLoaded", function () {
    document.addEventListener("click", function (event) {
      var b = event.target.closest("a[data-back]");
      if (b && back(b, document.getElementById("gallery-band"), event)) { event.preventDefault(); return; }
      var l = event.target.closest("a[data-expand]");
      if (!l) return;
      var card = l.closest(".cat-card, .more-card") || document.querySelector('.cat-card[data-step="0"]') || l;
      var others = card.classList.contains("cat-card") ? Array.prototype.slice.call(document.querySelectorAll(".cat-card")) :
        Array.prototype.slice.call(document.querySelectorAll(".more-card"));
      var label = card.querySelector(".cat-card__name, .more-card__name");
      if (runCardTransition({ link: l, card: card, event: event, others: others, name: label ? label.textContent : "" })) event.preventDefault();
    });
    if (document.body) arrive();
    window.addEventListener("pageshow", function (e) {
      if (!e.persisted || reduced()) return;
      var v = veil("var(--page-bg)", "caf-crossfade");
      requestAnimationFrame(function () { v.style.opacity = "0"; });
      setTimeout(function () { v.remove(); }, 150);
    });
  });
})();
