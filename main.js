let boutonTheme = document.getElementById("boutonTheme");

let cartes = document.querySelectorAll(".personnage, .district, .tome, .film, .liste-liens li");

// Au chargement de la page : si le mode clair était activé, on le remet
if (localStorage.getItem("modeClair") === "oui") {
  document.querySelector("body").classList.add("light");   // ⭐
  cartes.forEach(function (carte) {
    carte.classList.add("light");
  });
}

boutonTheme.addEventListener("click", function () {

  document.querySelector("body").classList.toggle("light");   // ⭐

  cartes.forEach(function (carte) {
    carte.classList.toggle("light");
  });

  if (localStorage.getItem("modeClair") === "oui") {
    localStorage.setItem("modeClair", "non");
  } else {
    localStorage.setItem("modeClair", "oui");
  }

});