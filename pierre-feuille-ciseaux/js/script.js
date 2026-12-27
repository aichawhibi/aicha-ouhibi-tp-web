// ===== Variables du jeu =====
let scoreJoueur = 0;
let scoreOrdi = 0;
let manche = 0;
let finPartie = false;

const choixPossibles = ["pierre", "feuille", "ciseaux"];
const SCORE_POUR_GAGNER = 5;

// ===== Éléments de la page =====
const boutonPierre = document.getElementById("bouton-pierre");
const boutonFeuille = document.getElementById("bouton-feuille");
const boutonCiseaux = document.getElementById("bouton-ciseaux");
const boutonRejouer = document.getElementById("bouton-rejouer");
const elScoreJoueur = document.getElementById("score-joueur");
const elScoreOrdi = document.getElementById("score-ordi");
const elManche = document.getElementById("numero-manche");
const elChoixJoueur = document.getElementById("choix-joueur");
const elChoixOrdi = document.getElementById("choix-ordi");
const elNomJoueur = document.getElementById("nom-joueur");
const elNomOrdi = document.getElementById("nom-ordi");
const carteJoueur = document.getElementById("carte-joueur");
const carteOrdi = document.getElementById("carte-ordi");
const elMessage = document.getElementById("message");
const historique = document.getElementById("liste-historique");
const historiqueVide = document.getElementById("historique-vide");

// ===== Fonctions =====

// L'ordinateur choisit un nombre au hasard : 0, 1 ou 2
function choixOrdinateur() {
  let nombre = Math.floor(Math.random() * 3);
  return choixPossibles[nombre];
}

// Donne le résultat du point de vue du joueur
function calculerResultat(joueur, ordi) {
  if (joueur === ordi) {
    return "egalite";
  }
  if ((joueur === "pierre" && ordi === "ciseaux") ||
      (joueur === "feuille" && ordi === "pierre") ||
      (joueur === "ciseaux" && ordi === "feuille")) {
    return "gagne";
  }
  return "perdu";
}

// Symbole affiché pour chaque choix
function symbole(choix) {
  if (choix === "pierre") {
    return "✊";
  }
  if (choix === "feuille") {
    return "✋";
  }
  return "✌️";
}

// Met la première lettre en majuscule (pierre -> Pierre)
function majuscule(mot) {
  return mot.charAt(0).toUpperCase() + mot.slice(1);
}

// Active une animation CSS en ajoutant une classe, puis la retire
function animer(element, classe) {
  element.classList.add(classe);
  setTimeout(function () {
    element.classList.remove(classe);
  }, 500);
}

function activerBoutons(etat) {
  boutonPierre.disabled = !etat;
  boutonFeuille.disabled = !etat;
  boutonCiseaux.disabled = !etat;
}

function afficherMessage(texte, classe) {
  elMessage.textContent = texte;
  elMessage.className = "message " + classe;
  animer(elMessage, "apparait");
}

// Ajoute une ligne en haut de l'historique
function ajouterHistorique(joueur, ordi, resultat) {
  let texteResultat = "Égalité";
  if (resultat === "gagne") {
    texteResultat = "Gagné";
  } else if (resultat === "perdu") {
    texteResultat = "Perdu";
  }

  let ligne = document.createElement("li");
  ligne.textContent = "Manche " + manche + " : " + symbole(joueur) + " contre " +
                      symbole(ordi) + " → " + texteResultat;
  ligne.className = resultat;
  historique.insertBefore(ligne, historique.firstChild);
  historiqueVide.textContent = "";
}

// Fonction appelée à chaque clic sur pierre, feuille ou ciseaux
function jouer(choixJoueur) {
  if (finPartie) {
    return;
  }

  let choixOrdi = choixOrdinateur();
  let resultat = calculerResultat(choixJoueur, choixOrdi);
  manche++;

  // Mise à jour des scores
  if (resultat === "gagne") {
    scoreJoueur++;
    animer(elScoreJoueur, "rebond");
  } else if (resultat === "perdu") {
    scoreOrdi++;
    animer(elScoreOrdi, "rebond");
  }
  elScoreJoueur.textContent = scoreJoueur;
  elScoreOrdi.textContent = scoreOrdi;
  elManche.textContent = manche;

  // Affichage des choix
  elChoixJoueur.textContent = symbole(choixJoueur);
  elChoixOrdi.textContent = symbole(choixOrdi);
  elNomJoueur.textContent = majuscule(choixJoueur);
  elNomOrdi.textContent = majuscule(choixOrdi);
  animer(carteJoueur, "secoue");
  animer(carteOrdi, "secoue");

  ajouterHistorique(choixJoueur, choixOrdi, resultat);

  // Fin de partie : le premier à 5 points gagne
  if (scoreJoueur === SCORE_POUR_GAGNER) {
    finPartie = true;
    activerBoutons(false);
    boutonRejouer.classList.add("mis-en-avant");
    boutonRejouer.textContent = "Rejouer";
    afficherMessage("Bravo, tu gagnes la partie " + scoreJoueur + " à " + scoreOrdi + " !", "gagne fin");
    return;
  }
  if (scoreOrdi === SCORE_POUR_GAGNER) {
    finPartie = true;
    activerBoutons(false);
    boutonRejouer.classList.add("mis-en-avant");
    boutonRejouer.textContent = "Rejouer";
    afficherMessage("L'ordinateur gagne la partie " + scoreOrdi + " à " + scoreJoueur + ".", "perdu fin");
    return;
  }

  // Message de la manche
  if (resultat === "gagne") {
    afficherMessage("Tu gagnes la manche !", "gagne");
  } else if (resultat === "perdu") {
    afficherMessage("L'ordinateur gagne la manche.", "perdu");
  } else {
    afficherMessage("Égalité, vous avez choisi la même chose.", "egalite");
  }
}

// Remet tout à zéro
function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  manche = 0;
  finPartie = false;

  elScoreJoueur.textContent = 0;
  elScoreOrdi.textContent = 0;
  elManche.textContent = 0;
  elChoixJoueur.textContent = "?";
  elChoixOrdi.textContent = "?";
  elNomJoueur.textContent = "Ton choix";
  elNomOrdi.textContent = "Choix de l'ordinateur";

  historique.innerHTML = "";
  historiqueVide.textContent = "Aucune manche jouée pour le moment.";

  boutonRejouer.classList.remove("mis-en-avant");
  boutonRejouer.textContent = "Réinitialiser la partie";
  activerBoutons(true);
  afficherMessage("Choisis pierre, feuille ou ciseaux pour commencer.", "");
}

// ===== Événements =====
boutonPierre.addEventListener("click", function () {
  jouer("pierre");
});
boutonFeuille.addEventListener("click", function () {
  jouer("feuille");
});
boutonCiseaux.addEventListener("click", function () {
  jouer("ciseaux");
});
boutonRejouer.addEventListener("click", reinitialiser);
