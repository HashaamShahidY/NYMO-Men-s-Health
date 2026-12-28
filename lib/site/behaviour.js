/* NYMO Men's Health: interactive product screens (made-up patients only).
   Called by <NymoBehaviour/> after initCore, once per page view. Every listener is tied to `signal`,
   so nothing runs on after the visitor leaves the page.
   Each block is driven by a data-attribute and works without the others. */
export function initSite(signal) {
  "use strict";
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var track = function (e, x) { window.nymoTrack && window.nymoTrack(e, x || {}); };
  var on = function (el, ev, fn) { if (el) el.addEventListener(ev, fn, { signal: signal }); };
  function flash(el) { if (reduce || !el) return; el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  function nowTime() { var t = new Date(); return ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2); }
  function press(group, btn) { group.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); }); }
  function pressed(b) { return b.getAttribute("aria-pressed") === "true"; }
  function say(p, text) { $("span", p).textContent = text; p.hidden = false; flash(p); }

  /* ---------- tabs: arrows, Home and End move between tabs, select follows focus ---------- */
  $$("[data-tabset]").forEach(function (s) {
    var tabs = $$('[role="tab"]', s), panels = $$('[role="tabpanel"]', s);
    function select(i) {
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach(function (p, k) { p.hidden = k !== i; });
    }
    tabs.forEach(function (t, i) {
      on(t, "click", function () { select(i); });
      on(t, "keydown", function (e) {
        var n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); n = (n + tabs.length) % tabs.length; select(n); tabs[n].focus();
      });
    });
  });

  /* ---------- lines that tick, with a "x of y" count; data-gate also opens or holds a next step ---------- */
  $$("[data-tick]").forEach(function (t) {
    on(t, "click", function () {
      t.setAttribute("aria-pressed", pressed(t) ? "false" : "true");
      var c = t.closest("[data-consent]"); if (!c) return;
      var all = $$("[data-tick]", c), n = all.filter(pressed).length, out = $("[data-count]", c), full = n === all.length;
      out.textContent = n + " of " + all.length + " recorded"; out.className = "pill " + (full ? "pill-ok" : "pill-info");
      var g = "gate" in c.dataset ? $("[data-gate-msg]", c.parentNode) : null;
      if (g) { $("span", g).textContent = full ? g.dataset.open : g.dataset.shut.replace("One check is", all.length - n > 1 ? all.length - n + " checks are" : "One check is"); g.classList.toggle("clear", full); }
    });
  });

  /* ---------- one-off actions: the button's message appears beside it ---------- */
  $$("[data-do]").forEach(function (b) {
    on(b, "click", function () { say(b.parentNode.querySelector(".done-msg"), b.dataset.do); b.disabled = true; });
  });

  /* ---------- filters ---------- */
  $$("[data-filter]").forEach(function (s) {
    var btns = $$("[data-f]", s), rows = $$("[data-s]", s);
    btns.forEach(function (b) {
      on(b, "click", function () { press(btns, b); rows.forEach(function (r) { r.hidden = b.dataset.f !== "all" && r.dataset.s !== b.dataset.f; }); });
    });
  });

  /* ---------- results and review panel (signature): markers slide to the chosen review ---------- */
  $$("[data-results]").forEach(function (s) {
    var btns = $$("[data-review]", s), read = function (k) { return JSON.parse(s.dataset[k]); }, comment = read("comment"), next = read("next"), when = read("when");
    var rows = $$("[data-test]", s).map(function (li) { return { el: li, d: JSON.parse(li.dataset.test), dots: $$("[data-dot]", li) }; });
    function show(i) {
      rows.forEach(function (r) {
        $("[data-val]", r.el).textContent = r.d.v[i];
        $("[data-dec]", r.el).textContent = r.d.d[i];
        var st = $("[data-state]", r.el); $(":scope > span", st).textContent = r.d.s[i]; st.classList.toggle("out", r.d.s[i] !== "In range");
        r.dots.forEach(function (dot, k) { dot.className = k === i ? "now" : k < i ? "was" : "next"; dot.style.left = r.d.p[Math.min(k, i)] + "%"; });
      });
      $("[data-comment-out]", s).textContent = comment[i];
      $("[data-when-out]", s).textContent = when[i];
      $("[data-next-out]", s).textContent = next[i];
      flash($(".rs-note", s));
    }
    btns.forEach(function (b, i) { on(b, "click", function () { press(btns, b); show(i); track("demo_result_review", { review: b.textContent }); }); });
  });

  /* ---------- one test over a year ---------- */
  $$("[data-trend]").forEach(function (s) {
    var btns = $$("[data-series-btn]", s), series = $$("[data-tr-series]", s), data = series.map(function (x) { return JSON.parse(x.dataset.trSeries); });
    var pts = $$("[data-tr-pt]", s), dec = JSON.parse(s.dataset.dec), months = JSON.parse(s.dataset.months), cur = +s.dataset.start, k = 0, plot = $("[data-tr-plot]", s);
    function show() {
      var D = data[k];
      $("[data-tr-val]", s).textContent = D.v[cur]; $("[data-tr-unit]", s).textContent = D.u;
      $("[data-tr-month]", s).textContent = months[cur]; $("[data-tr-state]", s).textContent = D.s[cur];
      $("[data-tr-dec]", s).textContent = dec[cur]; $("[data-tr-cross]", s).style.left = D.x[cur] + "%";
      series.forEach(function (x, i) { x.classList.toggle("on", i === k); });
      press(pts, pts[cur]);
    }
    btns.forEach(function (b, i) { on(b, "click", function () { press(btns, b); k = i; show(); }); });
    pts.forEach(function (b, i) { on(b, "click", function () { cur = i; show(); }); });
    function near(e) {
      var r = plot.getBoundingClientRect(), at = ((e.clientX - r.left) / r.width) * 100, best = 0;
      data[k].x.forEach(function (x, i) { if (Math.abs(x - at) < Math.abs(data[k].x[best] - at)) best = i; });
      if (best !== cur) { cur = best; show(); }
    }
    on(plot, "pointermove", near); on(plot, "pointerdown", near);
  });

  /* ---------- connected platform diagram ---------- */
  $$("[data-hub]").forEach(function (s) {
    var nodes = $$("[data-node]", s), wires = $$("[data-wire]", s), line = $("[data-hub-line]", s);
    nodes.forEach(function (n, i) {
      on(n, "click", function () { press(nodes, n); wires.forEach(function (w, k) { w.classList.toggle("on", k === i); }); line.textContent = n.dataset.line; flash(line); });
    });
  });

  /* ---------- status trails: online journey, pharmacy order ---------- */
  $$("[data-trail]").forEach(function (s) {
    var li = $$("li", s), b = $("[data-trail-next]", s), live = $("[data-trail-live]", s), label = $("span", b), idle = label.textContent;
    var start = li.findIndex(function (l) { return l.className === "now"; }), at = start;
    on(b, "click", function () {
      at = at >= li.length - 1 ? start : at + 1;
      li.forEach(function (l, i) { l.className = i < at ? "done" : i === at ? "now" : ""; });
      label.textContent = at === li.length - 1 ? "Start again" : idle;
      live.textContent = "Step " + (at + 1) + " of " + li.length;
    });
  });

  /* ---------- review schedule ---------- */
  $$("[data-sched]").forEach(function (s) {
    var p = $$("[data-point]", s), out = $("[data-sched-count]", s);
    p.forEach(function (b) {
      on(b, "click", function () {
        b.setAttribute("aria-pressed", pressed(b) ? "false" : "true");
        var n = p.filter(pressed).length; out.textContent = n + (n === 1 ? " point set" : " points set");
        var save = $("[data-do]", s); save.disabled = false; $(".done-msg", s).hidden = true;
      });
    });
  });

  /* ---------- membership: pause beside the overdue review ---------- */
  $$("[data-member]").forEach(function (s) {
    var b = $("[data-mb-toggle]", s), st = $("[data-mb-state]", s);
    on(b, "click", function () {
      var off = !pressed(b); b.setAttribute("aria-pressed", off ? "true" : "false");
      b.textContent = off ? "Restart the plan" : "Pause the plan";
      st.textContent = off ? "Paused" : "Active"; st.className = "pill " + (off ? "pill-grey" : "pill-ok");
      $("[data-mb-pay]", s).textContent = off ? "On hold" : "1 August";
      $("[data-mb-paynote]", s).textContent = off ? "Nothing is taken while paused" : "Monthly, by card";
      $("[data-mb-msg]", s).textContent = off ? "Paused. Payments restart when a clinician completes the review." : "This plan renews before the overdue review. Pause it until the review is done?";
      track("demo_membership_pause", {});
    });
  });

  /* ---------- patient portal ---------- */
  $$("[data-portal]").forEach(function (s) {
    var tasks = $$("[data-task]", s), left = $("[data-tasks-left]", s);
    tasks.forEach(function (t) {
      on(t, "click", function () {
        t.setAttribute("aria-pressed", pressed(t) ? "false" : "true");
        var n = tasks.filter(function (x) { return !pressed(x); }).length;
        left.textContent = n ? n + (n === 1 ? " thing" : " things") + " to do" : "All done. See you on Thursday.";
      });
    });
  });

  /* ---------- branded website: the clinic's own colour ---------- */
  $$("[data-brand]").forEach(function (s) {
    var btns = $$("[data-c]", s);
    btns.forEach(function (b) { on(b, "click", function () { press(btns, b); s.style.setProperty("--b", b.dataset.c); s.style.setProperty("--bs", b.dataset.soft); }); });
  });

  /* ---------- AI documentation: the same line lights up in both letters; the clinician approves ---------- */
  $$("[data-ai]").forEach(function (a) {
    var state = $("[data-ai-state]", a), stamp = $("[data-approved]", a), wait = $("[data-ai-wait]", a), appr = $("[data-approve]", a), reset = $("[data-ai-reset]", a), lines = $$("[data-line]", a);
    lines.forEach(function (p) {
      on(p, "pointerenter", function () { lines.forEach(function (q) { q.classList.toggle("lit", q.dataset.line === p.dataset.line); }); });
      on(p, "pointerleave", function () { lines.forEach(function (q) { q.classList.remove("lit"); }); });
    });
    on(reset, "click", function () { stamp.hidden = true; wait.hidden = false; state.textContent = "Waiting for approval"; state.className = "pill pill-warn"; a.classList.add("is-waiting"); appr.focus(); });
    on(appr, "click", function () {
      $("[data-approved-time]", a).textContent = "Today, " + nowTime();
      state.textContent = "Approved"; state.className = "pill pill-ok"; stamp.hidden = false; wait.hidden = true; a.classList.remove("is-waiting");
      flash(stamp); reset.focus(); track("demo_ai_approved", {});
    });
  });

  /* ---------- pricing quote builder ---------- */
  $$("[data-quote]").forEach(function (q) {
    var out = $("[data-q-summary]", q), link = $("[data-q-link]", q), size = $("[data-q-size]", q), sizeOut = $("[data-q-size-out]", q);
    on(q, "submit", function (e) { e.preventDefault(); }); // builder only, nothing to send
    function upd() {
      var svc = ($('input[name="svc"]:checked', q) || {}).value || "";
      $$("[data-svc-card]", q).forEach(function (c) { c.classList.toggle("on", $("input", c).checked); });
      var n = +size.value, team = n + (n === 1 ? " person" : " people");
      sizeOut.textContent = team;
      var mods = $$('input[name="mod"]:checked', q).map(function (m) { return m.value; });
      out.innerHTML = '<div class="q-line"><span>Business</span><b>' + svc + '</b></div><div class="q-line"><span>Team size</span><b>' + team + '</b></div><div class="q-line"><span>Products</span><b>' + (mods.length ? mods.join(", ") : "None yet") + "</b></div>";
      link.href = "/book-a-demo/?intent=quote&package=" + encodeURIComponent(svc + ", " + team + (mods.length ? ", " + mods.join(", ") : ""));
    }
    on(q, "input", upd); on(q, "change", upd); upd();
  });
}
