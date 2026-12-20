/* PLANTING SCHEDULE
   To change a crop's months or notes, edit assets/js/grow-data.js. Months are 1 (Jan) to 12 (Dec). */
(function () {
  "use strict";
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var K = [["in", "Start indoors"], ["ds", "Sow outdoors"], ["tp", "Plant starts"], ["hv", "Harvest"]];
  var G = [["warm", "Warm-season"], ["cool", "Greens and cabbage family"], ["root", "Roots, onions and potatoes"], ["over", "Overwintering"]];
  /* Crop data lives in assets/js/grow-data.js, shared with the Grow With Us pages. */
  var C = (window.GHCG_CROPS || []).map(function (c) {
    return [c.name, c.how, c.group, c.sowIn, c.sowOut, c.plantOut, c.harvest, c.note];
  });

  var table = document.getElementById("plant-grid");
  if (!table) return;
  var thead = table.querySelector("thead"), tbody = table.querySelector("tbody");
  var show = { in: true, ds: true, tp: true, hv: true };
  var groups = { warm: true, cool: true, root: true, over: true };
  var open = null;
  var now = new Date().getMonth() + 1;

  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  thead.innerHTML = '<tr><th class="crop-h" scope="col">Vegetable</th>' +
    M.map(function (m, i) { return '<th scope="col" class="' + (i + 1 === now ? "cur" : "") + '">' + m + "</th>"; }).join("") + "</tr>";

  function lane(arr, k, m) {
    if (arr.indexOf(m) === -1) return "<i></i>";
    var prev = m === 1 ? 12 : m - 1, next = m === 12 ? 1 : m + 1;
    return '<i class="' + k + (arr.indexOf(prev) === -1 ? " s" : "") + (arr.indexOf(next) === -1 ? " e" : "") + '"></i>';
  }
  function label(c, m) {
    return K.filter(function (k, j) { return c[3 + j].indexOf(m) !== -1; }).map(function (k) { return k[1]; }).join(", ") || "nothing";
  }

  function render() {
    table.className = "plant-grid " + K.filter(function (k) { return !show[k[0]]; }).map(function (k) { return "hide-" + k[0]; }).join(" ");
    var html = "";
    G.forEach(function (g) {
      if (!groups[g[0]]) return;
      html += '<tr class="g"><td colspan="13">' + g[1] + "</td></tr>";
      C.forEach(function (c, i) {
        if (c[2] !== g[0]) return;
        html += '<tr><td class="n"><button class="crop" data-i="' + i + '" aria-expanded="' + (open === i) + '">' + esc(c[0]) + "<small>" + esc(c[1]) + "</small></button></td>";
        for (var m = 1; m <= 12; m++) {
          html += '<td class="c' + (m === now ? " cur" : "") + '" title="' + M[m - 1] + ": " + label(c, m) + '"><div class="ln">' +
            K.map(function (k, x) { return lane(c[3 + x], k[0], m); }).join("") + "</div></td>";
        }
        html += "</tr>";
        if (open === i) html += '<tr class="note"><td colspan="13"><p><strong>' + esc(c[0]) + ".</strong> " + esc(c[7]) + "</p></td></tr>";
      });
    });
    tbody.innerHTML = html;
  }

  function chips(el, list, state, swatch) {
    list.forEach(function (item) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-pressed", "true");
      b.innerHTML = (swatch ? '<span class="sw ' + item[0] + '"></span>' : "") + item[1];
      b.addEventListener("click", function () {
        state[item[0]] = !state[item[0]];
        b.setAttribute("aria-pressed", state[item[0]] ? "true" : "false");
        render();
      });
      el.appendChild(b);
    });
  }
  chips(document.getElementById("plant-kinds"), K, show, true);
  chips(document.getElementById("plant-groups"), G, groups, false);

  tbody.addEventListener("click", function (e) {
    var b = e.target.closest(".crop");
    if (!b) return;
    var i = +b.dataset.i;
    open = open === i ? null : i;
    render();
    var again = tbody.querySelector('.crop[data-i="' + i + '"]');
    if (again) again.focus();
  });

  render();
})();
