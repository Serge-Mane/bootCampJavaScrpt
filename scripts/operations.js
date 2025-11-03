//Lire le contenu des balises h1
const CONTENT_OF_H1_TAGS = document.getElementsByTagName("h1");

//Afficher le contenu des balises h1 dans la console
console.log(CONTENT_OF_H1_TAGS);

//Contemu de la premiere balise h1
const FIRST_H1 = CONTENT_OF_H1_TAGS[0];
console.log(FIRST_H1.innerHTML);

//Libelle du bouton
const BUTTON = document.getElementById("Calculer");
console.log(BUTTON.innerText);
