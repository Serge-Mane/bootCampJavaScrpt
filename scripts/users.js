function fetchUsers() {
  const resultat = fetch("https://jsonplaceholder.typicode.com/users") //C'est faire une requete HTTP
    //On attend la reponse de la requete HTTP
    .then(function (response) {
      return response.json(); //On transforme la reponse en JSON
    })
    //On recupere les donnees JSON
    .then(function (data) {
      console.log(data); //On affiche les donnees dans la console
      return data; //On retourne les donnees
    });
}
