/* CafFolio page transitions — native View Transitions with a clean fallback.
   Motion values live in styles.css; this file sets names, profiles and flags. */
(function () {
  "use strict";
  var K = "cafNav", S = ["storyboard", "character-design", "concept-art", "game-art", "illustration"];
  var T = ["Storyboard", "Character design", "Concept art", "Game art", "Illustration"], pending = null, isBack = false;
  function st() { try { return sessionStorage; } catch (e) { return null; } }
  function flag(on) {
    var s = st(); if (!s) return;
    try { if (!on) s.removeItem(K); else s.setItem(K, String((+s.getItem(K) || 0) + 1)); } catch (e) {}
  }
  function internal() { var s = st(); if (!s) return false; try { return !!+s.getItem(K); } catch (e) { return false; } }
  function motion() {
    var root = document.documentElement, p = "full";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) p = "reduced";
    else {
      var c = navigator.connection || {};
      if (c.saveData || /2g|3g/.test(c.effectiveType || "") || (navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 2) p = "lite";
      else { var s = st(), n = 0; try { n = +s.getItem(K) || 0; } catch (e) {} if (n >= 3) p = "fast"; }
    }
    root.dataset.motion = p; return p;
  }
  function native() { return !!(window.ViewTransition || document.startViewTransition); }
  function ok(e, l) {
    return !!(l && l.href && (!e || (!e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey)) && l.target !== "_blank" && !l.hasAttribute("download"));
  }
  function slug(u) { try { return new URL(u).searchParams.get("c") || "illustration"; } catch (e) { return "illustration"; } }
  function idx(s) { return Math.max(0, S.indexOf(s)); }
  function say(t) { var e = document.getElementById("page-announcer"); if (e) e.textContent = t; }
  function focusH1() {
    var e = document.querySelector("h1, #hero-wordmark");
    if (e) { e.tabIndex = -1; setTimeout(function () { e.focus({ preventScroll: true }); }, motion() === "reduced" ? 100 : 480); }
  }
  function leave(href) {
    flag(true);
    if (native()) { location.assign(href); return; }
    try { document.body.classList.add("is-leaving"); setTimeout(function () { location.assign(href); }, 120); }
    catch (e) { location.assign(href); }
  }
  function run(o) {
    var e = o.event, l = o.link; if (!ok(e, l)) return false;
    var c = o.card || document.querySelector(".hero-main") || l;
    var n = c.querySelector(".style-name, .more-card__name");
    pending = { card: c, label: n, name: o.name || (n ? n.textContent : "") };
    isBack = false; document.documentElement.dataset.route = "forward"; leave(l.href); return true;
  }
  function back(l, e) {
    if (!ok(e, l)) return false;
    try { var s = st(); if (s) s.setItem("cafFrom", slug(location.href)); } catch (x) {}
    isBack = true; document.documentElement.dataset.route = "back"; leave(l.href); return true;
  }
  window.CafTransitions = { run: run, back: back };

  addEventListener("pageswap", function (ev) {
    var a = ev.activation || {}, r = document.documentElement;
    r.dataset.traverse = String(a.navigationType === "traverse"); motion();
    if (!ev.viewTransition || a.navigationType === "traverse") return;
    if (isBack) {
      var g = document.getElementById("gallery-band"), t = document.getElementById("gallery-title");
      if (g) g.style.viewTransitionName = "category-card";
      if (t) t.style.viewTransitionName = "category-title";
      var gs = document.getElementById("band-sona");
      if (gs) gs.style.viewTransitionName = "category-sona";
    } else if (pending && pending.card) {
      /* Leaving a gallery for another one: free the names the arrival gave this page */
      var ob = document.getElementById("gallery-band"), ot = document.getElementById("gallery-title"), os = document.getElementById("band-sona");
      if (ob && ob !== pending.card) ob.style.viewTransitionName = "none";
      if (ot && ot !== pending.label) ot.style.viewTransitionName = "none";
      if (os) os.style.viewTransitionName = "none";
      pending.card.style.viewTransitionName = "category-card";
      if (pending.label) pending.label.style.viewTransitionName = "category-title";
      var sona = pending.card.querySelector(".sona.is-selected");
      if (sona) sona.style.viewTransitionName = "category-sona";
    }
  });

  function homeCard() {
    var f = "illustration";
    try { var s = st(); if (s) f = s.getItem("cafFrom") || f; } catch (x) {}
    var i = idx(f);
    if (window.CafCarousel) window.CafCarousel.select(i, false);
    var c = document.querySelector(".hero-main");
    if (c) {
      c.style.viewTransitionName = "category-card";
      var label = c.querySelector(".style-name");
      if (label) label.style.viewTransitionName = "category-title";
      var sona = c.querySelector(".sona.is-selected");
      if (sona) sona.style.viewTransitionName = "category-sona";
    }
  }
  function choreograph(page, internalNav) {
    if (!internalNav) return;
    var b = document.body;
    if (page === "gallery") {
      say(T[idx(slug(location.href))] + " gallery");
      b.classList.add("caf-arriving"); setTimeout(function () { b.classList.remove("caf-arriving"); }, 480);
    } else if (page === "home") {
      homeCard(); b.classList.add("caf-home-return");
      setTimeout(function () { b.classList.remove("caf-home-return"); }, 360);
    }
    focusH1();
  }
  addEventListener("pagereveal", function (ev) {
    var a = ev.activation || {}, r = document.documentElement, traverse = a.navigationType === "traverse";
    r.dataset.traverse = String(traverse); motion();
    if (!ev.viewTransition || traverse) return;
    var wasInternal = internal(); flag(false); r.dataset.arrived = "true";
    if (document.body.dataset.page === "gallery") {
      var g = document.getElementById("gallery-band"), t = document.getElementById("gallery-title");
      if (g) g.style.viewTransitionName = "category-card";
      if (t) t.style.viewTransitionName = "category-title";
      var gs = document.getElementById("band-sona");
      if (gs) gs.style.viewTransitionName = "category-sona";
    } else homeCard();
    choreograph(document.body.dataset.page, wasInternal);
  });

  addEventListener("DOMContentLoaded", function () {
    motion();
    if (internal()) {
      flag(false);
      if (!native()) { document.body.classList.add("is-entering"); setTimeout(function () { document.body.classList.remove("is-entering"); }, 200); }
      if (!document.documentElement.dataset.arrived) choreograph(document.body.dataset.page, true);
    }
    if (innerWidth <= 560) {
      var cs = document.querySelectorAll(".gallery-art");
      for (var i = 6; i < cs.length; i++) cs[i].classList.add("caf-no-deal");
    }
    document.addEventListener("click", function (e) {
      var bk = e.target.closest("a[data-back]");
      if (bk && back(bk, e)) { e.preventDefault(); return; }
      var l = e.target.closest("a[data-expand]"); if (!l) return;
      var c = l.closest(".more-card") || document.querySelector(".hero-main") || l;
      var n = c.querySelector(".style-name, .more-card__name");
      if (run({ link: l, card: c, event: e, name: n ? n.textContent : "" })) e.preventDefault();
    });
  });
})();
