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