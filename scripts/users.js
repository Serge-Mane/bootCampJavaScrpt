let users = [];
function handleResponse(response) {
  return response.json();
}

const handleData = (data) => {
  users = data;
  displayTable(data);
};

//Quand on clique sur table on execute la fonction displayTable
const displayTable = () => {
  let tableLines = "";
  // DEPRECATED
  for (let index = 0; index < users.length; index++) {
    const user = users[index];
    const tableLine = `
          <tr>
              <td>${user.name}</td>
              <td>${user.phone}</td>
              <td>${user.email}</td>
          </tr>
      `;
    tableLines = tableLines + tableLine;
  }
  console.log("====================================");
  console.log(users);
  console.log("====================================");

  //Recommander mais c'est la meme chose avec le for en haut
  const usersAsTable = users.map(
    ({ name, phone, email, address: { street } }) =>
      `
          <tr>
              <td>${name}</td>
              <td>${phone}</td>
              <td>${email}</td>
              <td>${street}</td>
          </tr>
      `
  );

  const usersGrid = document.getElementById("users-grid");
  usersGrid.classList.remove("grid"); // supprimer la grille
  usersGrid.classList.add("d-none"); //rendre l'element grid invisible pour afficher la table

  const table = document.getElementById("users-table");
  table.classList.remove("d-none"); //rendre la table visible
  table.classList.add("table");
  document.getElementById("users-body").innerHTML = usersAsTable.join("");
};

//Quand on clique sur grille on execute la fonction displayGrid ici aussi ya deux methodes
const displayGrid = () => {
  let cells = "";
  users.forEach((user) => {
    const cell = `
    <div class="col">
            <div class="card">
                <div class="card-body">
                <h3>${user.name}</h3>
                <p>${user.phone}</p>
                <p>${user.email}</p>
            </div></div>
            </div>
        `;
    cells = cells + cell;
  });
  const usersAsCells = users.map(
    (user) =>
      `
          <div class="col">
            <div class="card">
                <div class="card-body">
                <h3>${user.name}</h3>
                <p>${user.phone}</p>
                <p>${user.email}</p>
                <p>${user.address.street}</p>
            </div></div>
            </div>
      `
  );

  const usersTable = document.getElementById("users-table");
  usersTable.classList.remove("d-block"); //suprimer le block
  usersTable.classList.add("d-none");

  const usersGrid = document.getElementById("users-grid");
  usersGrid.classList.remove("d-none");
  usersGrid.classList.add("row"); //ajuter une ligne
  usersGrid.classList.add("g-4"); //Espacement entre les grilles
  usersGrid.classList.add("row-cols-2"); //ligne de deux colonnes
  usersGrid.innerHTML = usersAsCells.join("");
};

const search = () => {
  const searchInput = document.getElementById("search");
  const filterCriteria = searchInput.value;
  const usersAsCells = users
    .filter(
      ({ name }) =>
        name.toLowerCase().indexOf(filterCriteria.toLowerCase()) > -1
    )
    .map(
      (user) =>
        `
            <div class="col">
              <div class="card">
                  <div class="card-body">
                  <h3>${user.name}</h3>
                  <p>${user.phone}</p>
                  <p>${user.email}</p>
              </div></div>
              </div>
        `
    );

  const usersTable = document.getElementById("users-table");
  usersTable.classList.remove("d-block");
  usersTable.classList.add("d-none");

  const usersGrid = document.getElementById("users-grid");
  usersGrid.classList.remove("d-none");
  usersGrid.classList.add("row");
  usersGrid.classList.add("g-4");
  usersGrid.classList.add("row-cols-2");
  usersGrid.innerHTML = usersAsCells.join("");
};

function fetchUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => handleResponse(response))
    .then((data) => handleData(data));
}
