// Compteur anonyme : pages vues, clics sur le numéro, WhatsApp, e-mail, et devis envoyés.
// Aucun cookie, aucun identifiant : seuls le type de contact et la page sont envoyés.
(function () {
  if (navigator.webdriver) return; // robots
  function envoyer(type, page) {
    var corps = JSON.stringify({ type: type, page: page || location.pathname });
    try {
      if (navigator.sendBeacon) navigator.sendBeacon('/api/compteur', new Blob([corps], { type: 'text/plain' }));
      else fetch('/api/compteur', { method: 'POST', body: corps, keepalive: true });
    } catch (e) { /* sans importance */ }
  }
  envoyer('vue');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href');
    if (h.indexOf('tel:') === 0) envoyer('tel');
    else if (h.indexOf('mailto:') === 0) envoyer('email');
    else if (/wa\.me|whatsapp/i.test(h)) envoyer('whatsapp');
  });
  // Devis : on note la page du formulaire à l'envoi, on compte une fois arrivé sur /merci/ (envoi réussi)
  document.addEventListener('submit', function (e) {
    if (e.target.matches && e.target.matches('[data-form-devis]')) {
      try { sessionStorage.setItem('mdv-devis-page', location.pathname); } catch (err) { /* rien */ }
    }
  });
  if (location.pathname === '/merci/') {
    var p = null;
    try { p = sessionStorage.getItem('mdv-devis-page'); sessionStorage.removeItem('mdv-devis-page'); } catch (err) { /* rien */ }
    if (p) envoyer('devis', p);
  }
})();
