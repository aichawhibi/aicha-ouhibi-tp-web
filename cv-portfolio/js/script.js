// ===== 1. Mode sombre / clair =====
const boutonTheme = document.getElementById("bouton-theme");

function appliquerTheme(sombre) {
  if (sombre) {
    document.body.classList.add("mode-sombre");
    boutonTheme.textContent = "Mode clair";
  } else {
    document.body.classList.remove("mode-sombre");
    boutonTheme.textContent = "Mode sombre";
  }
  boutonTheme.setAttribute("aria-pressed", sombre);
}

// Au chargement : on reprend le choix enregistré, sinon le réglage de l'appareil
function choisirThemeDepart() {
  let sombre = window.matchMedia("(prefers-color-scheme: dark)").matches;
  try {
    let enregistre = localStorage.getItem("theme");
    if (enregistre !== null) {
      sombre = enregistre === "sombre";
    }
  } catch (erreur) {
    // le localStorage peut être bloqué : on garde le réglage de l'appareil
  }
  appliquerTheme(sombre);
}

boutonTheme.addEventListener("click", function () {
  let sombre = !document.body.classList.contains("mode-sombre");
  appliquerTheme(sombre);
  try {
    localStorage.setItem("theme", sombre ? "sombre" : "clair");
  } catch (erreur) {
    // pas grave si la sauvegarde échoue
  }
});

// ===== 2. Bouton « retour en haut » =====
const boutonHaut = document.getElementById("bouton-haut");

function gererBoutonHaut() {
  // On l'affiche seulement quand on a descendu la page de plus de 300 px
  boutonHaut.hidden = window.scrollY < 300;
}

boutonHaut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== 3. Cartes de compétences animées =====
const sectionCompetences = document.getElementById("competences");

function gererCompetences() {
  let positionHaut = sectionCompetences.getBoundingClientRect().top;
  // Quand le haut de la section entre dans l'écran, on déclenche la transition CSS
  if (positionHaut < window.innerHeight - 100) {
    sectionCompetences.classList.add("visible");
  }
}

window.addEventListener("scroll", function () {
  gererBoutonHaut();
  gererCompetences();
});

// ===== 4. Formulaire de contact avec validation =====
const formulaire = document.getElementById("formulaire-contact");
const champNom = document.getElementById("nom");
const champEmail = document.getElementById("email");
const champMessage = document.getElementById("message");
const erreurNom = document.getElementById("erreur-nom");
const erreurEmail = document.getElementById("erreur-email");
const erreurMessage = document.getElementById("erreur-message");
const elConfirmation = document.getElementById("confirmation");

function afficherErreur(champ, elErreur, message) {
  elErreur.textContent = message;
  champ.setAttribute("aria-invalid", "true");
}

function effacerErreur(champ, elErreur) {
  elErreur.textContent = "";
  champ.removeAttribute("aria-invalid");
}

// Chaque fonction renvoie true (champ valide) ou false (champ invalide)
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

function validerEmail() {
  let email = champEmail.value.trim();
  // Modèle : du texte, un @, du texte, un point, du texte (sans espace)
  let modele = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    afficherErreur(champEmail, erreurEmail, "Indique ton adresse e-mail.");
    return false;
  }
  if (!modele.test(email)) {
    afficherErreur(champEmail, erreurEmail, "L'adresse e-mail n'est pas valide (exemple : nom@site.com).");
    return false;
  }
  effacerErreur(champEmail, erreurEmail);
  return true;
}

function validerMessage() {
  let message = champMessage.value.trim();
  if (message === "") {
    afficherErreur(champMessage, erreurMessage, "Écris ton message.");
    return false;
  }
  if (message.length < 10) {
    afficherErreur(champMessage, erreurMessage, "Le message doit contenir au moins 10 caractères.");
    return false;
  }
  effacerErreur(champMessage, erreurMessage);
  return true;
}

// Validation quand on quitte un champ
champNom.addEventListener("blur", validerNom);
champEmail.addEventListener("blur", validerEmail);
champMessage.addEventListener("blur", validerMessage);

formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();
  elConfirmation.textContent = "";

  // On lance les trois validations pour afficher toutes les erreurs d'un coup
  let nomValide = validerNom();
  let emailValide = validerEmail();
  let messageValide = validerMessage();

  if (!nomValide || !emailValide || !messageValide) {
    return;
  }

  elConfirmation.textContent = "Merci " + champNom.value.trim() + ", ton message est bien validé.";
  formulaire.reset();
});

// ===== Démarrage =====
sectionCompetences.classList.add("pret"); // cache les cartes, elles apparaîtront au défilement
choisirThemeDepart();
gererBoutonHaut();
gererCompetences();
