/* ekron.ai motion. Every word is already in the HTML; this file only shows it over time. One easing everywhere
   (site.css), nothing loops without a pause toggle, and under reduced motion nothing moves. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EASE = "cubic-bezier(0.2, 0, 0, 1)";

  function once(el, threshold, fn) {
    if (!("IntersectionObserver" in window)) return fn();
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(); }
    }, { threshold: threshold });
    io.observe(el);
  }

  /* ---------- Blocks fade in and rise 16px, once, 560ms, 80ms apart within a group. */
  function reveals() {
    var all = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (reduce) return all.forEach(function (el) { el.classList.add("is-in"); });
    document.querySelectorAll("[data-reveal-group]").forEach(function (group) {
      group.querySelectorAll("[data-reveal]").forEach(function (el, i) { el.style.transitionDelay = i * 80 + "ms"; });
    });
    all.forEach(function (el) { once(el, 0.15, function () { el.classList.add("is-in"); }); });
  }

  /* ---------- A clock that only runs while not paused: the ask demo waits on it. */
  function Clock() { this.paused = 0; }
  Clock.prototype.wait = function (ms) {
    var self = this;
    return new Promise(function (resolve) {
      var left = ms, last = performance.now();
      (function tick() {
        var now = performance.now();
        if (!self.paused) left -= now - last;
        last = now;
        if (left <= 0) resolve(); else setTimeout(tick, Math.min(50, Math.max(left, 10)));
      })();
    });
  };

  /* ---------- 1. The ask demo: types each question, shows the answer row by row, holds, moves on. */
  function askDemo() {
    var panel = document.querySelector("[data-ask]");
    if (!panel) return;
    var items = Array.prototype.slice.call(panel.querySelectorAll("[data-ask-item]"));
    if (reduce) return items.forEach(function (item) { item.classList.add("is-active"); });

    var clock = new Clock();
    var toggle = panel.querySelector("[data-ask-toggle]");
    var held = { hover: false, focus: false, user: false };
    function sync() { clock.paused = held.hover || held.focus || held.user ? 1 : 0; }
    panel.addEventListener("mouseenter", function () { held.hover = true; sync(); });
    panel.addEventListener("mouseleave", function () { held.hover = false; sync(); });
    panel.addEventListener("focusin", function () { held.focus = true; sync(); });
    panel.addEventListener("focusout", function () { held.focus = false; sync(); });
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      held.user = !held.user;
      toggle.setAttribute("aria-pressed", String(held.user));
      sync();
    });

    // Each question's own letters, so they can be shown one at a time. The text stays the same.
    items.forEach(function (item) {
      var q = item.querySelector("[data-ask-question]");
      var text = q.textContent;
      q.textContent = "";
      var whole = document.createElement("span");
      whole.className = "ek-sr";
      whole.textContent = text;
      q.appendChild(whole);
      Array.prototype.forEach.call(text, function (ch) {
        var span = document.createElement("span");
        span.className = "ek-ch";
        span.setAttribute("aria-hidden", "true");
        span.textContent = ch;
        q.appendChild(span);
      });
    });

    function reset(item) {
      item.querySelectorAll(".ek-ch").forEach(function (c) { c.classList.remove("is-on"); });
      item.querySelectorAll("[data-ask-row]").forEach(function (r) { r.classList.add("is-waiting"); });
    }
    items.forEach(reset);
    items[0].classList.add("is-active");

    async function play() {
      for (var i = 0; ; i = (i + 1) % items.length) {
        var item = items[i];
        items.forEach(function (it) { it.classList.toggle("is-active", it === item); });
        reset(item);
        var chars = item.querySelectorAll(".ek-ch");
        for (var c = 0; c < chars.length; c++) { chars[c].classList.add("is-on"); await clock.wait(34); }
        await clock.wait(300);
        var rows = item.querySelectorAll("[data-ask-row]");
        for (var r = 0; r < rows.length; r++) { rows[r].classList.remove("is-waiting"); await clock.wait(170); }
        await clock.wait(4600);
      }
    }
    once(panel, 0.3, play);
  }

  /* ---------- 3. The diagram: lines from each input into the memory and out to each agent. */
  function diagram() {
    var box = document.querySelector("[data-diagram]");
    if (!box) return;
    var svg = box.querySelector("[data-diagram-lines]");
    var inputs = box.querySelectorAll("[data-diagram-inputs] .ek-chip");
    var outputs = box.querySelectorAll("[data-diagram-outputs] .ek-chip");
    var memory = box.querySelector("[data-diagram-memory]");
    var NS = "http://www.w3.org/2000/svg";
    var paths = { in: [], out: [] };

    function curve(x1, y1, x2, y2) {
      var mx = (x1 + x2) / 2;
      return "M" + x1 + " " + y1 + "C" + mx + " " + y1 + " " + mx + " " + y2 + " " + x2 + " " + y2;
    }
    function draw() {
      svg.textContent = "";
      paths = { in: [], out: [] };
      if (getComputedStyle(svg).display === "none") return;
      var b = box.getBoundingClientRect();
      var m = memory.getBoundingClientRect();
      var my = m.top + m.height / 2 - b.top;
      function add(kind, d) {
        var line = document.createElementNS(NS, "path");
        line.setAttribute("class", "ek-line");
        line.setAttribute("d", d);
        var pulse = document.createElementNS(NS, "path");
        pulse.setAttribute("class", "ek-pulse");
        pulse.setAttribute("d", d);
        svg.appendChild(line);
        svg.appendChild(pulse);
        paths[kind].push(pulse);
      }
      inputs.forEach(function (chip) {
        var r = chip.getBoundingClientRect();
        add("in", curve(r.right - b.left, r.top + r.height / 2 - b.top, m.left - b.left, my));
      });
      outputs.forEach(function (chip) {
        var r = chip.getBoundingClientRect();
        add("out", curve(m.right - b.left, my, r.left - b.left, r.top + r.height / 2 - b.top));
      });
    }
    draw();
    window.addEventListener("resize", draw);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    if (reduce || !svg.animate) return;

    // A short bright stretch runs along each input line, then each output line: four times, then it stops.
    function run(list) {
      return Promise.all(list.map(function (p) {
        var len = p.getTotalLength(), seg = 56;
        p.style.strokeDasharray = seg + " " + (len + seg);
        return p.animate(
          [{ strokeDashoffset: seg, opacity: 1 }, { strokeDashoffset: -len, opacity: 1 }],
          { duration: 900, easing: EASE }
        ).finished;
      }));
    }
    once(box, 0.4, async function () {
      for (var n = 0; n < 4; n++) {
        await run(paths.in);
        await run(paths.out);
      }
    });
  }

  /* ---------- 5. Tabs, and each panel's log rows one after another. */
  function logRows(panel) {
    var rows = panel.querySelectorAll("[data-log-row]");
    if (reduce) return;
    rows.forEach(function (r) { r.classList.add("is-waiting"); });
    rows.forEach(function (r, i) { setTimeout(function () { r.classList.remove("is-waiting"); }, 200 + i * 600); });
  }

  function tabs() {
    var root = document.querySelector("[data-tabs]");
    if (!root) return;
    var tabsEls = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll("[data-tabpanel]"));
    var seen = false;

    function select(i, focus) {
      tabsEls.forEach(function (t, j) {
        t.setAttribute("aria-selected", String(i === j));
        t.tabIndex = i === j ? 0 : -1;
      });
      panels.forEach(function (p, j) {
        p.hidden = i !== j;
        p.classList.remove("is-entering");
      });
      if (focus) tabsEls[i].focus();
      if (!reduce) { void panels[i].offsetWidth; panels[i].classList.add("is-entering"); }
      if (seen) logRows(panels[i]);
    }
    tabsEls.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i, false); });
      t.addEventListener("keydown", function (e) {
        var to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabsEls.length - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        select((to + tabsEls.length) % tabsEls.length, true);
      });
    });
    panels.forEach(function (p, j) { p.hidden = j !== 0; });
    // The first panel's rows wait until the section scrolls into view.
    if (!reduce) panels[0].querySelectorAll("[data-log-row]").forEach(function (r) { r.classList.add("is-waiting"); });
    once(root, 0.25, function () {
      seen = true;
      var current = panels.filter(function (p) { return !p.hidden; })[0];
      logRows(current);
    });
  }

  reveals();
  askDemo();
  diagram();
  tabs();
})();
