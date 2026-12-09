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

//elementCliquer.style.backgroundColor = "red";
elementCliquer.classList.toggle("allume");
}

commandes.forEach((commande) => {
commande.addEventListener("click", allumerCommande);
});

// Exercice 4 — Allumer uniquement la navigation.

const boutton = document.querySelector("#liaison")
console.log("boutton")


function allumerLiaison() {
console.log("clické");

const bouttonList = document.querySelectorAll(".liaison-sol")
console.log(bouttonList)

//boucle for
bouttonList.forEach((boutton) => {
console.log(boutton);
//toggle ajoute une class (class allumer)
boutton.classList.toggle("allume");
});
}
boutton.addEventListener("click", allumerLiaison)

//tout activer

const bouttonCommande = document.querySelector("#navigation")
console.log("boutton")


function allumerCommande() {
console.log("tu a clické");

const commandeList = document.querySelectorAll(".commande")
console.log(commandeList)

//boucle for
commandeList.forEach((bouttonCommande) => {
console.log(bouttonCommande);
//toggle ajoute une class (class allumer)
bouttonCommande.classList.toggle("allume");
});
}
bouttonCommande.addEventListener("click", allumerCommande)

// Exercice 5 — Allumer uniquement la propulsion.

const allumerPropulsion = document.querySelector("#propulsion")
console.log(allumerPropulsion);

function demarrerPropulsion() {
   console.log("ca va le propulser")

   const buttonList = document.querySelectorAll(".commande");
   console.log(buttonList)

   buttonList.forEach((boutton) => {
      const label = boutton.getAttribute("aria-label");

      if (label == "Réservoir" || label == "Moteur" || label == "Pompes") {
         boutton.classList.toggle("allume");
      }
   });


}

allumerPropulsion.addEventListener("click", demarrerPropulsion)


// Exercice 6 — Déclencher le décollage.

// Exercice 7 — Réinitialiser le cockpit.

// Exercice 8 — Activer uniquement Radio et Radar.
