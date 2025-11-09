function calculer(event) {
  console.log("Effectuer un calcul");
  event.preventDefault(); // Empêcher le comportement par défaut du formulaire
  const firstNumber = document.getElementById("premierEntier");
  const valueOfFirstNumber = firstNumber.value;
  console.log(valueOfFirstNumber);

  const secondNumber = document.getElementById("deuxiemeEntier");
  const valueOsecondNumber = secondNumber.value;
  console.log(valueOsecondNumber);

  const operation = document.getElementById("operation");
  const selectedOperation = operation.value;
  let resultat = 0;
  if (selectedOperation == 1) {
    resultat = 1 * valueOfFirstNumber + 1 * valueOsecondNumber;
  } else if (selectedOperation == 2) {
    resultat = Number(valueOfFirstNumber) * Number(valueOsecondNumber);
  } else {
    resultat = Number(valueOfFirstNumber) % Number(valueOsecondNumber);
  }
  document.getElementById("result").innerHTML = resultat;
}
