function calculer() {
  const firstNumberInput = document.getElementById("firstNumber");
  const valueOffirstNumberInput = firstNumberInput.value;
  console.log(valueOffirstNumberInput);

  /**
   * Deux façons de recuperer la valeur d'un input en JavaScript
   * soit la premiere façon en en haut soit la deuxieme façon en bas
   */
  const secondNumberInput = document.getElementById("secondNumber").value;
  console.log(secondNumberInput);

  const resultat = 1 * valueOffirstNumberInput + 1 * secondNumberInput;
  console.log(resultat);

  /**
   * Afficher le resultat dans le paragraphe dont l'id est "result"
   * Particulièrement sur la page operations.html
   */
  document.getElementById("result").innerHTML = "Le resultat est : " + resultat;
}
