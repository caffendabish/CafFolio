/* ================================================================
   CafFolio galleries — one template, driven by the assets/Gallery folders.
   Edit GALLERIES below when you add or remove artwork files.
   The page shows the artworks only: no zoom, captions or lightbox.
   ================================================================ */
(function () {
  "use strict";

  /* Each folder is mapped to its category slug. [filename, width, height] */
  var GALLERIES = {
    storyboard: {
      name: "Storyboard", folder: "assets/Gallery/Storyboard",
      items: [
        ["1.png", 3508, 2482], ["2.png", 3508, 2482], ["3.png", 3508, 2482],
        ["4.png", 3508, 2482], ["5.png", 3508, 2482], ["6.png", 3508, 2482],
        ["7.png", 3508, 2482], ["8.png", 3508, 2482], ["9.png", 3508, 2482]
      ]
    },
    "character-design": {
      name: "Character design", folder: "assets/Gallery/CharacterDesign",
      items: [
        ["Ael_AFv0.png", 2480, 3508], ["Gabi_AFv0.png", 2480, 3508],
        ["Marcu_AFv0.png", 2480, 3508], ["Osona.png", 2480, 3508],
        ["Pari_AFv0.png", 2480, 3508], ["sona.png", 2480, 3508],
        ["Yumi_AFv0.png", 2480, 3508]
      ]
    },
    "concept-art": {
      name: "Concept art", folder: "assets/Gallery/Concept",
      items: [
        ["CD_Sona.png", 3840, 2160], ["CD_Yumi.png", 3840, 2160],
        ["GesturePaws.png", 2480, 3508], ["New board3.png", 1920, 1080],
        ["New board5.png", 1920, 1080], ["Theo (1).png", 2480, 3508],
        ["theosct.png", 3508, 2480]
      ]
    },
    "game-art": {
      name: "Game art", folder: "assets/Gallery/GameArt",
      items: [
        ["hoe.png", 480, 480], ["kaingrender.png", 480, 500],
        ["kamatis_render.png", 256, 256], ["seedpackerrender.png", 128, 128],
        ["seedpacktrender.png", 128, 128], ["seedtrayrdot.png", 348, 640],
        ["Talking_L(1).png", 600, 900], ["Talking_L(2).png", 600, 900],
        ["Talking_L.png", 600, 900], ["Talking_S_upd(1).png", 600, 900],
        ["Talking_S_upd(2).png", 600, 900], ["Talking_S_upd.png", 600, 900],
        ["talongrender.png", 256, 256], ["Watering_Can.png", 480, 480]
      ]
    },
    illustration: {
      name: "Illustration", folder: "assets/Gallery/Illustration",
      items: [
        ["Ethan_wip.png", 2480, 3508], ["krux_a.png", 2480, 3508],
        ["New board.png", 1920, 1080], ["titch_wip.png", 2480, 3508]
      ]
    }
  };

  var SONA_FILES = {
    storyboard: "Storyboard.png", "character-design": "Character.png",
    "concept-art": "Concept.png", "game-art": "Game.png", illustration: "Illustration.png"
  };

  function slugFromUrl() {
    var value = new URLSearchParams(location.search).get("c");
    return GALLERIES[value] ? value : "illustration"; /* unknown or missing -> illustration */
  }
  function label(file, name, index) {
    var base = file.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
    return /^\d+$/.test(base) ? name + " frame " + index : base + " — " + name + " artwork";
  }

  var slug = slugFromUrl();
  var gallery = GALLERIES[slug];

  var bandSona = document.getElementById("band-sona");
  if (bandSona) {
    if (SONA_FILES[slug]) {
      bandSona.src = "assets/Sona/" + SONA_FILES[slug];
      bandSona.width = 1000; bandSona.height = 1416;
    } else bandSona.hidden = true;
  }

  document.title = gallery.name + " — CafFolio";
  document.getElementById("gallery-title").textContent = gallery.name;
  document.getElementById("gallery-title").tabIndex = -1; /* focus target after a page transition */
  document.getElementById("gallery-count").textContent =
    gallery.items.length + (gallery.items.length === 1 ? " artwork" : " artworks");

  document.getElementById("gallery-grid").innerHTML = gallery.items.map(function (item, i) {
    var file = item[0], src = gallery.folder + "/" + encodeURIComponent(file);
    return '<li class="gallery-art" style="--i:' + Math.min(i, 7) + '"><img src="' + src + '" alt="' + label(file, gallery.name, i + 1) +
      '" width="' + item[1] + '" height="' + item[2] +
      '" loading="lazy" decoding="async" onerror="this.closest(\'li\').hidden=true"></li>';
  }).join("");
})();
