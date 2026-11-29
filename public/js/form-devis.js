// Objet de l'email de notification : « Demande de devis : <besoin> à <ville> (<nom>) ».
document.querySelectorAll('[data-form-devis]').forEach(function (f) {
  var sujet = f.querySelector('[data-sujet]');
  if (!sujet) return;
  function val(n) { var c = f.elements[n]; return c && c.value ? c.value.trim() : ''; }
  function maj() {
    var besoin = val('besoin'), ville = val('ville'), nom = val('nom');
    var s = 'Demande de devis';
    if (besoin) s += ' : ' + besoin;
    if (ville) s += ' à ' + ville;
    if (nom) s += ' (' + nom + ')';
    sujet.value = s;
  }
  f.addEventListener('input', maj);
  f.addEventListener('change', maj);
  f.addEventListener('submit', maj);
});
