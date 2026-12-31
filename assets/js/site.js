/* Gig Harbor Community Garden — site behavior */
(function () {
  "use strict";

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- Keep the tabs on screen while scrolling ---------- */
  var masthead = document.querySelector(".masthead");
  if (masthead && nav && toggle) {
    var setBar = function () {
      var row = toggle.offsetWidth ? toggle : nav; // phones keep the Menu button, wider windows keep the tabs
      var above = Math.max(0, row.getBoundingClientRect().top - masthead.getBoundingClientRect().top - 10);
      var root = document.documentElement;
      root.style.setProperty("--stick-top", -above + "px");
      root.style.setProperty("--bar", row.offsetHeight + 20 + "px");
      root.classList.add("has-bar");
      masthead.classList.add("sticks");
    };
    setBar();
    window.addEventListener("resize", setBar);
    window.addEventListener("load", setBar);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(setBar);
  }

  /* ---------- Grow With Us drop-down ---------- */
  Array.prototype.forEach.call(document.querySelectorAll(".nav-drop"), function (d) {
    var b = d.querySelector(".nav-drop-btn");
    if (!b) return;
    b.addEventListener("click", function () {
      var open = d.classList.toggle("open");
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!d.contains(e.target)) { d.classList.remove("open"); b.setAttribute("aria-expanded", "false"); }
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { d.classList.remove("open"); b.setAttribute("aria-expanded", "false"); b.focus(); }
    });
  });

  /* ---------- Events ---------- */
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  function nthWeekday(year, month, week, weekday) {
    var first = new Date(year, month - 1, 1);
    var offset = (weekday - first.getDay() + 7) % 7;
    return new Date(year, month - 1, 1 + offset + (week - 1) * 7);
  }

  function fmtTime(hhmm) {
    if (!hhmm) return "";
    var p = hhmm.split(":"), h = +p[0], m = p[1];
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + (m === "00" ? "" : ":" + m) + " " + ap;
  }

  function timeRange(ev) {
    return ev.end ? fmtTime(ev.start) + " to " + fmtTime(ev.end) : fmtTime(ev.start);
  }

  function allEvents() {
    var cfg = window.GARDEN_EVENTS;
    if (!cfg) return [];
    var list = [];
    cfg.RECURRING.forEach(function (r) {
      cfg.SEASON_MONTHS.forEach(function (m) {
        var d = nthWeekday(cfg.SEASON_YEAR, m, r.week, r.weekday);
        list.push(Object.assign({}, r, { date: d }));
      });
    });
    cfg.ONE_OFF_EVENTS.forEach(function (e) {
      var p = e.date.split("-");
      list.push(Object.assign({}, e, { date: new Date(+p[0], +p[1] - 1, +p[2]) }));
    });
    list.sort(function (a, b) { return a.date - b.date || a.start.localeCompare(b.start); });
    return list;
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function icsStamp(date, hhmm) {
    return date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate()) + "T" + hhmm.replace(":", "") + "00";
  }

  function icsFor(ev) {
    var lines = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gig Harbor Community Garden//Events//EN",
      "BEGIN:VEVENT",
      "UID:" + icsStamp(ev.date, ev.start || "00:00") + "-" + (ev.id || ev.type) + "@ghcg",
      "DTSTAMP:" + icsStamp(new Date(), "00:00") + "Z",
      ev.start // no time yet: make it an all-day entry
        ? "DTSTART;TZID=America/Los_Angeles:" + icsStamp(ev.date, ev.start)
        : "DTSTART;VALUE=DATE:" + icsStamp(ev.date, "00:00").slice(0, 8)
    ];
    if (ev.end) lines.push("DTEND;TZID=America/Los_Angeles:" + icsStamp(ev.date, ev.end));
    lines.push("SUMMARY:" + ev.title, "LOCATION:" + ev.place, "DESCRIPTION:" + (ev.note || ""), "END:VEVENT", "END:VCALENDAR");
    return lines.join("\r\n");
  }

  function addToCalendarLink(ev) {
    var a = document.createElement("a");
    a.className = "btn ghost";
    a.textContent = "Add to calendar";
    a.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(icsFor(ev));
    a.download = ev.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase() + ".ics";
    return a;
  }

  var TYPE_LABEL = { potluck: "Potluck", cleanup: "Garden party", tutorial: "Tutorial", board: "Meeting" };

  function eventItem(ev, withButton) {
    var li = document.createElement("li");
    li.className = "event";
    li.dataset.type = ev.type;
    li.innerHTML =
      '<div class="date-badge" aria-hidden="true"><span class="m">' + MONTHS[ev.date.getMonth()].slice(0, 3) +
      '</span><span class="d">' + ev.date.getDate() + '</span><span class="w">' + DAYS[ev.date.getDay()].slice(0, 3) + "</span></div>" +
      "<div><h3></h3><p class=\"when\"></p><p class=\"note\"></p></div>";
    li.querySelector("h3").innerHTML = '<span class="tag-pill ' + ev.type + '">' + TYPE_LABEL[ev.type] + "</span>";
    li.querySelector("h3").appendChild(document.createTextNode(ev.title));
    li.querySelector(".when").textContent =
      DAYS[ev.date.getDay()] + ", " + MONTHS[ev.date.getMonth()] + " " + ev.date.getDate() + ", " + ev.date.getFullYear() +
      (ev.start ? " · " + timeRange(ev) : "") + (ev.place ? " · " + ev.place : "");
    li.querySelector(".note").textContent = ev.note || "";
    if (withButton) li.appendChild(addToCalendarLink(ev));
    return li;
  }

  function upcoming(list) {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    return list.filter(function (e) { return e.date >= today; });
  }

  // Home page: next two events
  var nextBox = document.getElementById("next-events");
  if (nextBox) {
    upcoming(allEvents()).filter(function (e) { return e.type !== "tutorial"; }).slice(0, 2).forEach(function (ev) {
      nextBox.appendChild(eventItem(ev, false));
    });
  }

  // Events page: filterable list
  var listBox = document.getElementById("event-list");
  if (listBox) {
    var events = upcoming(allEvents());
    events.forEach(function (ev) { listBox.appendChild(eventItem(ev, true)); });
    document.querySelectorAll(".filters button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".filters button").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        var f = btn.dataset.filter;
        listBox.querySelectorAll(".event").forEach(function (li) {
          li.hidden = !(f === "all" || li.dataset.type === f);
        });
      });
    });
  }

  // Events page: month grid
  var gridBox = document.getElementById("month-grid");
  if (gridBox) {
    var cfg = window.GARDEN_EVENTS;
    var evs = allEvents();
    var month = cfg.SEASON_MONTHS[0];
    var year = cfg.SEASON_YEAR;
    var next = upcoming(evs)[0]; // open on the month of the next event
    if (next) { month = next.date.getMonth() + 1; year = next.date.getFullYear(); }
    var label = document.getElementById("month-label");

    var draw = function () {
      var first = new Date(year, month - 1, 1);
      var daysIn = new Date(year, month, 0).getDate();
      var html = '<table class="month-grid"><caption class="sr-only">' + MONTHS[month - 1] + " " + year + "</caption><thead><tr>";
      DAYS.forEach(function (d) { html += '<th scope="col">' + d.slice(0, 3) + "</th>"; });
      html += "</tr></thead><tbody><tr>";
      for (var i = 0; i < first.getDay(); i++) html += '<td class="empty"></td>';
      for (var day = 1; day <= daysIn; day++) {
        var col = (first.getDay() + day - 1) % 7;
        if (col === 0 && day !== 1) html += "</tr><tr>";
        html += '<td><span class="n">' + day + "</span>";
        evs.forEach(function (e) {
          if (e.date.getFullYear() === year && e.date.getMonth() === month - 1 && e.date.getDate() === day) {
            html += '<span class="ev ' + e.type + '">' + (e.start ? fmtTime(e.start) + " " : "") + e.title.replace(/^Tutorial \(example\): /, "Tutorial: ") + "</span>";
          }
        });
        html += "</td>";
      }
      var tail = (7 - ((first.getDay() + daysIn) % 7)) % 7;
      for (var j = 0; j < tail; j++) html += '<td class="empty"></td>';
      html += "</tr></tbody></table>";
      gridBox.innerHTML = html;
      label.textContent = MONTHS[month - 1] + " " + year;
    };
    document.getElementById("prev-month").addEventListener("click", function () {
      month--; if (month < 1) { month = 12; year--; } draw();
    });
    document.getElementById("next-month").addEventListener("click", function () {
      month++; if (month > 12) { month = 1; year++; } draw();
    });
    draw();
  }

  /* ---------- Forms (proof of concept) ----------
     Until a real form service is connected, forms show a thank-you message
     instead of sending. See README.md, "Connect the forms". */
  document.querySelectorAll("form[data-demo]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      if (form.action.indexOf("YOUR_FORM_ID") === -1) return; // real service connected: submit normally
      e.preventDefault();
      var msg = form.querySelector(".form-result");
      if (msg) {
        msg.hidden = false;
        msg.focus();
      }
      form.reset();
    });
  });
})();
