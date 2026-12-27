// ===== Variables =====
// Chaque tâche est un objet : { id, texte, terminee }
let taches = [];
let filtre = "toutes"; // "toutes", "actives" ou "terminees"

// ===== Éléments de la page =====
const formulaire = document.getElementById("formulaire-tache");
const champTache = document.getElementById("nouvelle-tache");
const elErreur = document.getElementById("erreur");
const elCompteur = document.getElementById("compteur");
const listeTaches = document.getElementById("liste-taches");
const elVide = document.getElementById("vide");
const boutonToutes = document.getElementById("bouton-toutes");
const boutonActives = document.getElementById("bouton-actives");
const boutonTerminees = document.getElementById("bouton-terminees");

// ===== Sauvegarde dans le localStorage =====
// Le localStorage ne garde que du texte : on transforme le tableau en texte (JSON)

function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

function charger() {
  try {
    let donnees = localStorage.getItem("taches");
    if (donnees !== null) {
      taches = JSON.parse(donnees);
    }
  } catch (erreur) {
    // Si les données sont abîmées, on repart d'une liste vide
    taches = [];
  }
}

// ===== Fonctions =====

function supprimerTache(id) {
  for (let i = 0; i < taches.length; i++) {
    if (taches[i].id === id) {
      taches.splice(i, 1);
      break;
    }
  }
}

// Compte les tâches qui ne sont pas terminées
function compterRestantes() {
  let nombre = 0;
  taches.forEach(function (tache) {
    if (!tache.terminee) {
      nombre++;
    }
  });
  return nombre;
}

// Crée la ligne <li> d'une tâche avec ses boutons
function creerLigne(tache) {
  let ligne = document.createElement("li");
  ligne.className = "tache";
  if (tache.terminee) {
    ligne.classList.add("terminee");
  }

  let caseACocher = document.createElement("input");
  caseACocher.type = "checkbox";
  caseACocher.id = "tache-" + tache.id;
  caseACocher.checked = tache.terminee;

  let etiquette = document.createElement("label");
  etiquette.setAttribute("for", "tache-" + tache.id);
  etiquette.textContent = tache.texte; // textContent : le texte tapé n'est jamais interprété comme du HTML

  let boutonModifier = document.createElement("button");
  boutonModifier.type = "button";
  boutonModifier.className = "bouton-action";
  boutonModifier.textContent = "Modifier";
  boutonModifier.setAttribute("aria-label", "Modifier la tâche : " + tache.texte);

  let boutonSupprimer = document.createElement("button");
  boutonSupprimer.type = "button";
  boutonSupprimer.className = "bouton-action supprimer";
  boutonSupprimer.textContent = "Supprimer";
  boutonSupprimer.setAttribute("aria-label", "Supprimer la tâche : " + tache.texte);

  // Cocher / décocher
  caseACocher.addEventListener("change", function () {
    tache.terminee = caseACocher.checked;
    sauvegarder();
    afficher();
    // La liste est redessinée : on redonne le focus à la case pour les utilisateurs du clavier
    let nouvelleCase = document.getElementById("tache-" + tache.id);
    if (nouvelleCase !== null) {
      nouvelleCase.focus();
    }
  });

  // Modifier
  boutonModifier.addEventListener("click", function () {
    let nouveauTexte = prompt("Modifier la tâche :", tache.texte);
    if (nouveauTexte === null) {
      return; // l'utilisateur a annulé
    }
    nouveauTexte = nouveauTexte.trim();
    if (nouveauTexte === "") {
      alert("Une tâche ne peut pas être vide.");
      return;
    }
    tache.texte = nouveauTexte;
    sauvegarder();
    afficher();
  });

  // Supprimer
  boutonSupprimer.addEventListener("click", function () {
    supprimerTache(tache.id);
    sauvegarder();
    afficher();
    champTache.focus();
  });

  ligne.appendChild(caseACocher);
  ligne.appendChild(etiquette);
  ligne.appendChild(boutonModifier);
  ligne.appendChild(boutonSupprimer);
  return ligne;
}

// Redessine toute la liste selon le filtre choisi
function afficher() {
  listeTaches.innerHTML = "";
  let nombreAffiches = 0;

  taches.forEach(function (tache) {
    if (filtre === "actives" && tache.terminee) {
      return;
    }
    if (filtre === "terminees" && !tache.terminee) {
      return;
    }
    listeTaches.appendChild(creerLigne(tache));
    nombreAffiches++;
  });

  // Compteur de tâches restantes
  let restantes = compterRestantes();
  if (restantes === 0) {
    elCompteur.textContent = "Aucune tâche restante";
  } else if (restantes === 1) {
    elCompteur.textContent = "1 tâche restante";
  } else {
    elCompteur.textContent = restantes + " tâches restantes";
  }

  // Message quand la liste affichée est vide
  if (nombreAffiches === 0) {
    elVide.textContent = "Aucune tâche à afficher.";
  } else {
    elVide.textContent = "";
  }

  // Bouton du filtre actif
  boutonToutes.setAttribute("aria-pressed", filtre === "toutes");
  boutonActives.setAttribute("aria-pressed", filtre === "actives");
  boutonTerminees.setAttribute("aria-pressed", filtre === "terminees");
}

function changerFiltre(nouveauFiltre) {
  filtre = nouveauFiltre;
  afficher();
}

function ajouterTache() {
  let texte = champTache.value.trim();

  // On refuse une tâche vide
  if (texte === "") {
    elErreur.textContent = "Écris une tâche avant de l'ajouter.";
    champTache.setAttribute("aria-invalid", "true");
    champTache.focus();
    return;
  }

  taches.push({ id: Date.now(), texte: texte, terminee: false });
  champTache.value = "";
  elErreur.textContent = "";
  champTache.removeAttribute("aria-invalid");
  sauvegarder();
  afficher();
  champTache.focus();
}

// ===== Événements =====
// L'événement "submit" se déclenche avec le bouton Ajouter ET avec la touche Entrée
formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();
  ajouterTache();
});

boutonToutes.addEventListener("click", function () {
  changerFiltre("toutes");
});
boutonActives.addEventListener("click", function () {
  changerFiltre("actives");
});
boutonTerminees.addEventListener("click", function () {
  changerFiltre("terminees");
});

// ===== Démarrage =====
charger();
afficher();
