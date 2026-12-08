// Thème clair, sombre ou automatique (celui du système). Sans JavaScript, le site suit le système.
(function () {
  var CLE = "theme";
  var ORDRE = ["auto", "clair", "sombre"];
  var NOMS = { auto: "automatique", clair: "clair", sombre: "sombre" };
  var racine = document.documentElement;

  function lire() {
    try { var v = localStorage.getItem(CLE); return NOMS[v] ? v : "auto"; } catch (e) { return "auto"; }
  }

  function appliquer(theme) {
    if (theme === "auto") racine.removeAttribute("data-theme");
    else racine.setAttribute("data-theme", theme);
  }

  // Appliqué dès le <head>, avant l'affichage, pour éviter un flash de l'autre thème.
  appliquer(lire());

  document.addEventListener("DOMContentLoaded", function () {
    var bouton = document.querySelector("[data-bouton-theme]");
    if (!bouton) return;
    function afficher(theme) { bouton.textContent = "Thème : " + NOMS[theme]; }
    afficher(lire());
    bouton.hidden = false;
    bouton.addEventListener("click", function () {
      var suivant = ORDRE[(ORDRE.indexOf(lire()) + 1) % ORDRE.length];
      try { localStorage.setItem(CLE, suivant); } catch (e) { /* stockage refusé : le choix vaut pour la page */ }
      appliquer(suivant);
      afficher(suivant);
    });
  });
})();
