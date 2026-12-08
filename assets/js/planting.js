/* PLANTING SCHEDULE
   Each crop: [name, how grown, group, start indoors months, sow outdoors months,
               plant starts months, harvest months, note]. Months are 1 (Jan) to 12 (Dec). */
(function () {
  "use strict";
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var K = [["in", "Start indoors"], ["ds", "Sow outdoors"], ["tp", "Plant starts"], ["hv", "Harvest"]];
  var G = [["warm", "Warm-season"], ["cool", "Greens and cabbage family"], ["root", "Roots, onions and potatoes"], ["over", "Overwintering"]];
  var C = [
    ["Tomatoes", "from starts", "warm", [3, 4], [], [5, 6], [7, 8, 9, 10], "Start seed indoors in March and April. Set out only when nights stay above 55°F, usually late May around here. Pick green fruit before the first fall frost and ripen indoors."],
    ["Peppers", "from starts", "warm", [2, 3], [], [6], [8, 9, 10], "Need even more warmth than tomatoes. A south wall, black plastic mulch or a cloche helps them ripen in our cool summers."],
    ["Zucchini and summer squash", "seed or starts", "warm", [5], [5, 6], [6], [7, 8, 9], "Sow outdoors once soil reaches 65°F, typically late May. Handle starts gently: roots dislike being disturbed."],
    ["Winter squash and pumpkins", "seed or starts", "warm", [5], [5, 6], [6], [9, 10], "Long season crop. Plant by early June so fruit cures before the fall rains. Harvest before the first hard frost."],
    ["Cucumbers", "seed or starts", "warm", [5], [6], [6], [7, 8, 9], "Wait for warm soil. A cloche or row cover for the first weeks speeds them up a lot here."],
    ["Beans (bush and pole)", "from seed", "warm", [], [5, 6, 7], [], [7, 8, 9, 10], "Sow from late May. Bush beans can be sown until late July for a fall picking; pole beans by July 1."],
    ["Sweet corn", "from seed", "warm", [], [5, 6], [], [8, 9], "Plant in blocks, not single rows, for good pollination. Choose early varieties for our short, cool summers."],
    ["Peas", "from seed", "cool", [], [3, 4, 7], [], [5, 6, 7, 10], "One of the first crops of spring. Sow again by mid-July for a modest fall crop."],
    ["Lettuce", "seed or starts", "cool", [2, 3], [3, 4, 5, 6, 7, 8], [4, 5, 8], [5, 6, 7, 8, 9, 10, 11], "Sow small amounts every 2 to 3 weeks. Leaf lettuce can be sown until mid-August for fall salads."],
    ["Spinach", "from seed", "cool", [], [3, 4, 8, 9], [], [3, 4, 5, 6, 10, 11], "Bolts in long summer days, so grow it in spring and fall. A September sowing overwinters for early spring picking."],
    ["Kale", "seed or starts", "cool", [2, 3, 6], [4, 5, 6, 7], [4, 5, 7, 8], [1, 2, 3, 6, 7, 8, 9, 10, 11, 12], "The PNW winter staple. A July sowing or August planting feeds you through winter; frost makes it sweeter."],
    ["Swiss chard", "from seed", "cool", [], [4, 5, 6, 7], [], [6, 7, 8, 9, 10, 11], "Sow by mid-July for fall; a late August sowing can overwinter for early spring leaves."],
    ["Broccoli", "from starts", "cool", [2, 3, 6], [], [4, 5, 7, 8], [6, 7, 9, 10, 11], "Set out spring starts in April. Plant fall starts by mid-August for harvests into late November."],
    ["Cabbage", "from starts", "cool", [2, 3, 5, 6], [], [4, 5, 7], [7, 8, 9, 10, 11], "Spring and fall crops both do well. Ballhead types planted in July hold into early winter."],
    ["Carrots", "from seed", "root", [], [4, 5, 6, 7], [], [7, 8, 9, 10, 11, 12], "Sow directly; they do not transplant. Sow by mid-July for carrots you can leave in the ground and dig through winter."],
    ["Beets", "from seed", "root", [], [4, 5, 6, 7], [], [7, 8, 9, 10, 11], "Sow from April until August 1 for roots, and until September for greens."],
    ["Radishes", "from seed", "root", [], [3, 4, 5, 6, 7, 8, 9], [], [4, 5, 6, 7, 8, 9, 10], "Ready in about a month. Sow a short row every couple of weeks; winter radish types go in during July."],
    ["Onions", "seed, sets or starts", "root", [1, 2], [8], [3, 4], [7, 8, 9], "Start seed indoors in winter or plant sets and starts in early spring. Sow overwintering types in August."],
    ["Potatoes", "seed potatoes", "root", [], [4, 5], [], [7, 8, 9, 10], "Plant certified seed potatoes in April and May. New potatoes in July; main crop once the vines die back."],
    ["Garlic", "cloves", "over", [], [10, 11], [], [6, 7], "Plant cloves from late October to mid-November. Harvest when the lower third of the leaves turn brown."],
    ["Fava beans", "from seed", "over", [], [2, 3, 10, 11], [], [5, 6], "Sow in fall to overwinter or in late winter. A good cover crop that also feeds you."],
    ["Brussels sprouts", "from starts", "over", [4, 5], [6], [6, 7], [1, 2, 9, 10, 11, 12], "Sow by July 1 and transplant by August 1. Sprouts sweeten after frost and are picked into winter."]
  ];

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
