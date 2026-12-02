/* Walkthrough 1: Perry. PROTOTYPE. The step control is the kit's (from the valuation walkthrough): it plays like a
   video that pauses: Next, the arrow keys, the mouse wheel, a swipe or the progress bar.
   Steps 5 and 6 share one picture: Perry's record of the rho_min problem as a cone of dots that is built from the
   base up while it turns. Data: tree.js, built by tools/build_perry_tree.py (its top note says what is real and
   what was simplified). Steps 4 and 7 are still stand-ins. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches, still = /[?&]step=\d/.test(location.search);
  var TRUNK = /[?&]trunk=1/.test(location.search);       // comparison only: a trunk and a branch to every dot (not links from the record)
  var qat = /[?&]at=([\d.]+)/.exec(location.search), AT = qat ? Math.max(0, Math.min(1, +qat[1])) : null;   // ?step=4&at=0.5: the cone half built

  // ------------------------------------------------------------------ steps (all wording is a first draft)
  var STEPS = [
    { id: "goal", layout: "intro", view: "intro", intro: 1 },
    { id: "problem", layout: "intro", view: "intro", intro: 2 },
    { id: "solution", layout: "intro", view: "intro", intro: 3 },
    { id: "roles", view: "roles",
      h: "Perry splits the work across eight roles.",
      p: "Each agent starts fresh with one job. What it finds goes into a written record, so nothing depends on one agent's memory." },
    { id: "tree", layout: "tree", view: "tree",
      h: "How Perry reached one result.",
      p: "Each dot is a claim in its record. It fills in once independent checks pass, and turns red if a check refutes it." },
    { id: "lean", layout: "tree", view: "tree", lean: true,
      h: "The second system rewrites the proof in Lean&nbsp;4.",
      p: "Green: what the computer has now checked, from the first question at the base to the theorem." },
    { id: "numbers", view: "numbers",
      h: "Perry in numbers.",
      p: "Counted from its code, its event log and its session records, 13&nbsp;October to 28&nbsp;November 2026." },
    { id: "result", layout: "papers", view: "result",
      h: "The papers so far.",
      p: "Green outline: checked in Lean&nbsp;4. Point at a paper to see what it proves, click to open it." }
  ];

  // ------------------------------------------------------------------ elements
  // step 4: the outline of each role card. A rectangle whose corners are superellipse arcs (|x|^4 + |y|^4 = 1, the
  // curve CSS calls a squircle), drawn as an SVG path so that it looks the same in every browser.
  function squircle(w, h, r, inset) {
    w -= 2 * inset; h -= 2 * inset; r = Math.min(r, w / 2, h / 2);
    var C = [[w - r, h - r], [r, h - r], [r, r], [w - r, r]], K = 16, d = "";
    for (var q = 0; q < 4; q++) for (var k = 0; k <= K; k++) {
      var a = (q + k / K) * Math.PI / 2, c = Math.cos(a), s = Math.sin(a);
      var x = C[q][0] + r * (c < 0 ? -1 : 1) * Math.sqrt(Math.abs(c)), y = C[q][1] + r * (s < 0 ? -1 : 1) * Math.sqrt(Math.abs(s));
      d += (d ? "L" : "M") + (x + inset).toFixed(2) + " " + (y + inset).toFixed(2);
    }
    return d + "Z";
  }
  (function () {
    var NS = "http://www.w3.org/2000/svg", cards = [].slice.call(document.querySelectorAll(".card"));
    cards.forEach(function (c) {
      var s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
      s.setAttribute("class", "sq"); s.setAttribute("aria-hidden", "true"); s.appendChild(p); c.insertBefore(s, c.firstChild); c._outline = p;
    });
    function shape() { cards.forEach(function (c) { var w = c.clientWidth, h = c.clientHeight; if (w && h) c._outline.setAttribute("d", squircle(w, h, Math.min(46, h * 0.34), 0.7)); }); }
    shape(); window.addEventListener("resize", shape); window.addEventListener("load", shape);
    if (window.ResizeObserver) { var ro = new ResizeObserver(shape); cards.forEach(function (c) { ro.observe(c); }); }
  })();
  // step 7: the papers. The list is perry/papers.js. Those marked `shown` are the boxes: four columns by two rows (two
  // columns on a narrow screen), as large as the space allows, each 3 : 2 like the pictures. The rest are listed in the
  // "Other results" folder under the boxes. The corners are the same curve as on the role cards, as a clip path with an
  // outline drawn inside it. A box grows from its outer corner, so on hover it covers its neighbours and never leaves the screen.
  (function () {
    var NS = "http://www.w3.org/2000/svg", VER = "20261202k", shelf = $("shelf"), viz = $("viz"), ALL = window.PAPERS || [], papers = [];
    var more = $("more"), panel = $("morePanel"), list = $("moreList"), rest = ALL.filter(function (p) { return !p.shown; });
    function link(p, cls) {
      var c = document.createElement(p.href ? "a" : "div"); c.className = cls;
      if (p.href) { c.href = p.href; c.target = "_blank"; c.rel = "noopener"; } else c.tabIndex = 0;
      return c;
    }
    ALL.forEach(function (p) {
      if (!p.shown) return;
      var c = link(p, "paper" + (p.lean ? " l4" : "")); c.style.setProperty("--i", papers.length);
      c.innerHTML = '<img src="papers/' + p.pic + '.jpg?v=' + VER + '" alt=""><span class="info"><b>' + p.title + '</b><span>' + p.head + '</span><em>' + p.small + '</em></span>';
      var s = document.createElementNS(NS, "svg"), o = document.createElementNS(NS, "path");
      s.setAttribute("class", "sq"); s.setAttribute("aria-hidden", "true"); s.appendChild(o); c.appendChild(s); c._outline = o;
      shelf.appendChild(c); papers.push(c);
    });
    rest.forEach(function (p) {
      var c = link(p, "more-row" + (p.lean ? " l4" : ""));
      c.innerHTML = '<img src="papers/' + p.pic + '.jpg?v=' + VER + '" alt=""><span><b>' + p.title + '</b><span>' + p.head + '</span><em>' + p.small + '</em></span>';
      list.appendChild(c);
    });
    more.hidden = !rest.length; $("moreCount").textContent = rest.length;
    function open(on) { panel.classList.toggle("on", on); more.setAttribute("aria-expanded", on ? "true" : "false"); }
    more.addEventListener("click", function () { open(!panel.classList.contains("on")); });
    $("moreClose").addEventListener("click", function () { open(false); });
    panel.addEventListener("click", function (e) { if (e.target === panel) open(false); });
    panel.addEventListener("wheel", function (e) { e.stopPropagation(); }, { passive: true });   // scrolling the list must not change the step
    window.addEventListener("keydown", function (e) { if (e.key === "Escape") open(false); });
    function lay() {
      var w = viz.clientWidth, h = viz.clientHeight - (rest.length ? 50 : 0); if (!w || h <= 0 || !papers.length) return;
      var cols = w < 620 ? 2 : papers.length > 6 ? 4 : 3, rows = Math.ceil(papers.length / cols), gap = Math.max(10, Math.min(20, w * 0.014));
      var pw = Math.floor(Math.min((w - (cols - 1) * gap) / cols, (h - (rows - 1) * gap) / rows * 1.5)), ph = Math.floor(pw / 1.5), r = Math.min(40, ph * 0.2);
      shelf.style.setProperty("--cols", cols); shelf.style.setProperty("--pw", pw + "px"); shelf.style.setProperty("--ph", ph + "px"); shelf.style.setProperty("--pg", gap + "px"); shelf.style.setProperty("--grow", cols === 4 ? 1.36 : 1.2);
      papers.forEach(function (c, k) {
        var col = k % cols, row = Math.floor(k / cols);
        c.style.transformOrigin = (col === 0 ? "0%" : col === cols - 1 ? "100%" : "50%") + " " + (row === 0 ? "0%" : row === rows - 1 ? "100%" : "50%");
        c.style.clipPath = "path('" + squircle(pw, ph, r, 0) + "')"; c._outline.setAttribute("d", squircle(pw, ph, r, 0));
      });
    }
    lay(); window.addEventListener("resize", lay); window.addEventListener("load", lay);
    if (window.ResizeObserver) new ResizeObserver(lay).observe(viz);
    var qh = /[?&]hover=(\d)/.exec(location.search); if (qh && papers[+qh[1]]) papers[+qh[1]].classList.add("hov");   // ?step=7&hover=2: box 2 as if the pointer were on it (for checking)
    if (/[?&]more=1/.test(location.search)) open(true);                                                              // ?step=7&more=1: the folder open (for checking)
  })();
  // step 7: Perry in numbers. Every figure comes from perry/stats.js (see tools/build_perry_stats.py for what each one
  // counts). Token figures leave out cache reads. On entering the step each figure counts up once; with ?step=N or reduced motion it just stands there.
  var ST = window.PERRY_STATS || null;
  var numbers = (function () {
    var box = $("nums"), tiles = [], t0 = 0, rafN = 0;
    function commas(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
    if (!ST || !box) return { play: function () {} };
    var days = Math.round((Date.parse(ST.to) - Date.parse(ST.from)) / 864e5) + 1;
    var LIST = [
      { v: ST.py_lines, h: "lines of Python", p: "The command line, the hooks and the tests that run the agents." },
      { v: ST.protocol_tokens, pre: "\u2248\u2009", h: "tokens of written protocol", p: "The instructions every agent starts from, before it sees any mathematics." },
      { v: ST.runs, h: "agent runs", p: "Launched across " + ["", "one", "two", "three", "four", "five", "six", "seven"][ST.programs] + " open problems." },
      { v: ST.gates, cls: "ok", h: "blind checks", p: "A second agent proves the claim again without seeing the first proof." },
      { v: ST.refuted, cls: "bad", h: "claims refuted", p: commas(ST.admitted) + " were admitted to the record as true." },
      { v: ST.compactions, h: "context resets survived", p: "An orchestrator ran out of context and carried on from the ledger." },
      { v: ST.tool_calls, h: "tool calls", p: "Commands run and files read or written by the agents." },
      // Alejandro, 2026-12-02: the count without cache reads (111 million), not the 2.1 billion with them, which "seems wasteful"
      { v: ST.tokens_new / 1e6, unit: "million", h: "tokens processed", p: "Read and written by all agents in " + days + " days, not counting context read again from cache." }
    ];
    LIST.forEach(function (s, i) {
      var d = document.createElement("div"); d.className = "num" + (s.cls ? " " + s.cls : ""); d.style.setProperty("--i", i);
      d.innerHTML = "<b></b><h3>" + s.h + "</h3><p>" + s.p + "</p>"; box.appendChild(d); tiles.push(d.firstChild);
    });
    function show(f) {                                            // f: 0 .. 1, how far the count has run
      LIST.forEach(function (s, i) {
        var g = clamp01((f * 1.5 - i * 0.07) / 1), e = 1 - Math.pow(1 - g, 3), x = s.v * e;
        tiles[i].innerHTML = (s.pre || "") + (s.dec ? x.toFixed(s.dec) : commas(x)) + (s.unit ? "<small>" + s.unit + "</small>" : "");
      });
    }
    function tick() { var f = clamp01((performance.now() - t0 - 450) / 1500); show(f); rafN = f < 1 ? setTimeout(tick, 16) : 0; }
    show(1);
    return { play: function (on) { clearTimeout(rafN); rafN = 0; if (!on || still || reduce) { show(1); return; } t0 = performance.now(); show(0); tick(); } };
  })();
  var stage = $("stage"), caps = $("caps"), rail = $("rail"), count = $("count"), nextBtn = $("next"), backBtn = $("back");
  var views = {}; ["intro", "roles", "tree", "numbers", "result"].forEach(function (v) { views[v] = $("v-" + v); });
  var capEls = [], pipEls = [];
  STEPS.forEach(function (s, i) {
    var c = document.createElement("section"); c.className = "cap";
    c.innerHTML = (s.h ? "<h2>" + s.h + "</h2>" : "") + (s.p ? "<p>" + s.p + "</p>" : "");
    caps.appendChild(c); capEls.push(c);
    var b = document.createElement("button"); b.type = "button"; b.className = "pip"; b.setAttribute("aria-label", "Step " + (i + 1) + " of " + STEPS.length);
    b.addEventListener("click", function () { go(i); }); rail.appendChild(b); pipEls.push(b);
  });

  // ------------------------------------------------------------------ the cone
  var T = window.TREE, RAW = T.nodes, N = RAW.length;          // RAW[i] = [label, kind, end, how, appears, settles, day staged, day settled, lean]
  var cv = $("cone"), cx = cv.getContext("2d"), view = views.tree, feedEl = $("feed"), whenEl = $("when"), thmEl = $("thm"), leanEl = $("leanBox"), tip = $("tip"), keyLean = $("keyLean");
  var BUILD = 10400, READ = 1600, TURN = 32000, LEAN_MS = 4600, RESUME = 1200;                // ms: the build, the pause to read first, one full turn
  var COL = { bg: [16, 20, 27], claim: [157, 183, 232], ok: [226, 176, 74], imp: [115, 135, 166], bad: [201, 97, 79], proved: [243, 242, 238], top: [255, 255, 255], lean: [88, 196, 160], trunk: [40, 48, 62] };
  function rnd(i) { var s = Math.sin(i * 12.9898) * 43758.5453; return s - Math.floor(s); }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function rgba(c, a) { return "rgba(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + "," + Math.max(0, Math.min(1, a)).toFixed(3) + ")"; }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(t) { t = clamp01(t); return t * t * (3 - 2 * t); }

  // Where a dot sits: the order in which the rows entered the record runs up the cone, and the golden angle spreads
  // them around it. The cone is one unit high. The theorem is the point on top.
  // The width is uneven on purpose (Alejandro, 2026-12-01): on average still a cone, but wider at some heights and
  // narrower at others, and the dots sit at more varied distances from the axis, so it reads as a graph, not a solid.
  // ?shape=0 shows the even cone, for comparison.
  // 2026-12-01, his verdict on the uneven width: "ehh I don't like it, maybe make it a bit wider at the top?"
  // So the even cone is the default again, with a wider top (the dots no longer close to a point under the theorem).
  // ?shape=1 shows the uneven one with the same wider top; ?top=0 the old narrow top.
  var EVEN = !/[?&]shape=1/.test(location.search), TOPW = /[?&]top=0/.test(location.search) ? 0 : 0.24;
  function prof(y) { return TOPW + (1 - TOPW) * Math.pow(1 - y / (TOPW ? 0.9 : 1), 0.9); }   // radius at height y: 1 at the base, TOPW at the highest dots
  function wob(y) { return 1.06 + 0.3 * Math.sin(y * 14.1 + 1.3) + 0.2 * Math.sin(y * 31.7 + 4.0) + 0.11 * Math.sin(y * 57.0 + 0.7); }
  // THE SHAPE IN USE (his verdict on the prototype, 2026-12-01: "I like it, put it into the main deck"): a pinecone
  // instead of a Christmas tree. Rounded at the base, widest about a third of the way up, closing toward the top.
  // ?shape=tree shows the Christmas tree it replaced. The dots sit at random distances from the axis, all
  // through the inside, and a dot's height follows the order of the record only on average ("it just should build
  // upwards on average"): each dot is moved up or down by up to about an eighth of the height.
  var PINE = !/[?&]shape=(tree|1)/.test(location.search), PINE_TOP = 0.93, PINE_JIT = 0.26;
  function pineProf(y) { var t = clamp01(y / PINE_TOP); return Math.pow(Math.sin(Math.PI * (0.08 + 0.9 * Math.pow(t, 0.75))), 0.55); }   // rounded at the base, blunt at the top
  var pineCum = [0]; for (var m = 1; m <= 240; m++) pineCum.push(pineCum[m - 1] + Math.pow(pineProf((m - 0.5) / 240 * PINE_TOP), 1.25));
  function pineY(g) {                                          // the height below which a share g of the dots sit
    var want = g * pineCum[240], k = 1; while (k < 240 && pineCum[k] < want) k++;
    return (k - 1 + (want - pineCum[k - 1]) / (pineCum[k] - pineCum[k - 1])) / 240 * PINE_TOP;
  }
  var P = [], R0 = 0.27;
  for (var i = 0; i < N; i++) {
    var f = (i + 0.5) / N, y = 0.9 * (1 - Math.sqrt(1 - f)), th = i * 2.399963 + (EVEN ? 0 : (rnd(i + 17) - 0.5) * 0.9);
    var rad = prof(y) * (EVEN ? 0.7 + 0.3 * rnd(i + 5) : wob(y) * (0.5 + 0.5 * rnd(i + 5)));
    if (PINE) {
      y = pineY(Math.max(0.004, Math.min(0.996, f + (rnd(i + 31) - 0.5) * PINE_JIT)));
      th = i * 2.399963 + (rnd(i + 17) - 0.5) * 1.3; rad = pineProf(y) * (0.3 + 0.7 * Math.pow(rnd(i + 5), 0.5));
    }
    P.push({ ux: Math.cos(th) * rad, y: y, uz: Math.sin(th) * rad, i: i, sx: 0, sy: 0, d: 0, k: 1, r: 0, a: RAW[i][4], b: RAW[i][5], end: RAW[i][2], imp: RAW[i][1] === "import", lean: RAW[i][8] });
  }
  var LINKS = T.links.map(function (l) { return { a: P[l[0]], b: P[l[1]], t: Math.max(P[l[0]].a, P[l[1]].a) }; });
  // A dot with no link in the record gets one line anyway, to the nearest dot above it, so that the whole picture
  // hangs together. A drawing convention, not a link from the record (Alejandro, 2026-12-01: it matters more that
  // the picture looks good than that every line is a record link).
  (function () {
    var deg = P.map(function () { return 0; }); T.links.forEach(function (l) { deg[l[0]]++; deg[l[1]]++; });
    P.forEach(function (p) {
      if (deg[p.i]) return; var best = null, bd = 1e9;
      P.forEach(function (q) { if (q.y <= p.y + 0.012) return; var dx = (q.ux - p.ux) * 0.3, dz = (q.uz - p.uz) * 0.3, dy = q.y - p.y, d2 = dx * dx + dz * dz + dy * dy * 4; if (d2 < bd) { bd = d2; best = q; } });
      if (best) LINKS.push({ a: p, b: best, t: Math.max(p.a, best.a), conv: true });
    });
  })();
  function leanAt(p) { return 0.06 + 0.74 * p.y; }          // when the green reaches a dot in the Lean step: it climbs from the base
  var LEAN_TOP = 0.86;
  var topDot = { sx: 0, sy: 0, d: 0, r: 0 }, SP = 0.02;       // SP: how long a change takes, as a share of the build

  var qphi = /[?&]phi=([\d.]+)/.exec(location.search);     // ?step=4&phi=2.5: the finished picture seen from another side (for checking)
  var W = 0, H = 0, D = 1, phi = qphi ? +qphi[1] : 0.6, speed = 0, u = 0, leanU = 0, mode = "off", t0 = 0, last = 0, raf = 0, over = false, drag = null, vel = 0, busyT = -1e9, hot = null, feedShown = -1, whenShown = "";
  var DAYS = []; P.forEach(function (p) { DAYS.push([p.a, RAW[p.i][6]]); DAYS.push([p.b, RAW[p.i][7]]); }); DAYS.sort(function (a, b) { return a[0] - b[0]; });

  function project(p, px) {                                     // px: the cone's height in device pixels. The eye is a little above the top.
    var c = Math.cos(phi), s = Math.sin(phi), x = (p.ux || 0) * R0, z = (p.uz || 0) * R0;
    var xr = x * c + z * s, zr = -x * s + z * c, yy = p.y - 0.5, A = 0.2, ca = Math.cos(A), sa = Math.sin(A);
    var Y = yy * ca - zr * sa, Z = zr * ca + yy * sa, k = 2.4 / (2.4 - Z);
    p.sx = W / 2 + xr * k * px; p.sy = H * 0.48 - Y * k * px; p.d = zr; p.k = k;
  }
  function styleOf(p) {                                         // colour, fill (0 ring .. 1 solid) and size of a dot right now
    var grow = ease((u - p.a) / SP), t = p.imp ? 1 : ease((u - p.b) / SP), end = p.end === "refuted" ? COL.bad : p.imp ? COL.imp : COL.ok;
    var col = mix(COL.claim, end, t), fill = p.end === "refuted" ? 0 : t, size = (p.imp ? 0.8 : 1) * grow * (1 + (p.imp ? 0 : 0.3 * Math.sin(Math.PI * clamp01((u - p.b) / (SP * 2)))));
    if (p.end === "refuted") size *= 1 - 0.22 * t;
    if (p.lean && leanU > 0) { var g = ease((leanU - leanAt(p)) / 0.07); col = mix(col, COL.lean, g); size *= 1 + 0.4 * Math.sin(Math.PI * clamp01((leanU - leanAt(p)) / 0.16)) + 0.18 * g; }
    return { col: col, fill: fill, size: size, vis: grow };
  }
  function draw() {
    if (!W || !H) return;
    var px = H * 0.8, base = Math.max(3.6, px / D / 150), j, p, q;
    R0 = PINE ? Math.max(0.25, Math.min(0.31, 0.16 * W / px)) : Math.max(0.22, Math.min(0.4, 0.14 * W / px));
    cx.clearRect(0, 0, W, H);
    for (j = 0; j < N; j++) project(P[j], px);
    var tp = { ux: 0, uz: 0, y: 1 }; project(tp, px); topDot.sx = tp.sx; topDot.sy = tp.sy;
    var near = function (d) { return 0.5 + 0.5 * clamp01((d + R0) / (2 * R0)); };
    cx.lineCap = "round";
    if (TRUNK) {
      var hi = 0; for (j = 0; j < N; j++) if (u >= P[j].a) hi = Math.max(hi, P[j].y);
      var b0 = { ux: 0, uz: 0, y: 0 }, b1 = { ux: 0, uz: 0, y: u >= 1 ? 1 : hi }; project(b0, px); project(b1, px);
      cx.strokeStyle = rgba(COL.trunk, 1); cx.lineWidth = Math.max(1, D * 1.5); cx.beginPath(); cx.moveTo(b0.sx, b0.sy); cx.lineTo(b1.sx, b1.sy); cx.stroke();
      cx.lineWidth = Math.max(1, D);
      for (j = 0; j < N; j++) { p = P[j]; var g0 = ease((u - p.a) / SP); if (!g0) continue; var at = { ux: 0, uz: 0, y: Math.max(0, p.y - 0.045) }; project(at, px);
        cx.strokeStyle = rgba(COL.trunk, g0 * near(p.d)); cx.beginPath(); cx.moveTo(at.sx, at.sy); cx.lineTo(p.sx, p.sy); cx.stroke(); }
    }
    // links from the record: pale while a claim on them is unchecked, amber once both ends are, red if one was refuted
    cx.lineWidth = Math.max(1, D);
    for (j = 0; j < LINKS.length; j++) {
      var l = LINKS[j], on = ease((u - l.t) / (SP * 2)); if (!on) continue; p = l.a; q = l.b;
      var done = Math.min(p.imp ? 1 : ease((u - p.b) / SP), q.imp ? 1 : ease((u - q.b) / SP)), bad = clamp01((p.end === "refuted" ? ease((u - p.b) / SP) : 0) + (q.end === "refuted" ? ease((u - q.b) / SP) : 0));
      var col = mix(mix(COL.claim, COL.ok, done), COL.bad, bad), al = on * (0.22 + 0.3 * done) * near((p.d + q.d) / 2) * (1 - 0.45 * bad);
      cx.strokeStyle = rgba(col, al); cx.beginPath(); cx.moveTo(p.sx, p.sy); cx.lineTo(q.sx, q.sy); cx.stroke();
      if (p.lean && q.lean && !l.conv && leanU > 0) {          // the Lean step: green climbs this link from its lower end
        var lo = p.y < q.y ? p : q, up = lo === p ? q : p, gl = clamp01((leanU - leanAt(lo)) / Math.max(0.02, leanAt(up) - leanAt(lo)));
        if (gl > 0) { cx.strokeStyle = rgba(COL.lean, 0.55 + 0.4 * near((p.d + q.d) / 2)); cx.lineWidth = Math.max(1.5, D * 2.2); cx.beginPath(); cx.moveTo(lo.sx, lo.sy); cx.lineTo(lo.sx + (up.sx - lo.sx) * gl, lo.sy + (up.sy - lo.sy) * gl); cx.stroke(); cx.lineWidth = Math.max(1, D); }
      }
    }
    // the two bounds meet in the theorem
    var topOn = ease((u - 0.975) / 0.025);
    if (topOn) for (j = 0; j < 2; j++) { p = P[T.top[j]]; var g2 = leanU > 0 ? clamp01((leanU - leanAt(p)) / (LEAN_TOP - leanAt(p))) : 0;
      cx.strokeStyle = rgba(COL.proved, topOn * 0.5); cx.lineWidth = Math.max(1, D * 1.4); cx.beginPath(); cx.moveTo(p.sx, p.sy); cx.lineTo(topDot.sx, topDot.sy); cx.stroke();
      if (g2 > 0) { cx.strokeStyle = rgba(COL.lean, 0.95); cx.lineWidth = Math.max(1.5, D * 2.2); cx.beginPath(); cx.moveTo(p.sx, p.sy); cx.lineTo(p.sx + (topDot.sx - p.sx) * g2, p.sy + (topDot.sy - p.sy) * g2); cx.stroke(); } }
    // dots, far ones first
    var far = P.slice().sort(function (m, n) { return m.d - n.d; });
    for (j = 0; j < N; j++) {
      p = far[j]; var st = styleOf(p); if (!st.vis) { p.r = 0; continue; }
      var nr = near(p.d), r = base * D * p.k * st.size * (0.82 + 0.3 * nr) * (hot === p ? 1.35 : 1), al2 = st.vis * (0.45 + 0.55 * nr); p.r = r;
      cx.beginPath(); cx.arc(p.sx, p.sy, r, 0, 6.2832);
      cx.fillStyle = rgba(COL.bg, 1); cx.fill();                 // a dot hides the lines behind it
      if (st.fill > 0) { cx.fillStyle = rgba(st.col, st.fill * al2); cx.fill(); }
      cx.lineWidth = Math.max(1, D * 1.5); cx.strokeStyle = rgba(st.col, al2); cx.stroke();
    }
    if (topOn) {
      var g3 = leanU > 0 ? ease((leanU - LEAN_TOP) / 0.1) : 0, tr = base * D * 2.3 * topOn * (hot === topDot ? 1.2 : 1); topDot.r = tr;
      cx.beginPath(); cx.arc(topDot.sx, topDot.sy, tr, 0, 6.2832); cx.fillStyle = rgba(COL.top, 1); cx.fill();
      if (g3) { cx.lineWidth = Math.max(2, D * 2.5); cx.strokeStyle = rgba(COL.lean, g3); cx.beginPath(); cx.arc(topDot.sx, topDot.sy, tr + D * 5, 0, 6.2832); cx.stroke(); }
    } else topDot.r = 0;
    // the theorem, set as mathematics, beside the top dot (the top dot is on the axis, so it stays put as the cone turns)
    thmEl.style.left = Math.round(topDot.sx / D + 26) + "px"; thmEl.style.top = Math.round(topDot.sy / D) + "px"; thmEl.classList.toggle("on", u >= 1);
  }

  // the feed: a handful of named rows, one quiet line each, the newest at the bottom
  var FEED = T.feed, feedEls = FEED.map(function (f) {
    var d = document.createElement("div"); d.className = "fl s-" + f[1];
    d.innerHTML = "<i></i><span>" + f[2] + "</span>" + (f[1] === "refuted" ? "<em>refuted</em>" : "");
    feedEl.appendChild(d); return d;
  });
  // The token counter under the date: how many tokens Perry's agents had processed on this problem so far. stats.js gives the
  // running total at the end of each day they worked; the picture's own days (DAYS) say where in the build each day begins,
  // and the count runs evenly through a day's stretch of the build. It ends on the total for the whole effort.
  var tokEl = $("tok"), tokN = $("tokN"), TOKPTS = [], tokText = "";
  (function () {
    var R = ST && ST.rhomin; if (!R || !R.days.length) { if (tokEl) tokEl.style.display = "none"; return; }
    var MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
    function num(s) { var m = /^(\d+) (\w{3}) (\d{4})$/.exec(s); return m ? Date.UTC(+m[3], MON[m[2]], +m[1]) : 0; }
    var T2 = R.days.map(function (d) { return [num(d[0]), d[1]]; });
    function upTo(day) { var t = num(day), v = 0; T2.forEach(function (d) { if (d[0] <= t) v = d[1]; }); return v; }
    var lastDay = null, prev = 0; TOKPTS.push([0, 0]);
    DAYS.forEach(function (d) { if (d[1] !== lastDay) { if (lastDay !== null) { prev = Math.max(prev, upTo(lastDay)); TOKPTS.push([d[0], prev]); } lastDay = d[1]; } });
    TOKPTS.push([1, R.tokens_new]);
  })();
  function setTok() {
    if (!TOKPTS.length) return; var v = TOKPTS[TOKPTS.length - 1][1];
    if (u < 1) for (var k = 1; k < TOKPTS.length; k++) if (u <= TOKPTS[k][0]) { var a = TOKPTS[k - 1], b = TOKPTS[k]; v = a[1] + (b[1] - a[1]) * (b[0] > a[0] ? (u - a[0]) / (b[0] - a[0]) : 1); break; }
    var s = (v / 1e6).toFixed(1); if (s !== tokText) { tokText = s; tokN.textContent = s; }
  }
  function setFeed() {
    setTok();
    var k = 0; while (k < FEED.length && u >= FEED[k][0]) k++;
    if (k !== feedShown) {
      feedShown = k;
      feedEls.forEach(function (el, i2) {
        var age = k - 1 - i2;                                  // 0 = the newest line
        el.style.transform = "translateY(" + ((age < 0 ? 1 : -age) * 2.35) + "em)";
        el.style.opacity = age < 0 || age > 5 ? 0 : age === 0 ? 1 : Math.max(0.2, 0.62 - age * 0.1);
      });
    }
    var day = T.days[0]; for (var j = 0; j < DAYS.length && DAYS[j][0] <= u; j++) day = DAYS[j][1];
    if (u >= 1) day = T.days[1];
    if (day !== whenShown) { whenShown = day; whenEl.textContent = day; }
  }

  function frame(now) {
    raf = 0; var dt = Math.min(64, now - (last || now)); last = now; var target = 0, frozen = still || reduce;
    if (mode === "tree") { u = frozen ? (AT != null ? AT : 1) : clamp01((now - t0 - READ) / BUILD); target = u > 0 ? 1 : 0; }
    if (mode === "lean") { u = 1; leanU = frozen ? 1 : clamp01((now - t0 - READ) / LEAN_MS); target = leanU > 0 ? 1 : 0; }
    // The picture keeps turning, also once it is built (Alejandro, 2026-12-02). It holds still while it is being used:
    // dragged, coasting, the pointer moving over it, or a dot's note showing. RESUME ms after it is left alone it turns again.
    if (drag || vel) busyT = now;
    if (frozen || drag || hot || now - busyT < RESUME) target = 0;
    if (drag) speed = 0;
    else if (vel) { phi += vel * dt; vel *= Math.exp(-dt / 380); if (Math.abs(vel) < 0.00003) vel = 0; }   // after a drag is let go the picture coasts to a stop
    speed += (target - speed) * Math.min(1, dt / (target ? 500 : 1300));          // the turn eases in and, more slowly, out
    if (speed < 0.002 && !target) speed = 0;
    phi += speed * dt / TURN * 6.2832;
    draw(); setFeed();
    if (vel || !frozen) kick();
  }
  // ?timer=1 drives the frames from a timer (a headless browser gives no animation frames; used only for checking)
  var TIMER = /[?&]timer=1/.test(location.search);
  function kick() { if (!raf && mode !== "off") raf = TIMER ? setTimeout(function () { frame(performance.now()); }, 16) : requestAnimationFrame(frame); }
  function startCone(lean) {                                     // every entry draws its whole state from scratch
    mode = lean ? "lean" : "tree"; t0 = performance.now(); last = 0; u = lean ? 1 : 0; leanU = 0; speed = 0; feedShown = -1; whenShown = ""; hot = null; tip.classList.remove("on");
    view.classList.toggle("is-lean", !!lean); leanEl.classList.toggle("on", !!lean); keyLean.classList.toggle("on", !!lean);
    if (still || reduce) { u = !lean && AT != null ? AT : 1; leanU = lean ? 1 : 0; }
    draw(); setFeed(); kick();
  }
  function stopCone() { mode = "off"; if (raf) { if (TIMER) clearTimeout(raf); else cancelAnimationFrame(raf); } raf = 0; tip.classList.remove("on"); }

  // the canvas is always exactly as many pixels as it covers, so nothing is stretched at 125% or 150% display scaling
  function fit(es) {
    var e = es[0], d = window.devicePixelRatio || 1, w, h;
    if (e.devicePixelContentBoxSize) { w = e.devicePixelContentBoxSize[0].inlineSize; h = e.devicePixelContentBoxSize[0].blockSize; }
    else { w = Math.round(e.contentRect.width * d); h = Math.round(e.contentRect.height * d); }
    if (e.contentRect.width > 0) d = w / e.contentRect.width;
    if (w !== W || h !== H) { W = w; H = h; D = d; cv.width = w; cv.height = h; }
    if (mode !== "off") { draw(); kick(); }
  }
  var ro = new ResizeObserver(fit);
  try { ro.observe(cv, { box: "device-pixel-content-box" }); } catch (err) { ro.observe(cv); }

  // hover: the turn pauses while the pointer moves over the picture, and a dot says what it is from the record's own fields (no claim text)
  var KIND = { "import": "Earlier result", lemma: "Lemma", theorem: "Theorem", refutation: "Refutation", measurement: "Measurement", question: "Open question" };
  function describe(p) {
    if (p === topDot) return "<b>The theorem</b><span>both bounds checked " + T.days[1] + "</span>";
    var r = RAW[p.i], s = "<b>" + KIND[r[1]] + " " + r[0] + "</b>";
    if (r[1] === "import") return s + "<span>carried over from earlier work</span>";
    if (u < p.b) return s + "<span>claimed " + r[6] + ", not checked yet</span>";
    if (r[2] === "refuted") return s + "<span>claimed " + r[6] + "</span><span class='bad'>refuted " + r[7] + "</span>";
    if (r[2] === "proved") return s + "<span>asked " + r[6] + "</span><span>proved " + r[7] + "</span>";
    return s + "<span>claimed " + r[6] + "</span><span>admitted " + r[7] + "</span>" + (r[3] === "D" ? "<span>re-derived blind, then audited by a different AI model</span>" : "");
  }
  // the turn pauses only while the pointer is on the picture itself, not anywhere on the canvas (which fills the screen)
  function onPicture(mx, my) {
    var x0 = topDot.sx, x1 = topDot.sx, y0 = topDot.sy, y1 = topDot.sy, pad = 36 * D;
    for (var q = 0; q < N; q++) { x0 = Math.min(x0, P[q].sx); x1 = Math.max(x1, P[q].sx); y0 = Math.min(y0, P[q].sy); y1 = Math.max(y1, P[q].sy); }
    return mx > x0 - pad && mx < x1 + pad && my > y0 - pad && my < y1 + pad;
  }
  // dragging the picture turns it about its upright axis; the front follows the pointer. Let go while moving and it coasts.
  var DRAG = 0.006, dragged = false;                             // radians per pixel
  cv.addEventListener("pointerdown", function (e) {
    if (mode === "off" || (e.pointerType === "mouse" && e.button !== 0)) return;
    var b = cv.getBoundingClientRect(); if (!onPicture((e.clientX - b.left) * D, (e.clientY - b.top) * D)) return;
    drag = { id: e.pointerId, x: e.clientX, t: performance.now() }; vel = 0; speed = 0; over = true; hot = null; tip.classList.remove("on");
    try { cv.setPointerCapture(e.pointerId); } catch (err) {}
    cv.style.cursor = "grabbing"; e.preventDefault(); kick();
  });
  function drop(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (performance.now() - drag.t > 90) vel = 0;                 // the pointer had stopped before it let go
    drag = null; cv.style.cursor = e.type === "pointerup" && e.pointerType === "mouse" ? "grab" : ""; kick();
  }
  cv.addEventListener("pointerup", drop); cv.addEventListener("pointercancel", drop);
  cv.addEventListener("pointermove", function (e) {
    if (mode === "off") return;
    if (drag) {
      if (e.pointerId !== drag.id) return;
      var now = performance.now(), dphi = (e.clientX - drag.x) * DRAG, ms = Math.max(1, now - drag.t);
      phi += dphi; vel = Math.max(-0.008, Math.min(0.008, 0.6 * vel + 0.4 * dphi / ms)); drag.x = e.clientX; drag.t = now;
      if (dphi) dragged = true;
      kick(); return;
    }
    var b = cv.getBoundingClientRect(), mx = (e.clientX - b.left) * D, my = (e.clientY - b.top) * D, best = null, bd = 14 * D;
    over = onPicture(mx, my); cv.style.cursor = over ? "grab" : ""; if (over) busyT = performance.now();
    for (var j = 0; j < N; j++) { var p = P[j]; if (!p.r) continue; var dd = Math.hypot(p.sx - mx, p.sy - my) - (p.d > 0 ? 2 * D : 0); if (dd < bd) { bd = dd; best = p; } }
    if (topDot.r && Math.hypot(topDot.sx - mx, topDot.sy - my) < 16 * D) best = topDot;
    if (best !== hot) { hot = best; draw(); }
    if (hot) { tip.innerHTML = describe(hot); tip.style.left = Math.round(hot.sx / D + 16) + "px"; tip.style.top = Math.round(hot.sy / D - 10) + "px"; tip.classList.add("on"); } else tip.classList.remove("on");
    kick();
  });
  cv.addEventListener("pointerleave", function () { if (drag) return; over = false; cv.style.cursor = ""; hot = null; tip.classList.remove("on"); if (mode !== "off") { draw(); kick(); } });

  // ------------------------------------------------------------------ step control
  var active = -1, layout = null, swapT = 0;
  function layoutOf(s) { return s.layout || "board"; }
  function unselect() { var sel = window.getSelection && window.getSelection(); if (sel && sel.removeAllRanges) sel.removeAllRanges(); }
  function apply(i) {
    var prev = active; if (i === prev) return; active = i; var s = STEPS[i];
    pipEls.forEach(function (b, k) { b.classList.toggle("on", k === i); b.classList.toggle("done", k < i); });
    count.textContent = (i + 1) + " / " + STEPS.length;
    backBtn.disabled = i === 0; nextBtn.textContent = i === STEPS.length - 1 ? "Homepage" : "Next";
    unselect(); clearTimeout(swapT); stage.classList.remove("swap");
    if (layoutOf(s) === layout || prev < 0 || reduce || still) { render(i); return; }
    // the layout changes here: fade out what is on screen first, so nothing is seen jumping
    stage.classList.add("swap"); stopCone();
    capEls.forEach(function (c) { c.classList.remove("on"); });
    Object.keys(views).forEach(function (k) { views[k].classList.remove("on"); });
    swapT = setTimeout(function () { stage.classList.remove("swap"); render(i); }, 300);
  }
  function render(i) {
    var s = STEPS[i]; layout = layoutOf(s); stage.setAttribute("data-layout", layout); stage.setAttribute("data-step", s.id);
    capEls.forEach(function (c, k) { c.classList.toggle("on", k === i); c.setAttribute("aria-hidden", k === i ? "false" : "true"); });
    Object.keys(views).forEach(function (k) { views[k].classList.toggle("on", s.view === k); });
    if (s.intro) views.intro.setAttribute("data-level", s.intro);
    if (s.view === "tree") startCone(!!s.lean); else stopCone();
    numbers.play(s.view === "numbers");
  }
  function go(i) { apply(Math.max(0, Math.min(STEPS.length - 1, i))); }
  nextBtn.addEventListener("click", function () { if (active === STEPS.length - 1) location.href = "../index.html?v=20261202k"; else go(active + 1); });   // the last step leads back to the front page
  backBtn.addEventListener("click", function () { go(active - 1); });
  window.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown" || e.key === " " || e.key === "Enter") { if ((e.target.tagName === "BUTTON" || e.target.tagName === "A") && (e.key === " " || e.key === "Enter")) return; e.preventDefault(); go(active + 1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); go(active - 1); }
  });
  var wheelLock = 0;
  window.addEventListener("wheel", function (e) {
    if (Math.abs(e.deltaY) < 14) return;
    var now = Date.now(); if (now < wheelLock) return; wheelLock = now + 950;
    go(active + (e.deltaY > 0 ? 1 : -1));
  }, { passive: true });
  var touchY = null;
  window.addEventListener("touchstart", function (e) { touchY = e.touches[0].clientY; dragged = false; }, { passive: true });
  window.addEventListener("touchend", function (e) {
    if (dragged) { dragged = false; touchY = null; return; }       // a finger that turned the picture does not also change the step
    if (touchY == null) return; var dy = e.changedTouches[0].clientY - touchY; touchY = null;
    if (Math.abs(dy) > 60) go(active + (dy < 0 ? 1 : -1));
  }, { passive: true });

  apply(0);
  // ?play=4 goes to a step and lets it run (for checking the motion in a headless browser)
  var qpl = /[?&]play=(\d+)/.exec(location.search); if (qpl) go(+qpl[1]);
  // ?step=5 opens a given step with every animation finished (used for screenshots and for linking to a step)
  var qsn = /[?&]step=(\d+)/.exec(location.search);
  if (qsn) { document.documentElement.classList.add("still"); active = -1; for (var k = 0; k <= Math.min(+qsn[1], STEPS.length - 1); k++) apply(k); }
  window.__walk = { go: go, turn: function (a) { phi = a; draw(); }, state: function () { return { u: u, leanU: leanU, phi: phi, speed: speed, vel: vel, drag: !!drag, mode: mode }; } };
  if (TIMER) setInterval(function () { document.documentElement.setAttribute("data-state", JSON.stringify(window.__walk.state())); }, 200);
})();
