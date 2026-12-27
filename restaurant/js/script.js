// ===== Menu hamburger =====
const boutonMenu = document.getElementById("bouton-menu");
const menu = document.getElementById("menu-principal");

function ouvrirFermerMenu() {
  // toggle ajoute la classe si elle est absente, la retire sinon, et renvoie true/false
  let ouvert = menu.classList.toggle("ouvert");
  boutonMenu.setAttribute("aria-expanded", ouvert);
  if (ouvert) {
    boutonMenu.setAttribute("aria-label", "Fermer le menu");
  } else {
    boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
  }
}

function fermerMenu() {
  menu.classList.remove("ouvert");
  boutonMenu.setAttribute("aria-expanded", "false");
  boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
}

boutonMenu.addEventListener("click", ouvrirFermerMenu);

// On ferme le menu quand on clique sur un lien
const liensMenu = menu.querySelectorAll("a");
liensMenu.forEach(function (lien) {
  lien.addEventListener("click", fermerMenu);
});

// On ferme aussi avec la touche Échap
document.addEventListener("keydown", function (evenement) {
  if (evenement.key === "Escape") {
    fermerMenu();
  }
});

// Et si la fenêtre devient large (menu horizontal)
window.addEventListener("resize", function () {
  if (window.innerWidth >= 768) {
    fermerMenu();
  }
});

// ===== Formulaire de réservation =====
const formulaire = document.getElementById("formulaire-reservation");
const champNom = document.getElementById("nom");
const champDate = document.getElementById("date");
const champPersonnes = document.getElementById("personnes");
const erreurNom = document.getElementById("erreur-nom");
const erreurDate = document.getElementById("erreur-date");
const erreurPersonnes = document.getElementById("erreur-personnes");
const elConfirmation = document.getElementById("confirmation");

// Date d'aujourd'hui au format AAAA-MM-JJ (le même format que le champ date)
function dateDuJour() {
  let aujourdhui = new Date();
  let annee = aujourdhui.getFullYear();
  let mois = aujourdhui.getMonth() + 1; // les mois commencent à 0
  let jour = aujourdhui.getDate();
  if (mois < 10) {
    mois = "0" + mois;
  }
  if (jour < 10) {
    jour = "0" + jour;
  }
  return annee + "-" + mois + "-" + jour;
}

// On empêche de choisir une date passée dans le calendrier
champDate.setAttribute("min", dateDuJour());

function afficherErreur(champ, elErreur, message) {
  elErreur.textContent = message;
  champ.setAttribute("aria-invalid", "true");
}

function effacerErreur(champ, elErreur) {
  elErreur.textContent = "";
  champ.removeAttribute("aria-invalid");
}

// Chaque fonction de validation renvoie true (valide) ou false (invalide)
function validerNom() {
  let nom = champNom.value.trim();
  if (nom === "") {
    afficherErreur(champNom, erreurNom, "Indique ton nom et ton prénom.");
    return false;
  }
  if (nom.length < 3) {
    afficherErreur(champNom, erreurNom, "Le nom doit contenir au moins 3 caractères.");
    return false;
  }
  effacerErreur(champNom, erreurNom);
  return true;
}

function validerDate() {
  let date = champDate.value;
  if (date === "") {
    afficherErreur(champDate, erreurDate, "Choisis une date.");
    return false;
  }
  if (date < dateDuJour()) {
    afficherErreur(champDate, erreurDate, "La date ne peut pas être dans le passé.");
    return false;
  }
  effacerErreur(champDate, erreurDate);
  return true;
}

function validerPersonnes() {
  let texte = champPersonnes.value.trim();
  let nombre = Number(texte);
  if (texte === "" || !isFinite(nombre)) {
    afficherErreur(champPersonnes, erreurPersonnes, "Indique le nombre de personnes.");
    return false;
  }
  if (nombre !== Math.floor(nombre)) {
    afficherErreur(champPersonnes, erreurPersonnes, "Le nombre de personnes doit être un nombre entier.");
    return false;
  }
  if (nombre < 1 || nombre > 12) {
    afficherErreur(champPersonnes, erreurPersonnes, "Entre 1 et 12 personnes (pour plus, appelle-nous).");
    return false;
  }
  effacerErreur(champPersonnes, erreurPersonnes);
  return true;
}

// Validation quand on quitte un champ
champNom.addEventListener("blur", validerNom);
champDate.addEventListener("change", validerDate);
champPersonnes.addEventListener("blur", validerPersonnes);

formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();
  elConfirmation.textContent = "";

  // On lance les trois validations pour afficher toutes les erreurs d'un coup
  let nomValide = validerNom();
  let dateValide = validerDate();
  let personnesValide = validerPersonnes();

  if (!nomValide || !dateValide || !personnesValide) {
    return;
  }

  // Date lisible : AAAA-MM-JJ devient JJ/MM/AAAA
  let morceaux = champDate.value.split("-");
  let dateLisible = morceaux[2] + "/" + morceaux[1] + "/" + morceaux[0];

  elConfirmation.textContent =
    "Merci " + champNom.value.trim() + ", ta demande pour " + champPersonnes.value +
    " personne(s) le " + dateLisible + " est bien enregistrée.";
  formulaire.reset();
});
