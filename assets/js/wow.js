/* © 2026 chuzin29. Portada en abanico con cartas que rotan, cartas raras (MVP) y rail de secciones. */
(function () {
  "use strict";
  var J = window.JUGADORAS || [], CAP = window.CAP; if (!J.length || !CAP) return;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* Cartas raras: las de jugadoras que han sido MVP de la semana */
  var mv = {}; (window.SEMANAS || []).forEach(function (s) { [s.mvp].concat((s.tambien || []).map(function (t) { return t.mvp; })).forEach(function (n) { if (n != null) mv[n] = (mv[n] || 0) + 1; }); });
  var STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>';
  $$("#cards .card").forEach(function (c) {
    var j = J[+c.dataset.i]; if (!j || j.numero == null || !mv[j.numero]) return;
    c.classList.add("rare");
    var t = document.createElement("span"); t.className = "rare-tag"; t.innerHTML = STAR + "MVP" + (mv[j.numero] > 1 ? " ×" + mv[j.numero] : ""); c.appendChild(t);
  });
  if (window.IntersectionObserver) { var io = new IntersectionObserver(function (en) { en.forEach(function (e) { e.target.classList.toggle("in-view", e.isIntersecting); }); }, { rootMargin: "80px" }); $$("#cards .card").forEach(function (c) { io.observe(c); }); }

  /* Portada en abanico */
  var hero = $("#heroCard"), fl = hero && hero.closest(".float");
  if (hero && fl && J.length > 2) {
    var order = J.map(function (j, i) { return i; }).filter(function (i) { return J[i].foto || J[i].accion; }).sort(function (a, b) { return (J[b].stats.ppp || 0) - (J[a].stats.ppp || 0); }).slice(0, 5);
    if (order.length < 3) order = J.map(function (j, i) { return i; }).slice(0, 5);
    var n = order.length, p = 0, b = document.createElement("article"), c = document.createElement("article");
    b.className = "card hero-card fan-b"; c.className = "card hero-card fan-c"; [b, c].forEach(function (x) { x.setAttribute("aria-hidden", "true"); x.tabIndex = -1; });
    fl.classList.add("fan"); hero.classList.add("hero-front"); fl.insertBefore(c, hero); fl.insertBefore(b, hero);
    var dots = document.createElement("div"); dots.className = "hero-dots"; dots.setAttribute("aria-hidden", "true"); dots.innerHTML = order.map(function () { return "<i></i>"; }).join(""); fl.parentNode.appendChild(dots);
    var render = function () { var q = function (k) { return order[(p + k) % n]; }; CAP.mount(hero, J[q(0)], q(0)); CAP.mount(b, J[q(1)], q(1)); CAP.mount(c, J[q(2)], q(2)); $$("i", dots).forEach(function (d, k) { d.classList.toggle("on", k === p); }); };
    render();
    var busy = false, hover = false, visible = true;
    var next = function () { if (busy) return; busy = true; fl.classList.add("out"); setTimeout(function () { p = (p + 1) % n; fl.classList.add("nox"); render(); fl.classList.remove("out"); fl.classList.add("in"); setTimeout(function () { fl.classList.remove("in", "nox"); busy = false; }, 750); }, reduce ? 0 : 480); };
    fl.addEventListener("pointerenter", function () { hover = true; }); fl.addEventListener("pointerleave", function () { hover = false; });
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: .2 }).observe(fl);
    if (!reduce) setInterval(function () { if (!hover && visible && !document.hidden && !hero.classList.contains("touch-on")) next(); }, 4800);
    dots.style.cursor = "default";
  }

  /* Rail de secciones y enlace activo del menú (cuando ya existen todas las secciones) */
  function rail() {
  var ids = [["inicio", "Inicio"], ["mvp", "MVP"], ["lideres", "Líderes"], ["jugadoras", "Tarjetas"], ["duos", "Dúos"], ["quinteto", "Quinteto"], ["equipo", "Equipo"]].filter(function (x) { var e = document.getElementById(x[0]); return e && !e.hidden; });
  var rl = document.createElement("nav"); rl.className = "rail"; rl.setAttribute("aria-label", "Secciones");
  rl.innerHTML = ids.map(function (x) { return '<a href="#' + x[0] + '" data-l="' + x[1] + '" aria-label="' + x[1] + '"></a>'; }).join(""); document.body.appendChild(rl);
  if (window.IntersectionObserver) {
    var act = new IntersectionObserver(function (en) { en.forEach(function (e) { if (!e.isIntersecting) return; var id = e.target.id; $$("a", rl).forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + id); }); $$(".nav-link").forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + id); }); }); }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach(function (x) { act.observe(document.getElementById(x[0])); });
  }
  }
  if (document.readyState === "complete") setTimeout(rail, 600); else addEventListener("load", function () { setTimeout(rail, 600); });
})();
