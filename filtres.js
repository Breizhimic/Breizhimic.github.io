// Filtres de la page Projets. Sans JavaScript, la barre reste cachée et tous les projets sont affichés.
(function () {
  var barre = document.querySelector("[data-filtres]");
  if (!barre) return;
  var cartes = [].slice.call(document.querySelectorAll("[data-themes]"));
  var groupes = [].slice.call(document.querySelectorAll("[data-groupe]"));
  var boutons = [].slice.call(barre.querySelectorAll("button"));
  var compte = barre.querySelector("[data-compte]");

  function appliquer(theme) {
    var total = 0;
    cartes.forEach(function (carte) {
      var visible = theme === "tous" || carte.getAttribute("data-themes").split(" ").indexOf(theme) !== -1;
      carte.hidden = !visible;
      if (visible) total += Number(carte.getAttribute("data-nombre") || 1);
    });
    groupes.forEach(function (groupe) {
      groupe.hidden = !groupe.querySelector("[data-themes]:not([hidden])");
    });
    boutons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.value === theme)); });
    compte.textContent = total + (total > 1 ? " projets" : " projet");
  }

  // ?theme=… dans l'adresse : le filtre se partage par un lien, comme un onglet.
  var depart = new URLSearchParams(location.search).get("theme");
  if (!boutons.some(function (b) { return b.value === depart; })) depart = "tous";
  barre.hidden = false;
  appliquer(depart);

  barre.addEventListener("click", function (e) {
    var bouton = e.target.closest("button");
    if (!bouton) return;
    appliquer(bouton.value);
    history.replaceState(null, "", bouton.value === "tous" ? location.pathname : "?theme=" + bouton.value);
  });
})();
