/* GROW WITH US — What to Plant Now, Plant Guide, plant profiles, Good Neighbours,
   and the "This month in the garden" box on the home page.
   Data: assets/js/grow-data.js. Month headlines: MONTH_NOTES below. */
(function () {
  "use strict";
  var CROPS = window.GHCG_CROPS || [];
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var M3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var GROUPS = [["warm", "Warm-season"], ["cool", "Greens and cabbage family"], ["root", "Roots, onions and potatoes"], ["over", "Overwintering"]];

  /* One line per month for Gig Harbor. Edit freely. */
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
    return '<img class="' + (cls || "") + '" src="' + esc(c.img) + '" alt="' + esc(c.name) + '" loading="lazy" referrerpolicy="no-referrer">';
  }
  function plantOut(c, m) { return has(c.sowOut, m) || has(c.plantOut, m); }

  /* Good, bad or neutral, combining both crops' Fryd lists. A "bad" from either side wins. */
  function rel(a, b) {
    if (a === b) return "self";
    if (has(a.bad, b.slug) || has(b.bad, a.slug)) return "bad";
    if (has(a.good, b.slug) || has(b.good, a.slug)) return "good";
    return "ok";
  }

  /* ---------- What to Plant Now ---------- */
  var cols = document.getElementById("now-cols");
  if (cols) {
    var strip = document.getElementById("now-strip");
    var params = new URLSearchParams(location.search);
    var sel = +params.get("m") || thisMonth();
    if (sel < 1 || sel > 12) sel = thisMonth();

    var item = function (c, extra) {
      return '<li><a href="' + link(c) + '">' + img(c, "thumb") + '<span>' + esc(c.name) + (extra ? '<small>' + extra + '</small>' : "") + '</span></a></li>';
    };
    var column = function (title, cls, list, empty) {
      return '<div class="now-col ' + cls + '"><h3>' + title + ' <span class="count">' + list.length + '</span></h3>' +
        (list.length ? '<ul class="crop-list">' + list.join("") + "</ul>" : '<p class="muted">' + empty + "</p>") + "</div>";
    };
    var render = function () {
      document.getElementById("now-title").textContent = MONTHS[sel - 1] + " in Gig Harbor";
      document.getElementById("now-note").textContent = MONTH_NOTES[sel - 1];
      document.getElementById("now-kicker").textContent = sel === thisMonth() ? "This month" : "Looking ahead";
      var a = [], b = [], h = [];
      CROPS.forEach(function (c) {
        if (has(c.sowIn, sel)) a.push(item(c));
        if (plantOut(c, sel)) {
          var how = has(c.sowOut, sel) && has(c.plantOut, sel) ? "seed or starts" : has(c.sowOut, sel) ? "sow seed" : "plant starts";
          b.push(item(c, how));
        }
        if (has(c.harvest, sel)) h.push(item(c));
      });
      cols.innerHTML =
        column("Sow indoors", "in", a, "Nothing to start indoors this month.") +
        column("Plant outdoors", "out", b, "Nothing to sow or plant outside this month.") +
        column("Harvest", "hv", h, "Nothing ready to pick this month.");
      Array.prototype.forEach.call(strip.querySelectorAll("button"), function (btn) {
        btn.setAttribute("aria-pressed", +btn.dataset.m === sel ? "true" : "false");
      });
    };
    var html = "";
    for (var m = 1; m <= 12; m++) {
      var n = 0;
      CROPS.forEach(function (c) { if (has(c.sowIn, m) || plantOut(c, m)) n++; });
      html += '<button type="button" data-m="' + m + '"' + (m === thisMonth() ? ' class="cur"' : "") + '><b>' + M3[m - 1] + "</b><small>" + n + " to plant</small></button>";
    }
    strip.innerHTML = html;
    strip.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;
      sel = +btn.dataset.m;
      history.replaceState(null, "", sel === thisMonth() ? location.pathname : "?m=" + sel);
      render();
    });
    render();
  }

  /* ---------- Plant Guide ---------- */
  var cards = document.getElementById("guide-cards");
  if (cards) {
    var on = { warm: true, cool: true, root: true, over: true };
    var drawCards = function () {
      cards.innerHTML = CROPS.filter(function (c) { return on[c.group]; }).map(function (c) {
        return '<a class="plant-card" href="' + link(c) + '">' + img(c) +
          '<div class="pc-body"><h3>' + esc(c.name) + '</h3>' +
          '<ul class="pc-facts"><li><b>Sun</b>' + esc(c.sun) + '</li><li><b>Water</b>' + esc(c.water) + '</li><li><b>Spacing</b>' + esc(c.spacing) + ' in</li></ul></div></a>';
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
    var slug = new URLSearchParams(location.search).get("crop");
    var c = bySlug[slug];
    if (!c) {
      prof.innerHTML = '<p>We couldn\'t find that plant. <a href="plant-guide.html">See all plants in the guide</a>.</p>';
    } else {
      document.title = c.name + " | Plant Guide | Gig Harbor Community Garden";
      var i = CROPS.indexOf(c), prev = CROPS[(i + CROPS.length - 1) % CROPS.length], next = CROPS[(i + 1) % CROPS.length];
      var nb = function (list) {
        if (!list.length) return '<p class="muted">None listed.</p>';
        list = list.filter(function (s) { return s.indexOf("h:") !== 0; }).concat(list.filter(function (s) { return s.indexOf("h:") === 0; }));
        return '<ul class="chips">' + list.map(function (s) {
          if (s.indexOf("h:") === 0) return '<li><span class="chip herb">' + esc(s.slice(2)) + "</span></li>";
          var o = bySlug[s];
          return '<li><a class="chip" href="' + link(o) + '">' + esc(o.name) + "</a></li>";
        }).join("") + "</ul>";
      };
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

      prof.innerHTML =
        '<p class="crumbs"><a href="plant-guide.html">Plant Guide</a> / ' + esc(c.name) + "</p>" +
        '<div class="profile-top">' + img(c, "hero-img") +
        '<div><h1>' + esc(c.name) + '</h1><p class="latin"><em>' + esc(c.latin) + "</em> · " + esc(c.family) + "</p>" +
        "<p>" + esc(c.about) + "</p>" +
        '<dl class="facts-list">' +
        "<div><dt>Sun</dt><dd>" + esc(c.sun) + "</dd></div>" +
        "<div><dt>Water</dt><dd>" + esc(c.water) + "</dd></div>" +
        "<div><dt>Feeding</dt><dd>" + esc(c.feed) + "</dd></div>" +
        "<div><dt>Spacing</dt><dd>" + esc(c.spacing) + " in apart, rows " + esc(c.rows) + " in</dd></div>" +
        "<div><dt>Sow depth</dt><dd>" + esc(c.depth) + " in</dd></div>" +
        "<div><dt>Grown</dt><dd>" + esc(c.how) + "</dd></div>" +
        "</dl></div></div>" +
        '<section class="profile-sec"><h2>When to grow it in Gig Harbor</h2>' +
        '<div class="season-wrap"><table class="season">' + head + rows + "</table></div>" +
        '<p class="local-note">' + esc(c.note) + "</p>" +
        '<p class="small"><a href="planting-schedule.html">See all crops on the planting schedule</a></p></section>' +
        '<section class="profile-sec nb-cols"><div><h2><span class="mark good" aria-hidden="true">✓</span> Good neighbours</h2>' + nb(c.good) + "</div>" +
        '<div><h2><span class="mark bad" aria-hidden="true">✗</span> Keep apart</h2>' + nb(c.bad) + "</div></section>" +
        '<p class="fryd-link"><a class="btn ghost" href="' + esc(c.frydUrl) + '" target="_blank" rel="noopener">Browse ' + esc(c.name.toLowerCase()) + ' varieties on Fryd ↗</a></p>' +
        '<p class="small muted">Plant facts, photo and neighbours from the <a href="https://fryd.app/en/library" target="_blank" rel="noopener">Fryd plant library</a>. Planting months are for the Gig Harbor area.</p>' +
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
      var g = [], b2 = [];
      CROPS.forEach(function (o) {
        var r = rel(pick, o);
        if (r === "good") g.push(o); else if (r === "bad") b2.push(o);
      });
      var herbsG = pick.good.filter(function (s) { return s.indexOf("h:") === 0; }).map(function (s) { return s.slice(2); });
      var herbsB = pick.bad.filter(function (s) { return s.indexOf("h:") === 0; }).map(function (s) { return s.slice(2); });
      var list = function (arr, herbs) {
        var out = arr.map(function (o) { return '<li><a class="chip" href="' + link(o) + '">' + esc(o.name) + "</a></li>"; })
          .concat(herbs.map(function (h) { return '<li><span class="chip herb">' + esc(h) + "</span></li>"; }));
        return out.length ? '<ul class="chips">' + out.join("") + "</ul>" : '<p class="muted">None.</p>';
      };
      result.innerHTML = '<div class="nb-cols"><div><h3><span class="mark good" aria-hidden="true">✓</span> ' + esc(pick.name) + " grow well with</h3>" + list(g, herbsG) +
        '</div><div><h3><span class="mark bad" aria-hidden="true">✗</span> Keep ' + esc(pick.name.toLowerCase()) + " away from</h3>" + list(b2, herbsB) + "</div></div>";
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
      var SYM = { good: "✓", bad: "✗", ok: "", self: "" };
      var LBL = { good: "grow well together", bad: "keep apart", ok: "no strong effect", self: "" };
      var t = '<thead><tr><td></td>' + CROPS.map(function (c) { return '<th scope="col"><span>' + esc(c.name) + "</span></th>"; }).join("") + "</tr></thead><tbody>";
      CROPS.forEach(function (a) {
        t += '<tr><th scope="row">' + esc(a.name) + "</th>";
        CROPS.forEach(function (b) {
          var r = rel(a, b);
          t += '<td class="' + r + '"' + (r !== "self" ? ' title="' + esc(a.name + " + " + b.name + ": " + LBL[r]) + '"' : "") + ">" + SYM[r] + "</td>";
        });
        t += "</tr>";
      });
      mx.innerHTML = t + "</tbody>";
    }
  }

  /* ---------- Search Plant Varieties: open a crop's Fryd page in the frame ---------- */
  var frame = document.getElementById("fryd-frame");
  if (frame) {
    var fc = bySlug[new URLSearchParams(location.search).get("crop")];
    if (fc && fc.frydUrl) frame.src = fc.frydUrl;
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
