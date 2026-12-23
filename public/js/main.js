import { registre } from "./registreEnfants.js";

const champRecherche = document.querySelector("#recherche-enfant");
const listeResultats = document.querySelector("#resultats-enfants");
const message = document.querySelector("#message-recherche");
const boutonValider = document.querySelector("#valider-enfant");

let idChoisi = null;

function afficherResultats() {
    const texte = champRecherche.value.trim().toLowerCase();
    listeResultats.innerHTML = "";
    idChoisi = null;
    message.textContent = "";

    if (!texte) return;

    const trouves = registre.filter((enfant) => {
        const nomComplet = `${enfant.prenom} ${enfant.nom}`.toLowerCase();
        return nomComplet.includes(texte);
    });

    if (trouves.length === 0) {
        message.textContent = "Aucun enfant trouvé.";
        return;
    }

    trouves.forEach((enfant) => {
        const ligne = document.createElement("li");
        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.className = "w-full rounded-md border border-bordure px-3 py-2 text-left";
        bouton.textContent = `${enfant.prenom} ${enfant.nom}`;

        bouton.addEventListener("click", () => {
            idChoisi = enfant.id;
            message.textContent = `Enfant choisi : ${enfant.prenom} ${enfant.nom}`;
        });

        ligne.append(bouton);
        listeResultats.append(ligne);
    });
}

champRecherche.addEventListener("input", afficherResultats);

boutonValider.addEventListener("click", () => {
    if (!idChoisi) {
        message.textContent = "Choisis un enfant avant de valider.";
        return;
    }

    localStorage.setItem("idEnfant", String(idChoisi));
    window.location.href = "/html/list.html";
});

// ----- État de la tournée -----
// Choisit le message selon la date
function messageTournee(date) {
    const mois = date.getMonth() + 1; // getMonth() commence à 0
    const jour = date.getDate();

    if (mois === 11) return "📬 Réception du courrier en cours";
    if (mois === 12) {
        if (jour <= 15) return "🔨 Fabrication des cadeaux";
        if (jour <= 20) return "🎁 Emballage des cadeaux";
        if (jour <= 23) return "🛷 Chargement du traîneau";
        if (jour === 24) return "🦌 Tournée ! Décollage à 20h00";
        if (jour === 25) return "🎄 Livraison effectuée ! Profitez bien de vos cadeaux";
    }
    // Du 26 décembre au 31 octobre
    return "💤 Atelier fermé. Nous traiterons votre demande à partir du 1er novembre";
}

// Pour tester : ajouter ?date=2026-12-25 à la fin de l'adresse
const dateTest = new URLSearchParams(window.location.search).get("date");
const date = dateTest ? new Date(dateTest + "T12:00") : new Date();

document.querySelector("#etat-tournee").textContent = messageTournee(date);
