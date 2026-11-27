(function () {
  var E = window.EQUIPO, J = window.JUGADORAS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var v = function (n) { return n == null ? "—" : n; };

  /* Tema claro/oscuro */
  var root = document.documentElement;
  $("#themeToggle").addEventListener("click", function () {
    var d = root.getAttribute("data-theme") !== "dark";
    root.setAttribute("data-theme", d ? "dark" : "light");
    try { localStorage.setItem("cap.theme", d ? "dark" : "light"); } catch (e) {}
  });

  /* Progreso de scroll */
  var bar = $("#scrollProgress");
  addEventListener("scroll", function () {
    var h = document.documentElement;
    bar.style.transform = "scaleX(" + (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) + ")";
  }, { passive: true });

  /* Resumen del equipo */
  var tot = function (k) { return J.reduce(function (a, j) { return a + (j.stats[k] || 0); }, 0); };
  $("#statJug").textContent = J.length;
  var anyPts = J.some(function (j) { return j.stats.ppp != null; });
  $("#statPts").textContent = anyPts ? tot("ppp").toFixed(1) : "—";

  /* Tarjetas */
  var STATS = [["pj", "PJ"], ["ppp", "PPP"], ["rpp", "RPP"], ["app", "APP"], ["rop", "ROP"], ["tl", "TL%"]];
  var grid = $("#cards");
  grid.innerHTML = J.map(function (j, i) {
    var foto = j.foto ? '<img src="' + esc(j.foto) + '" alt="' + esc(j.nombre + " " + j.apellido) + '" loading="lazy">'
      : '<div class="ph" aria-hidden="true"><span>' + esc(j.nombre.charAt(0) + j.apellido.charAt(0)) + "</span></div>";
    var st = STATS.map(function (s) { return '<div><b>' + v(j.stats[s[0]]) + "</b><span>" + s[1] + "</span></div>"; }).join("");
    return '<article class="card" tabindex="0" data-i="' + i + '" aria-label="Tarjeta de ' + esc(j.nombre + " " + j.apellido) + '">' +
      '<div class="card-in">' +
      '<div class="face front">' +
        (j.numero == null ? "" : '<div class="num">#' + esc(j.numero) + "</div>") +
        '<div class="photo">' + foto + "</div>" +
        '<div class="info"><small>' + esc(j.posicion) + "</small><h3>" + esc(j.nombre) + " <strong>" + esc(j.apellido) + "</strong></h3></div>" +
        '<div class="shine"></div><span class="hint">Toca para voltear</span>' +
      "</div>" +
      '<div class="face back">' +
        "<small>Temporada " + esc(E.temporada) + "</small><h3>" + esc(j.nombre) + " " + esc(j.apellido) + "</h3>" +
        '<div class="stats-grid">' + st + "</div>" +
        '<p class="quote">“' + esc(j.frase) + "”</p>" +
        '<div class="shine"></div>' +
      "</div></div></article>";
  }).join("");

  grid.addEventListener("click", function (e) {
    var c = e.target.closest(".card"); if (c) c.classList.toggle("flip");
  });
  grid.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("card")) { e.preventDefault(); e.target.classList.toggle("flip"); }
  });
  /* Inclinación 3D con brillo */
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    grid.addEventListener("pointermove", function (e) {
      var c = e.target.closest(".card"); if (!c || e.pointerType === "touch") return;
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--rx", ((0.5 - y) * 14).toFixed(1) + "deg");
      c.style.setProperty("--ry", ((x - 0.5) * 14).toFixed(1) + "deg");
      c.style.setProperty("--mx", (x * 100) + "%"); c.style.setProperty("--my", (y * 100) + "%");
    });
    grid.addEventListener("pointerleave", function () {
      grid.querySelectorAll(".card").forEach(function (c) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
    });
  }
})();
