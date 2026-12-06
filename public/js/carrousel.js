// Carrousels (avis, réalisations) : flèches + défilement automatique optionnel
// (attribut data-auto = durée d'affichage en ms). Amélioration progressive, aucune donnée collectée.
// Le défilement automatique se met en pause au survol, au clavier, au toucher, hors de l'écran,
// onglet masqué, avec le bouton pause, et ne démarre pas si l'utilisateur limite les animations.
document.querySelectorAll('[data-carrousel]').forEach(function (c) {
  var piste = c.querySelector('.carrousel__piste');
  var nav = c.querySelector('.carrousel__nav');
  var prec = c.querySelector('[data-prec]');
  var suiv = c.querySelector('[data-suiv]');
  if (!piste || !nav) return;
  function pas() { var i = piste.querySelector('.carrousel__item'); return i ? i.getBoundingClientRect().width + 20 : piste.clientWidth; }
  function fin() { return piste.scrollLeft >= piste.scrollWidth - piste.clientWidth - 2; }
  function maj() {
    var max = piste.scrollWidth - piste.clientWidth - 2;
    nav.hidden = max <= 0;
    prec.disabled = piste.scrollLeft <= 2;
    suiv.disabled = !auto && piste.scrollLeft >= max;
  }
  function suivant() {
    if (fin()) piste.scrollTo({ left: 0, behavior: 'smooth' });
    else piste.scrollBy({ left: pas(), behavior: 'smooth' });
  }

  // Défilement automatique
  var duree = parseInt(c.getAttribute('data-auto'), 10) || 0;
  var reduit = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var auto = duree > 0 && !reduit;
  var barre = c.querySelector('[data-temps]');
  var pauseBtn = c.querySelector('[data-pause]');
  var timer = null, attente = null;
  var survol = false, focus = false, toucher = false, visible = false, arret = false;

  function actif() { return auto && !arret && !survol && !focus && !toucher && visible && !document.hidden; }
  function stop() {
    clearTimeout(timer); timer = null;
    if (barre) barre.classList.remove('en-cours');
  }
  function lancer() {
    stop();
    if (!actif()) return;
    if (barre) { void barre.offsetWidth; barre.style.animationDuration = duree + 'ms'; barre.classList.add('en-cours'); }
    timer = setTimeout(suivant, duree);
  }

  prec.addEventListener('click', function () { piste.scrollBy({ left: -pas(), behavior: 'smooth' }); });
  suiv.addEventListener('click', suivant);
  piste.addEventListener('scroll', function () {
    maj();
    if (!auto) return;
    // Le compte à rebours repart quand la diapositive est arrêtée (flèche, glissement ou automatique)
    stop(); clearTimeout(attente); attente = setTimeout(lancer, 200);
  }, { passive: true });
  window.addEventListener('resize', maj);

  if (auto) {
    c.classList.add('carrousel--auto');
    if (pauseBtn) {
      pauseBtn.hidden = false;
      pauseBtn.addEventListener('click', function () {
        arret = !arret;
        pauseBtn.setAttribute('aria-pressed', String(arret));
        pauseBtn.setAttribute('aria-label', arret ? 'Reprendre le défilement automatique' : 'Mettre en pause le défilement automatique');
        lancer();
      });
    }
    // Survol à la souris uniquement (sur mobile, un appui simule un survol sans fin)
    c.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { survol = true; stop(); } });
    c.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { survol = false; lancer(); } });
    // Pause au clavier seulement (pas après un clic ou un appui sur la piste)
    c.addEventListener('focusin', function (e) {
      var t = e.target, clavier = true;
      try { clavier = t.matches(':focus-visible'); } catch (err) { /* navigateur ancien */ }
      if (clavier && t !== pauseBtn && t !== prec && t !== suiv) { focus = true; stop(); }
    });
    c.addEventListener('focusout', function () { focus = false; lancer(); });
    piste.addEventListener('touchstart', function () { toucher = true; stop(); }, { passive: true });
    piste.addEventListener('touchend', function () { toucher = false; lancer(); }, { passive: true });
    document.addEventListener('visibilitychange', lancer);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; lancer(); }, { threshold: 0.5 }).observe(c);
    } else { visible = true; lancer(); }
  }
  maj();
});
