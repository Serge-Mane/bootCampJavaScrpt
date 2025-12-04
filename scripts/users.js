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
  const usersAsTable = users.map(
    //Destructuration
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
  //Pour afficher sur la page web
  document.getElementById("users-body").innerHTML = usersAsTable.join("");
};

/**
 * /Quand on clique sur grille on execute la fonction displayGrid ici aussi ya deux methodes
 *
 */
const displayGrid = () => {
  const usersAsCells = users.map(
    //Pas destructuration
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
  /**
   * Pour afficher sur la page web les deux sont valables
   */
  usersGrid.innerHTML = usersAsCells.join("");
  //document.getElementById("users-grid").innerHTML = usersAsCells.join("");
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
