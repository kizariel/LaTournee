import { registre } from "./registreEnfants.js";

// recuperation de l'id selectionné en page 1
const idEnfantPage1 = Number(localStorage.getItem("idEnfant"));
let compteur = 0;

// ========VARIABLES======


const nomEnfant = document.querySelector("#nom-enfant");
const ageEnfant = document.querySelector("#age");
const adresseEnfant = document.querySelector("#adresse");
const pourcentageSagesse = document.querySelector("#pourcentage-sagesse");
const barreSagesse = document.querySelector("#barre-sagesse");
const photoEnfant = document.querySelector("#photo");
const recapSelection = document.querySelector("#recap-selection");
const lienContinuer = document.querySelector('a[href="/html/form.html"]');


// FONCTIONS

function majCarte(carte, sagesse) {
  const requis = Number(carte.dataset.requis);
  const ok = sagesse >= requis;

  const badge = carte.querySelector("p");
  badge.textContent = `${ok ? "Disponible" : "Indisponible"} • ${requis}% sagesse requis`;
  badge.classList.toggle("bg-succes/10", ok);
  badge.classList.toggle("text-succes", ok);
  badge.classList.toggle("bg-erreur/10", !ok);
  badge.classList.toggle("text-erreur", !ok);

  const bouton = carte.querySelector("button");
  bouton.disabled = !ok;
  bouton.textContent = ok ? "Sélectionner" : "🔒 Verrouillé";
  bouton.classList.toggle("opacity-50", !ok);
  bouton.classList.toggle("text-texte-secondaire", !ok);
  bouton.classList.toggle("border-bordure/20", !ok);
  bouton.classList.toggle("text-primaire", ok);
  bouton.classList.toggle("border-amber-500", ok);
  bouton.classList.toggle("cursor-pointer", ok);
  bouton.classList.toggle("hover:ring-4", ok);
  bouton.classList.toggle("hover:ring-amber-200", ok);
}

function afficher() {
  if (!idEnfantPage1) {
    window.location.href = "/html/main.html";
    return;
  }

  registre.forEach((objet) => {
    if (objet.id === idEnfantPage1) {
      nomEnfant.textContent = `${objet.prenom} ${objet.nom}`;
      ageEnfant.textContent = `${objet.age} ans`;
      adresseEnfant.textContent = objet.adresse;
      pourcentageSagesse.textContent = `${objet.sagesse} %`;
      barreSagesse.style.width = `${objet.sagesse}%`;
      recapSelection.textContent = ` 0 cadeau sélectionné •  ${objet.prenom} ${objet.nom} `;
      document.querySelectorAll(".carte-cadeau").forEach((carte) => {
        majCarte(carte, objet.sagesse);
      });

      if (objet.sagesse <= 30) {
        photoEnfant.textContent = "😈";
      } else if (objet.sagesse >= 70) {
        photoEnfant.textContent = "😇";
      } else {
        photoEnfant.textContent = "👶";
      }
    }
  });
}



document.querySelectorAll(".carte-cadeau button").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const choisi = bouton.getAttribute("aria-pressed") !== "true";
    bouton.setAttribute("aria-pressed", choisi);
    bouton.textContent = choisi ? "✓ Sélectionné" : "Sélectionner";
    bouton.classList.toggle("bg-primaire", choisi);
    bouton.classList.toggle("text-white", choisi);
    bouton.classList.toggle("bg-fond", !choisi);
    bouton.classList.toggle("text-primaire", !choisi);

    compteur += choisi ? 1 : -1;
    recapSelection.textContent = `${compteur} cadeau(x) sélectionné(s) • ${nomEnfant.textContent}`;
  });
});


lienContinuer.addEventListener("click", () => {
  const boutons = document.querySelectorAll('.carte-cadeau button[aria-pressed="true"]');
  const cadeaux = [...boutons].map(
    (bouton) => bouton.closest("article").querySelector("h2").textContent
  );
  const demande = { idEnfant: idEnfantPage1, cadeaux };
  localStorage.setItem("demande", JSON.stringify(demande));
});

// TEST

afficher();
