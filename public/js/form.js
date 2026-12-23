import { registre } from "./registreEnfants"
const retour = document.querySelector("#retour")
const listecadeaux = document.querySelector("#liste-cadeaux")
const nm = document.querySelector("#nom")

retour.addEventListener("click", () => {
    formulaire.reset()
})
const cade = [
  { nom: "un voyage sur la lune", emoji: "🚀" },
  { nom: "une orange", emoji: "🍊" },
  { nom: "un train en bois traditionnel", emoji: "🚂"},
  { nom: "une boite d allumettes vide", emoji: "📦 "},
  { nom: "boite de briques de construction", emoji: "🧱" },
  { nom: "telescope de petit astronome", emoji: "🔭" }
];

const demande = JSON.parse(localStorage.getItem("demande"));

if (demande){
listecadeaux.innerHTML=""
demande.cadeaux.forEach((cadeau)=> {
const cadeauTrouve = cade.find(element =>
        element.nom.toLowerCase().trim() === cadeau.toLowerCase().trim
    );
const article = document.createElement("article")
 article.classList.add(
            "bg-white",
            "rounded-2xl",
            "shadow-md",
            "border",
            "border-amber-200",
            "p-4",
            "flex",
            "flex-col",
            "items-center",
            "gap-3"
        );
const image = document.createElement("span")
image.textContent = cadeauTrouve ? cadeauTrouve.emoji: "🎁";
image.classList.add(
            "text-5xl"
        );
const h3 = document.createElement("h3")
h3.textContent= cadeau
h3.classList.add(
            "font-bold",
            "text-green-950",
            "text-center"
        );
const bulle = document.createElement("div")
bulle.textContent = "✓ Choisi";
        bulle.classList.add(
            "bg-green-100",
            "text-green-800",
            "border",
            "border-green-300",
            "rounded-full",
            "px-4",
            "py-2",
            "text-sm",
            "font-bold"
        );
 article.append(image, h3, bulle);
listecadeaux.appendChild(article);
    })
}else{
listecadeaux.textContent ="Aucun cadeau sélectionné. Retourne au catalogue pour choisir tes cadeaux."
}


const enfantTrouve = registre.find(
    b => b.id === demande.idEnfant
);

if (enfantTrouve) {
    nm.value = `${enfantTrouve.prenom} ${enfantTrouve.nom}`;
} else {
    nm.value = "";
}
