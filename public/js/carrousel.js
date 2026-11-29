// Flèches du carrousel d'avis (amélioration progressive, aucune donnée collectée).
document.querySelectorAll('[data-carrousel]').forEach(function (c) {
  var piste = c.querySelector('.carrousel__piste');
  var nav = c.querySelector('.carrousel__nav');
  var prec = c.querySelector('[data-prec]');
  var suiv = c.querySelector('[data-suiv]');
  if (!piste || !nav) return;
  function pas() { var i = piste.querySelector('.carrousel__item'); return i ? i.getBoundingClientRect().width + 20 : piste.clientWidth; }
  function maj() {
    var max = piste.scrollWidth - piste.clientWidth - 2;
    nav.hidden = max <= 0;
    prec.disabled = piste.scrollLeft <= 2;
    suiv.disabled = piste.scrollLeft >= max;
  }
  prec.addEventListener('click', function () { piste.scrollBy({ left: -pas(), behavior: 'smooth' }); });
  suiv.addEventListener('click', function () { piste.scrollBy({ left: pas(), behavior: 'smooth' }); });
  piste.addEventListener('scroll', maj, { passive: true });
  window.addEventListener('resize', maj);
  maj();
});
