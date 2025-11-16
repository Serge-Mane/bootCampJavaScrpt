//fonction pour traiter la reponse
function handleResponse(response) {
  return response.json();
}

//fonction pour traiter les donnees
const handleData = (data) => {
  console.log(data);
};

function fetchUsers() {
  const resultat = fetch("https://jsonplaceholder.typicode.com/users") //faire une requete fetch
    .then((response) => handleResponse(response)) //traiter la reponse avec la fonction handleResponse
    .then((data) => handleData(data)); //traiter les donnees avec la fonction handleData
}
