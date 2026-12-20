/* GROW WITH US — Plant Guide, plant profiles, Good Neighbours,
   and the "This month in the garden" box on the home page.
   Data and sources: assets/js/grow-data.js. Month headlines: MONTH_NOTES below. */
(function () {
  "use strict";
  var CROPS = window.GHCG_CROPS || [];
  var SOURCES = window.GHCG_SOURCES || {};
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var M3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var GROUPS = [["warm", "Warm-season"], ["cool", "Greens and cabbage family"], ["root", "Roots, onions and potatoes"], ["over", "Overwintering"]];

  /* One line per month for Gig Harbor, shown in the home page box. Edit freely. */
  var MONTH_NOTES = [
    "Plan the year, order seeds and start onions indoors.",
    "Start peppers, early cabbage-family crops and lettuce indoors. Sow fava beans.",
    "Peas, radishes and spinach go in. Start tomatoes indoors.",
    "Plant potatoes and set out lettuce, kale and broccoli starts.",
    "Sow beans, squash and corn once the soil warms up late in the month.",
    "Set out tomatoes and peppers, and keep sowing salad crops.",
    "Sow your fall and winter garden now, while you pick summer crops.",
    "Last call for fall plantings: kale, broccoli, spinach and overwintering onions.",
    "Peak harvest. Sow spinach to overwinter for early spring picking.",
    "Plant garlic and fava beans. Bring squash in before the first hard frost.",
    "Finish planting garlic, mulch empty beds and pick winter greens.",
    "Rest and plan. Order seeds, and pick kale, carrots and Brussels sprouts."
  ];

  var bySlug = {};
  CROPS.forEach(function (c) { bySlug[c.slug] = c; });

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]; });
  }
  function has(list, m) { return list.indexOf(m) !== -1; }
  function thisMonth() { return new Date().getMonth() + 1; }
  function link(c) { return "plant.html?crop=" + encodeURIComponent(c.slug); }
  function img(c, cls) {
    if (!c.img) return '<div class="' + (cls || "") + ' no-photo" aria-hidden="true"></div>';
    var ph = c.photo || {};
    var big = cls === "hero-img";
    var src = big ? c.img : (ph.small || c.img);
    var alt = big && ph.small ? ph.small : "";
    return '<img class="' + (cls || "") + '" src="' + esc(src) + '" data-alt="' + esc(alt) + '" alt="' + esc(c.name) +
      '" loading="lazy" onerror="GHCG_imgFail(this)">';
  }
  // Photos are linked from Wikimedia Commons. If one fails, try the smaller size, then show the leaf placeholder.
  window.GHCG_imgFail = function (el) {
    var alt = el.getAttribute("data-alt");
    if (alt) { el.setAttribute("data-alt", ""); el.src = alt; return; }
    var d = document.createElement("div");
    d.className = el.className + " no-photo";
    d.setAttribute("aria-hidden", "true");
    el.parentNode.replaceChild(d, el);
  };
  function plantOut(c, m) { return has(c.sowOut, m) || has(c.plantOut, m); }
  function isHerb(s) { return s.indexOf("h:") === 0; }
  function srcLink(key) {
    var s = SOURCES[key];
    return s ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + "</a>" : "";
  }
  /* The pair entry between two crops, if any: {kind, why, src}. */
  function pair(a, b) {
    var lists = [["good", a.good], ["bad", a.bad]];
    for (var k = 0; k < lists.length; k++) {
      for (var i = 0; i < lists[k][1].length; i++) {
        var p = lists[k][1][i];
        if (p.s === b.slug) return { kind: lists[k][0], why: p.why, src: p.src };
      }
    }
    return null;
  }
  function nbList(arr) {
    return '<ul class="nb-list">' + arr.map(function (p) {
      var name = isHerb(p.s) ? '<span class="chip herb">' + esc(p.s.slice(2)) + "</span>" : '<a class="chip" href="' + link(bySlug[p.s]) + '">' + esc(bySlug[p.s].name) + "</a>";
      return "<li>" + name + "<span>" + esc(p.why) + "</span></li>";
    }).join("") + "</ul>";
  }
  var NO_GOOD = "No research-backed pairings for this crop. It grows fine next to most things.";
  var NO_BAD = "Nothing it needs to be kept away from.";

  /* ---------- Plant Guide ---------- */
  var cards = document.getElementById("guide-cards");
  if (cards) {
    var on = { warm: true, cool: true, root: true, over: true };
    var drawCards = function () {
      cards.innerHTML = CROPS.filter(function (c) { return on[c.group]; }).map(function (c) {
        return '<a class="plant-card" href="' + link(c) + '">' + img(c) +
          '<div class="pc-body"><h3>' + esc(c.name) + '</h3>' +
          '<ul class="pc-facts"><li><b>Sun</b>' + (c.sun.indexOf("best") > -1 ? "Sun or part shade" : "Full sun") + "</li>" +
          "<li><b>Spacing</b>" + esc(c.spacing) + "</li>" +
          "<li><b>Harvest</b>" + esc(/^\d/.test(c.days) ? c.days + " days" : "Next season") + "</li></ul></div></a>";
      }).join("");
    };
    var chipsEl = document.getElementById("guide-groups");
    GROUPS.forEach(function (g) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = g[1];
      b.setAttribute("aria-pressed", "true");
      b.addEventListener("click", function () {
        on[g[0]] = !on[g[0]];
        b.setAttribute("aria-pressed", on[g[0]] ? "true" : "false");
        drawCards();
      });
      chipsEl.appendChild(b);
    });
    drawCards();
  }

  /* ---------- Plant profile ---------- */
  var prof = document.getElementById("plant-profile");
  if (prof) {
    var c = bySlug[new URLSearchParams(location.search).get("crop")];
    if (!c) {
      prof.innerHTML = '<p>We couldn\'t find that plant. <a href="plant-guide.html">See all plants in the guide</a>.</p>';
    } else {
      document.title = c.name + " | Plant Guide | Gig Harbor Community Garden";
      var i = CROPS.indexOf(c), prev = CROPS[(i + CROPS.length - 1) % CROPS.length], next = CROPS[(i + 1) % CROPS.length];
      var row = function (label, cls, months) {
        var t = '<tr><th scope="row">' + label + "</th>";
        for (var m = 1; m <= 12; m++) t += '<td class="' + (has(months, m) ? cls : "") + (m === thisMonth() ? " cur" : "") + '"><span class="sr">' + (has(months, m) ? MONTHS[m - 1] : "") + "</span></td>";
        return t + "</tr>";
      };
      var head = '<tr><td></td>' + M3.map(function (x, k) { return '<th scope="col"' + (k + 1 === thisMonth() ? ' class="cur"' : "") + ">" + x.charAt(0) + "</th>"; }).join("") + "</tr>";
      var rows = "";
      if (c.sowIn.length) rows += row("Start indoors", "in", c.sowIn);
      if (c.sowOut.length) rows += row("Sow outdoors", "ds", c.sowOut);
      if (c.plantOut.length) rows += row("Plant starts", "tp", c.plantOut);
      rows += row("Harvest", "hv", c.harvest);
      var fact = function (label, val) { return val ? "<div><dt>" + label + "</dt><dd>" + esc(val) + "</dd></div>" : ""; };
      var ph = c.photo;
      var credit = ph ? '<figcaption class="photo-credit">Photo: <a href="' + esc(ph.page) + '" target="_blank" rel="noopener">' + esc(ph.artist || "Wikimedia Commons") + "</a>, " +
        (ph.licenseUrl ? '<a href="' + esc(ph.licenseUrl) + '" target="_blank" rel="noopener">' + esc(ph.license) + "</a>" : esc(ph.license)) + ", via Wikimedia Commons</figcaption>" : "";

      prof.innerHTML =
        '<p class="crumbs"><a href="plant-guide.html">Plant Guide</a> / ' + esc(c.name) + "</p>" +
        '<div class="profile-top"><figure>' + img(c, "hero-img") + credit + "</figure>" +
        '<div><h1>' + esc(c.name) + '</h1><p class="latin"><em>' + esc(c.latin) + "</em> · " + esc(c.family) + "</p>" +
        "<p>" + esc(c.about) + "</p>" +
        '<dl class="facts-list">' +
        fact("Sun", c.sun) + fact("Spacing", c.spacing + " apart") + fact("Rows", c.rows + " apart") +
        fact("Sow depth", c.depth) + fact("Days to harvest", c.days) + fact("Roots", c.roots) +
        "</dl></div></div>" +
        '<section class="profile-sec"><h2>When to grow it in Gig Harbor</h2>' +
        '<div class="season-wrap"><table class="season">' + head + rows + "</table></div>" +
        '<p class="local-note">' + esc(c.note) + "</p>" +
        '<p class="small"><a href="planting-schedule.html">See all crops on the planting schedule</a></p></section>' +
        '<section class="profile-sec nb-cols"><div><h2><span class="mark good" aria-hidden="true">✓</span> Good neighbours</h2>' +
        (c.good.length ? nbList(c.good) : '<p class="muted">' + NO_GOOD + "</p>") + "</div>" +
        '<div><h2><span class="mark bad" aria-hidden="true">✗</span> Keep apart</h2>' +
        (c.bad.length ? nbList(c.bad) : '<p class="muted">' + NO_BAD + "</p>") + "</div></section>" +
        '<section class="profile-sec sources"><h2>Sources</h2><ul class="small">' + c.sources.map(function (k) { return "<li>" + srcLink(k) + "</li>"; }).join("") + "</ul></section>" +
        '<nav class="prev-next" aria-label="More plants"><a href="' + link(prev) + '">← ' + esc(prev.name) + '</a><a href="' + link(next) + '">' + esc(next.name) + " →</a></nav>";
    }
  }

  /* ---------- Good Neighbours ---------- */
  var picker = document.getElementById("pair-picker");
  if (picker) {
    var result = document.getElementById("pair-result");
    var pick = null;
    picker.innerHTML = CROPS.map(function (c) {
      return '<button type="button" aria-pressed="false" data-s="' + c.slug + '">' + esc(c.name) + "</button>";
    }).join("");
    var show = function () {
      Array.prototype.forEach.call(picker.querySelectorAll("button"), function (b) {
        b.setAttribute("aria-pressed", b.dataset.s === (pick && pick.slug) ? "true" : "false");
      });
      if (!pick) { result.innerHTML = '<p class="muted">Pick a plant above to see what to grow beside it.</p>'; return; }
      result.innerHTML = '<div class="nb-cols"><div><h3><span class="mark good" aria-hidden="true">✓</span> ' + esc(pick.name) + " grow well with</h3>" +
        (pick.good.length ? nbList(pick.good) : '<p class="muted">' + NO_GOOD + "</p>") +
        '</div><div><h3><span class="mark bad" aria-hidden="true">✗</span> Keep ' + esc(pick.name.toLowerCase()) + " away from</h3>" +
        (pick.bad.length ? nbList(pick.bad) : '<p class="muted">' + NO_BAD + "</p>") + "</div></div>";
    };
    picker.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      pick = pick && pick.slug === b.dataset.s ? null : bySlug[b.dataset.s];
      show();
    });
    pick = bySlug.tomatoes;
    show();

    var mx = document.getElementById("pair-matrix");
    if (mx) {
      var t = '<thead><tr><td></td>' + CROPS.map(function (c) { return '<th scope="col"><span>' + esc(c.name) + "</span></th>"; }).join("") + "</tr></thead><tbody>";
      CROPS.forEach(function (a) {
        t += '<tr><th scope="row">' + esc(a.name) + "</th>";
        CROPS.forEach(function (b) {
          if (a === b) { t += '<td class="self"></td>'; return; }
          var p = pair(a, b);
          if (!p) { t += '<td class="ok"></td>'; return; }
          t += '<td class="' + p.kind + '" title="' + esc(a.name + " + " + b.name + ": " + p.why) + '">' + (p.kind === "good" ? "✓" : "✗") + "</td>";
        });
        t += "</tr>";
      });
      mx.innerHTML = t + "</tbody>";
    }
    var srcList = document.getElementById("pair-sources");
    if (srcList) srcList.innerHTML = ["wsucomp", "umn", "blight"].map(function (k) { return "<li>" + srcLink(k) + "</li>"; }).join("");
  }

  /* ---------- Home page box ---------- */
  var box = document.getElementById("month-box");
  if (box) {
    var mm = thisMonth();
    var names = function (test) {
      var l = CROPS.filter(test).map(function (c) { return c.name; });
      return l.length ? esc(l.slice(0, 5).join(", ") + (l.length > 5 ? " and more" : "")) : "Nothing this month";
    };
    box.innerHTML =
      '<p class="kicker">This month in the garden</p><h2>' + MONTHS[mm - 1] + " in Gig Harbor</h2>" +
      '<p class="lead-sm">' + esc(MONTH_NOTES[mm - 1]) + "</p>" +
      '<dl class="mb-list"><div><dt>Plant</dt><dd>' + names(function (c) { return has(c.sowIn, mm) || plantOut(c, mm); }) + "</dd></div>" +
      "<div><dt>Harvest</dt><dd>" + names(function (c) { return has(c.harvest, mm); }) + "</dd></div></dl>" +
      '<a class="btn ghost" href="planting-schedule.html">See the planting schedule</a>';
  }
})();
