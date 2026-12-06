// Formulaire de devis (amélioration progressive, aucune donnée envoyée avant « Envoyer ») :
// 1. objet de l'email : « Demande de devis : <besoin> à <ville> (<nom>) » ;
// 2. brouillon conservé dans le navigateur (localStorage), effacé à l'envoi ;
// 3. contrôle de l'adresse e-mail + suggestion en cas de faute de frappe courante ;
// 4. photos allégées avant l'envoi (Netlify : 8 Mo maximum par envoi).
(function () {
  var CLE = 'mdv-brouillon-devis';
  var CHAMPS = ['besoin', 'ville', 'message', 'nom', 'telephone', 'email'];
  var DOMAINES = ['gmail.com', 'hotmail.fr', 'hotmail.com', 'outlook.fr', 'outlook.com', 'live.fr', 'yahoo.fr', 'yahoo.com',
    'orange.fr', 'wanadoo.fr', 'free.fr', 'sfr.fr', 'neuf.fr', 'laposte.net', 'icloud.com', 'me.com', 'bbox.fr', 'aol.com'];
  var CORRECTIONS = { 'gmail.fr': 'gmail.com', 'gmail.co': 'gmail.com', 'gmal.com': 'gmail.com', 'gmial.com': 'gmail.com', 'hotmail.co': 'hotmail.com' };
  var MAX_COTE = 1800, QUALITE = 0.82, MAX_TOTAL = 7.5 * 1024 * 1024;

  function lire() { try { return JSON.parse(localStorage.getItem(CLE) || 'null'); } catch (e) { return null; } }
  function ecrire(v) { try { localStorage.setItem(CLE, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
  function effacer() { try { localStorage.removeItem(CLE); } catch (e) { /* rien */ } }

  function distance(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 0; j <= b.length; j++) { d[0][j] = j; }
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  function suggestion(email) {
    var at = email.lastIndexOf('@'); if (at < 1) return null;
    var dom = email.slice(at + 1).toLowerCase();
    if (CORRECTIONS[dom]) return email.slice(0, at + 1) + CORRECTIONS[dom];
    if (DOMAINES.indexOf(dom) >= 0) return null;
    var meilleur = null, dmin = 3;
    DOMAINES.forEach(function (x) { var dd = distance(dom, x); if (dd < dmin) { dmin = dd; meilleur = x; } });
    return meilleur ? email.slice(0, at + 1) + meilleur : null;
  }

  function alleger(fichier) {
    return new Promise(function (ok) {
      if (!fichier || !/^image\//.test(fichier.type) || fichier.size < 900 * 1024) return ok(fichier);
      var url = URL.createObjectURL(fichier), img = new Image();
      img.onload = function () {
        var r = Math.min(1, MAX_COTE / Math.max(img.width, img.height));
        var c = document.createElement('canvas'); c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) {
          if (!b || b.size >= fichier.size) return ok(fichier);
          ok(new File([b], fichier.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' }));
        }, 'image/jpeg', QUALITE);
      };
      img.onerror = function () { URL.revokeObjectURL(url); ok(fichier); };
      img.src = url;
    });
  }

  document.querySelectorAll('[data-form-devis]').forEach(function (f) {
    var sujet = f.querySelector('[data-sujet]');
    var info = f.querySelector('[data-brouillon-info]');
    var email = f.querySelector('[data-email]');
    var erreur = document.getElementById('erreur-email');
    var enCours = [];

    function val(n) { var c = f.elements[n]; return c && c.value ? c.value.trim() : ''; }
    function majSujet() {
      if (!sujet) return;
      var s = 'Demande de devis', besoin = val('besoin'), ville = val('ville'), nom = val('nom');
      if (besoin) s += ' : ' + besoin;
      if (ville) s += ' à ' + ville;
      if (nom) s += ' (' + nom + ')';
      sujet.value = s;
    }

    // Brouillon : restauration puis sauvegarde à chaque saisie
    var b = lire();
    if (b) {
      CHAMPS.forEach(function (n) { if (b[n] && f.elements[n] && !f.elements[n].value) f.elements[n].value = b[n]; });
      if (info) info.hidden = false;
    }
    function sauver() {
      var v = {}, vide = true;
      CHAMPS.forEach(function (n) { v[n] = val(n); if (v[n]) vide = false; });
      if (vide) { effacer(); if (info) info.hidden = true; return; }
      ecrire(v); if (info) info.hidden = false;
    }
    var effacerBtn = f.querySelector('[data-brouillon-effacer]');
    if (effacerBtn) effacerBtn.addEventListener('click', function () {
      effacer(); CHAMPS.forEach(function (n) { if (f.elements[n]) f.elements[n].value = ''; });
      if (info) info.hidden = true; majSujet();
    });

    // E-mail : format + suggestion
    function verifierEmail(afficher) {
      if (!email || !erreur) return true;
      var v = email.value.trim();
      email.setCustomValidity(''); erreur.hidden = true; erreur.textContent = ''; email.removeAttribute('aria-invalid');
      if (!v) return true;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        email.setCustomValidity('Adresse e-mail non valide. Vérifiez-la (exemple : nom@domaine.fr).');
        if (afficher) { erreur.textContent = 'Adresse e-mail non valide. Vérifiez-la (exemple : nom@domaine.fr).'; erreur.hidden = false; email.setAttribute('aria-invalid', 'true'); }
        return false;
      }
      var s = suggestion(v);
      if (s && afficher) {
        erreur.textContent = 'Vouliez-vous dire ';
        var bt = document.createElement('button'); bt.type = 'button'; bt.textContent = s;
        bt.addEventListener('click', function () { email.value = s; verifierEmail(true); sauver(); email.focus(); });
        erreur.appendChild(bt); erreur.appendChild(document.createTextNode(' ?'));
        erreur.hidden = false;
      }
      return true;
    }
    if (email) {
      email.addEventListener('blur', function () { verifierEmail(true); });
      email.addEventListener('input', function () { if (!erreur.hidden) verifierEmail(true); else verifierEmail(false); });
    }

    // Photos : allègement dès la sélection
    f.querySelectorAll('[data-photo]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var fichier = inp.files && inp.files[0]; if (!fichier || typeof DataTransfer === 'undefined') return;
        var p = alleger(fichier).then(function (nf) {
          if (nf !== fichier) { var dt = new DataTransfer(); dt.items.add(nf); inp.files = dt.files; }
        });
        enCours.push(p);
      });
    });
    function poidsTotal() {
      var t = 0; f.querySelectorAll('[data-photo]').forEach(function (i) { if (i.files && i.files[0]) t += i.files[0].size; }); return t;
    }

    f.addEventListener('input', function () { majSujet(); sauver(); });
    f.addEventListener('change', function () { majSujet(); sauver(); });
    f.addEventListener('submit', function (e) {
      majSujet();
      if (!verifierEmail(true)) { e.preventDefault(); email.focus(); return; }
      if (enCours.length) {
        e.preventDefault();
        var attente = enCours; enCours = [];
        Promise.all(attente).then(function () { if (f.requestSubmit) f.requestSubmit(); else f.submit(); });
        return;
      }
      if (poidsTotal() > MAX_TOTAL) {
        e.preventDefault();
        alert('Vos photos sont trop lourdes (8 Mo maximum au total). Retirez une photo ou choisissez des images plus légères.');
        return;
      }
      effacer();
    });
    majSujet();
  });
})();
