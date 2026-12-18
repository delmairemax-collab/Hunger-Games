let boutonTheme = document.getElementById("boutonTheme");

let cartes = document.querySelectorAll(".personnage, .district, .tome, .film, .liste-liens li");

if (localStorage.getItem("modeClair") === "oui") {
  document.querySelector("body").classList.add("light");
  cartes.forEach(function (carte) {
    carte.classList.add("light");
  });
  boutonTheme.innerHTML = "Mode sombre";   
}

boutonTheme.addEventListener("click", function () {

  document.querySelector("body").classList.toggle("light");

  cartes.forEach(function (carte) {
    carte.classList.toggle("light");
  });

  if (localStorage.getItem("modeClair") === "oui") {
    localStorage.setItem("modeClair", "non");
    boutonTheme.innerHTML = "Mode clair";   
  } else {
    localStorage.setItem("modeClair", "oui");
    boutonTheme.innerHTML = "Mode sombre";   
  }
});

let boutonBurger = document.getElementById("boutonBurger");
let menuLateral = document.getElementById("menuLateral");

boutonBurger.addEventListener("click", function () {
  menuLateral.classList.toggle("ouvert");
});