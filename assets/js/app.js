(function () {
  "use strict";
  var E = window.EQUIPO, J = window.JUGADORAS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var v = function (n) { return n == null ? "—" : n; };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ---------- Tema ---------- */
  $("#themeToggle").addEventListener("click", function () {
    var d = root.getAttribute("data-theme") !== "dark";
    root.setAttribute("data-theme", d ? "dark" : "light");
    try { localStorage.setItem("cap.theme", d ? "dark" : "light"); } catch (e) {}
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = d ? "#000000" : "#fafafa";
  });

  /* ---------- Barra, progreso y tarjetas ligadas al scroll ---------- */
  var bar = $("#scrollProgress"), top = $(".topbar"), ticking = false;
  function onScroll() {
    ticking = false;
    var h = root, max = Math.max(1, h.scrollHeight - h.clientHeight);
    bar.style.transform = "scaleX(" + (h.scrollTop / max) + ")";
    top.classList.toggle("scrolled", h.scrollTop > 8);
    if (reduce) return;
    var vh = innerHeight;
    document.querySelectorAll("#cards .card").forEach(function (c) {
      var r = c.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) return;
      var t = ((r.top + r.height / 2) / vh - 0.5) * 2;
      c.style.setProperty("--st", (-t * 6).toFixed(2) + "deg");
      c.style.setProperty("--sy", (t * 30).toFixed(1) + "%");
    });
    var hs = $(".hero-stage"); if (hs) hs.style.transform = "translateY(" + Math.min(80, h.scrollTop * 0.08).toFixed(1) + "px)";
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* ---------- Tarjeta ---------- */
  var LOGO = '<svg class="logo" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#03171c" stroke="#2fd6e8" stroke-width="3"/><circle cx="20" cy="20" r="11" fill="none" stroke="#2fd6e8" stroke-width="2.2"/><path d="M20 9v22M9 20h22" stroke="#2fd6e8" stroke-width="1.2" opacity=".6"/><text x="20" y="25" text-anchor="middle" font-family="Inter,Arial" font-weight="900" font-size="14" fill="#fff">C</text></svg>';
  var STATS = [["pj", "PJ"], ["ppp", "PPJ"], ["rpp", "RPJ"], ["app", "APJ"], ["rop", "ROB"], ["tl", "TL%"]];
  function inner(j) {
    var stage = j.foto ? '<img src="' + esc(j.foto) + '" alt="' + esc(j.nombre + " " + j.apellido) + '" loading="lazy" draggable="false">'
      : '<div class="mono" aria-hidden="true">' + esc(j.nombre.charAt(0) + j.apellido.charAt(0)) + "</div>";
    var st = STATS.map(function (s) { return "<div><b>" + v(j.stats[s[0]]) + "</b><span>" + s[1] + "</span></div>"; }).join("");
    var side = '<div class="side"><span>CAPITALINAS</span></div>';
    return '<div class="card-in">' +
      '<div class="face front"><div class="art">' + side +
        '<div class="stage">' + (j.numero == null ? "" : '<div class="ghost">' + esc(j.numero) + "</div>") + stage + (j.numero == null ? "" : '<div class="num-badge">#' + esc(j.numero) + "</div>") + "</div>" +
        '<div class="namebar">' + LOGO + '<div class="nm"><small>' + esc(j.nombre) + "</small><strong>" + esc(j.apellido) + "</strong></div>" + (j.numero == null ? "" : '<div class="badge">' + esc(j.numero) + "</div>") + "</div>" +
        '<div class="foil"></div></div></div>' +
      '<div class="face back"><div class="art">' + side +
        '<div class="bk"><small>' + esc(E.temporada) + '</small><h3>' + esc(j.nombre) + "<br>" + esc(j.apellido) + '</h3><div class="sg">' + st + '</div><p class="quote">“' + esc(j.frase) + '”</p></div>' +
        '<div class="foil"></div></div></div>' +
      "</div>";
  }
  function mount(el, j, i) { el.dataset.i = i; el.setAttribute("aria-label", "Tarjeta de " + j.nombre + " " + j.apellido); el.innerHTML = inner(j); }

  var grid = $("#cards");
  J.forEach(function (j, i) {
    var a = document.createElement("article"); a.className = "card rv"; a.tabIndex = 0; a.style.setProperty("--d", ((i % 3) * 0.1) + "s");
    mount(a, j, i); grid.appendChild(a);
  });
  var best = 0; J.forEach(function (j, i) { if ((j.stats.ppp || 0) > (J[best].stats.ppp || 0)) best = i; });
  mount($("#heroCard"), J[best], best);

  /* ---------- Cinta, números y líderes ---------- */
  var names = J.map(function (j) { return esc(j.nombre + " " + j.apellido); }).join(" <i>✦</i> ") + " <i>✦</i> ";
  $("#marquee").innerHTML = '<span>' + names + '</span><span>' + names + "</span>";
  $("#temp1").textContent = E.temporada;
  var totalPts = J.reduce(function (a, j) { return a + (j.stats.pts || 0); }, 0);
  var counters = [[$("#nJug"), J.length, 0], [$("#nPts"), totalPts, 0]];

  var LEAD = [["ppp", "Anotación", "pts por juego"], ["rpp", "Rebotes", "por juego"], ["app", "Asistencias", "por juego"], ["rop", "Robadas", "por juego"]];
  $("#bento").innerHTML = LEAD.map(function (l, k) {
    var bi = 0; J.forEach(function (j, i) { if ((j.stats[l[0]] || 0) > (J[bi].stats[l[0]] || 0)) bi = i; });
    var j = J[bi], val = j.stats[l[0]] || 0;
    return '<div class="tile rv" style="--d:' + (k * 0.08) + 's"><small>' + l[1] + "</small>" +
      (j.foto ? '<img class="big-ph" src="' + esc(j.foto) + '" alt="" loading="lazy" draggable="false">' : "") +
      '<div><b data-to="' + val + '" data-dec="' + (String(val).split(".")[1] || "").length + '">0</b><p>' + esc(j.nombre + " " + j.apellido) + '</p><span class="muted small">' + l[2] + "</span></div></div>";
  }).join("");
  $("#bento").addEventListener("pointermove", function (e) {
    var t = e.target.closest(".tile"); if (!t) return; var r = t.getBoundingClientRect();
    t.style.setProperty("--tx", ((e.clientX - r.left) / r.width * 100) + "%");
  });

  function countUp(el, to, dec) {
    if (reduce) { el.textContent = to.toFixed(dec); return; }
    var t0 = performance.now(), D = 1400;
    (function step(n) {
      var p = Math.min(1, (n - t0) / D), e = 1 - Math.pow(1 - p, 4);
      el.textContent = (to * e).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- Revelado ---------- */
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (x) {
      if (!x.isIntersecting) return;
      x.target.classList.add("in"); io.unobserve(x.target);
      counters.forEach(function (c) { if (x.target.contains(c[0])) countUp(c[0], c[1], c[2]); });
      x.target.querySelectorAll("[data-to]").forEach(function (b) { countUp(b, +b.dataset.to, +b.dataset.dec); });
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });

  /* ---------- Inclinación 3D con brillo (ratón y dedo) ---------- */
  function tilt(host) {
    var down = false;
    function move(e) {
      var c = e.target.closest(".card"); if (!c || !host.contains(c)) return;
      if (e.pointerType === "touch" && !down) return;
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--rx", ((0.5 - y) * 16).toFixed(1) + "deg");
      c.style.setProperty("--ry", ((x - 0.5) * 16).toFixed(1) + "deg");
      c.style.setProperty("--mx", (x * 100).toFixed(0) + "%"); c.style.setProperty("--my", (y * 100).toFixed(0) + "%");
      c.classList.add("touch-on");
    }
    function reset(e) {
      down = false;
      host.querySelectorAll(".card").forEach(function (c) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); c.classList.remove("touch-on"); });
    }
    if (reduce) return;
    host.addEventListener("pointerdown", function (e) { if (e.pointerType === "touch") down = true; move(e); });
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerup", reset); host.addEventListener("pointercancel", reset); host.addEventListener("pointerleave", reset);
  }
  tilt(document.querySelector("main")); tilt($("#lb"));

  /* ---------- Visor ---------- */
  var lb = $("#lb"), lbc = $("#lbCard"), cur = 0, opener = null;
  function show(i, dir) {
    cur = (i + J.length) % J.length;
    function put() { lbc.classList.remove("flip"); lbc.style.setProperty("--rx", "0deg"); lbc.style.setProperty("--ry", "0deg"); mount(lbc, J[cur], cur); lbc.style.setProperty("--st", "0deg"); }
    if (dir && !reduce) { lbc.style.setProperty("--sx", (dir * 60) + "px"); lbc.classList.add("swap"); setTimeout(function () { put(); lbc.style.setProperty("--sx", (-dir * 60) + "px"); requestAnimationFrame(function () { requestAnimationFrame(function () { lbc.classList.remove("swap"); }); }); }, 200); }
    else put();
  }
  function open(i, from) {
    opener = from || null; lb.hidden = false; document.body.classList.add("lb-on"); show(i);
    requestAnimationFrame(function () { requestAnimationFrame(function () { lb.classList.add("open"); }); });
    $("#lbClose").focus({ preventScroll: true });
  }
  function close() {
    lb.classList.remove("open"); document.body.classList.remove("lb-on");
    setTimeout(function () { lb.hidden = true; }, reduce ? 0 : 420);
    if (opener) opener.focus({ preventScroll: true });
  }
  document.addEventListener("click", function (e) {
    var c = e.target.closest("main .card");
    if (c) { open(+c.dataset.i, c); return; }
    if (e.target.closest("#lbCard")) { lbc.classList.toggle("flip"); return; }
    if (e.target === lb || e.target.closest(".lb-stage") === e.target) close();
  });
  $("#lbClose").addEventListener("click", close);
  $("#lbPrev").addEventListener("click", function () { show(cur - 1, -1); });
  $("#lbNext").addEventListener("click", function () { show(cur + 1, 1); });
  document.addEventListener("keydown", function (e) {
    if (!lb.hidden) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(cur - 1, -1);
      else if (e.key === "ArrowRight") show(cur + 1, 1);
      else if ((e.key === "Enter" || e.key === " ") && document.activeElement === lbc) { e.preventDefault(); lbc.classList.toggle("flip"); }
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("main .card")) { e.preventDefault(); open(+e.target.dataset.i, e.target); }
  });
  /* Deslizar en el visor para cambiar de jugadora */
  var sx = null;
  lb.addEventListener("touchstart", function (e) { if (!e.target.closest("#lbCard")) sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }, { passive: true });

  /* Parallax suave de las manchas con el ratón */
  if (!reduce && matchMedia("(hover: hover)").matches) {
    var bl = document.querySelectorAll(".blob");
    addEventListener("pointermove", function (e) {
      var x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      bl.forEach(function (b, k) { b.style.translate = (x * (k + 1) * -26) + "px " + (y * (k + 1) * -26) + "px"; });
    }, { passive: true });
  }
  onScroll();
})();
