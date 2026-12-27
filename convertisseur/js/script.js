// ===== Facteurs de conversion =====
// Longueurs : valeur en mètres. Masses : valeur en kilogrammes.
const facteursLongueur = {
  mm: 0.001, cm: 0.01, m: 1, km: 1000,
  pouce: 0.0254, pied: 0.3048, mile: 1609.344
};
const facteursMasse = {
  mg: 0.000001, g: 0.001, kg: 1, tonne: 1000,
  livre: 0.45359237, once: 0.028349523125
};
const unitesTemperature = ["°C", "°F", "K"];

// ===== Éléments de la page =====
const formulaire = document.getElementById("formulaire-conversion");
const selectCategorie = document.getElementById("categorie");
const champValeur = document.getElementById("valeur");
const selectDepart = document.getElementById("unite-depart");
const selectArrivee = document.getElementById("unite-arrivee");
const boutonInverser = document.getElementById("bouton-inverser");
const elErreur = document.getElementById("erreur");
const elResultat = document.getElementById("resultat");

// ===== Fonctions =====

// Remplit une liste déroulante avec des unités
function remplirListe(liste, noms, valeurDefaut) {
  liste.innerHTML = "";
  for (let i = 0; i < noms.length; i++) {
    let option = document.createElement("option");
    option.value = noms[i];
    option.textContent = noms[i];
    liste.appendChild(option);
  }
  liste.value = valeurDefaut;
}

// Choisit les unités à afficher selon la catégorie
function remplirUnites() {
  let categorie = selectCategorie.value;
  let noms;
  let defautDepart;
  let defautArrivee;

  if (categorie === "longueur") {
    noms = Object.keys(facteursLongueur);
    defautDepart = "m";
    defautArrivee = "km";
  } else if (categorie === "masse") {
    noms = Object.keys(facteursMasse);
    defautDepart = "kg";
    defautArrivee = "g";
  } else {
    noms = unitesTemperature;
    defautDepart = "°C";
    defautArrivee = "°F";
  }

  remplirListe(selectDepart, noms, defautDepart);
  remplirListe(selectArrivee, noms, defautArrivee);
}

// La température n'a pas de simple facteur : on passe par le Celsius
function versCelsius(valeur, unite) {
  if (unite === "°F") {
    return (valeur - 32) * 5 / 9;
  }
  if (unite === "K") {
    return valeur - 273.15;
  }
  return valeur;
}

function depuisCelsius(celsius, unite) {
  if (unite === "°F") {
    return celsius * 9 / 5 + 32;
  }
  if (unite === "K") {
    return celsius + 273.15;
  }
  return celsius;
}

// Arrondit et rend le nombre lisible (1500 -> "1 500", 1.5 -> "1,5")
function formater(nombre) {
  return nombre.toLocaleString("fr-FR", { maximumSignificantDigits: 8 });
}

function afficherErreur(message) {
  elErreur.textContent = message;
  elResultat.textContent = "—";
  champValeur.setAttribute("aria-invalid", "true");
}

function convertir() {
  // On remplace la virgule par un point pour accepter 12,5
  let texte = champValeur.value.trim().replace(",", ".");

  if (texte === "") {
    afficherErreur("Saisis une valeur à convertir.");
    return;
  }

  let valeur = Number(texte);
  if (!isFinite(valeur)) {
    afficherErreur("La valeur doit être un nombre (exemple : 12,5).");
    return;
  }

  let categorie = selectCategorie.value;
  let de = selectDepart.value;
  let vers = selectArrivee.value;
  let resultat;

  if (categorie === "temperature") {
    let celsius = versCelsius(valeur, de);
    if (celsius < -273.15) {
      afficherErreur("Cette température est inférieure au zéro absolu (-273,15 °C).");
      return;
    }
    resultat = depuisCelsius(celsius, vers);
  } else {
    let facteurs = facteursMasse;
    if (categorie === "longueur") {
      facteurs = facteursLongueur;
    }
    resultat = valeur * facteurs[de] / facteurs[vers];
  }

  elErreur.textContent = "";
  champValeur.removeAttribute("aria-invalid");
  elResultat.textContent = formater(valeur) + " " + de + " = " + formater(resultat) + " " + vers;
}

// Échange l'unité de départ et l'unité d'arrivée
function inverserUnites() {
  let ancienneUnite = selectDepart.value;
  selectDepart.value = selectArrivee.value;
  selectArrivee.value = ancienneUnite;
  convertir();
}

// ===== Événements =====
selectCategorie.addEventListener("change", function () {
  remplirUnites();
  convertir();
});
champValeur.addEventListener("input", convertir);
selectDepart.addEventListener("change", convertir);
selectArrivee.addEventListener("change", convertir);
boutonInverser.addEventListener("click", inverserUnites);

// Empêche le rechargement de la page si on appuie sur Entrée
formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();
});

// ===== Démarrage =====
remplirUnites();
convertir();
