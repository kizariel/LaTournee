const listecadeaux = document.getElementById("liste-cadeaux")
const message = document.getElementById("message")
const formulaire = document.getElementById("formulaire")
const annuler = document.querySelector("#annuler")
const nom = document.querySelector("#nom")
const message2 = document.querySelector("#message2")
const email = document.querySelector("#email")
const message3 = document.querySelector("#message3")
const retour = document.querySelector("#retour")
const cadeaux = Array.from(
    document.querySelectorAll('[name="cadeaux"]')
);
cadeaux.forEach(cadeau =>{
cadeau.addEventListener("change", ()=> {
const casescoches = [...cadeaux].filter(c => c.checked);

const nvtableaucadeaux = casescoches.map(ca => ca.value);

listecadeaux.innerHTML = nvtableaucadeaux
})
})

annuler.addEventListener("click", ()=> {
    listecadeaux.innerHTML = ""
    cadeaux.forEach(cadeau => {
        cadeau.checked = false;
    cadeau.classList.remove(
        "bg-red-50",
        "border-red-600",
        "ring-2",
        "ring-red-200"
    );

    cadeau.classList.add("bg-white", "border-gray-200");
})
})
nom.addEventListener("input", () => {
    if (/\d/.test(nom.value)) {
        message2.textContent = "Vous n'avez pas le droit de mettre des nombres";
        nom.value = nom.value.replace(/\d/g, "");
    } else if (nom.value.length > 40){
        message2.textContent = "vous n avez le droit que a 40 caracteres";
        nom.value = nom.value.slice(0, 40);
    }
    else{
       message2.innerHTML=""
    }
 body.append(message2);
});
email.addEventListener("submit", (event) => {
  event.preventDefault()
    const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!formatEmail.test(email.value)) {
        message3.textContent = "Veuillez entrer une adresse mail valide";
    }else if(!email.value.includes(".com") || !email.value.includes("@")){
        message3.textContent="l adresse mail doit contenir .com et @"
    }
    else {
        message3.textContent = "";
    }
body.append(message3)
});
retour.addEventListener("click", () => {
    formulaire.reset()
})
