// ARTRA — /story (Our Story): the page title in the visitor's language, the header, and chapters rising into view.
(function () {
  "use strict";
  var T = window.ARTRA_I18N, t = T.t;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  document.title = t(document.body.getAttribute("data-title"));
  var md = $('meta[name="description"]');
  if (md) md.content = t(document.body.getAttribute("data-desc"));
  $("#year").textContent = new Date().getFullYear();
  var burger = $("#burger"), nav = $("#nav"), top = $("#top");
  burger.addEventListener("click", function () { var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }); });
  function onScroll() { top.classList.toggle("scrolled", scrollY > 30); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var els = $$(".reveal");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach(function (e) { e.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
  els.forEach(function (e) { io.observe(e); });
})();
