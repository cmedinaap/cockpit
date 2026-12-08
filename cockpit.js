// Mission décollage — ton fichier JavaScript.
// Avant chaque exercice, remplis le tableau du TP.
// Enregistre, recharge la page et vérifie ton résultat.

// Exercice 1 — Mettre le contact.
const buttonContact = document.querySelector(".contact");
const contactLibelle = document.querySelector(".contact libelle");

function allumerPastille() {
   console.log("j'ai ete cliquer");
   const pastille = document.querySelector('.pastille');
   pastille.style.backgroundColor = "green";

   pastille.classList.toggle("contactLibelle");
   contactLibelle.textContent = "contact etabli"

}

buttonContact.addEventListener("click", allumerPastille)
// Exercice 2 — Afficher « Contact établi ».



// Exercice 3 — Installer un écouteur sur chaque commande.

const commandes = document.querySelectorAll(".commande");

function allumerCommande(event)  {
console.log("clickéé")
const elementCliquer = event.currentTarget;

elementCliquer.style.backgroundColor = "red";
}

commandes.forEach((commande) => {
commande.addEventListener("click", allumerCommande);
});

// Exercice 4 — Allumer uniquement la navigation.

// Exercice 5 — Allumer uniquement la propulsion.

// Exercice 6 — Déclencher le décollage.

// Exercice 7 — Réinitialiser le cockpit.

// Exercice 8 — Activer uniquement Radio et Radar.
