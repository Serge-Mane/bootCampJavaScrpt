function calculer(event) {
  console.log("Effectuer un calcul");
  event.preventDefault(); // Empêcher le comportement par défaut du formulaire
  const firstNumber = document.getElementById("premierEntier");
  const valueOfFirstNumber = firstNumber.value;
  console.log(valueOfFirstNumber);

  const secondNumber = document.getElementById("deuxiemeEntier");
  const valueOsecondNumber = secondNumber.value;
  console.log(valueOsecondNumber);

  const fulname = document.getElementById("fullname");
  const valueOffulname = fulname.value;
  console.log(valueOffulname);

  // Les initiales d'un nom
  const firstNameAndLastName = valueOffulname.split(" ");
  console.log("Les initiales sont : " + firstNameAndLastName);
  const initials = `${firstNameAndLastName[0][0]}${firstNameAndLastName[1][0]}`;

  // La longueur d'une chaine de caractere
  const longueurName = valueOffulname.length;
  console.log("La longueur du nom complet est : " + longueurName);

  const operation = document.getElementById("operation");
  const selectedOperation = operation.value;

  let resultat = 0;

  if (Number(selectedOperation) === 1) {
    resultat = 1 * valueOfFirstNumber + 1 * valueOsecondNumber;
  } else if (Number(selectedOperation) === 2) {
    resultat = Number(valueOfFirstNumber) * Number(valueOsecondNumber);
  } else {
    resultat = Number(valueOfFirstNumber) % Number(valueOsecondNumber);
  }
  document.getElementById("result").innerHTML =
    //valueOffulname + " Le resultat de est : " + resultat;
    //ou celui du bas car c'est la meme chose
    `Bonjour ${initials.toUpperCase()} Le resultat de est : ${resultat}`;
}
