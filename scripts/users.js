//fonction pour traiter la reponse
function handleResponse(response) {
  return response.json();
}

//fonction pour traiter les donnees
const handleData = (data) => {
  let tableLines = ""
  for (let index = 0; index < data.length; index++) {
    const user = data[index];
    const tableLine = `<tr>
       <td>${user.name}</td>
        <td>${user.phone}</td>
        <td>${user.email}</td>
    </tr>`;
    tableLines = tableLines + tableLine
  }
  document.getElementById("users-table-body").innerHTML = tableLines
};

function fetchUsers() {
  const resultat = fetch("https://jsonplaceholder.typicode.com/users") //faire une requete fetch
    .then((response) => handleResponse(response)) //traiter la reponse avec la fonction handleResponse
    .then((data) => handleData(data)); //traiter les donnees avec la fonction handleData
}
