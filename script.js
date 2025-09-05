const form = document.getElementById("productForm");
const tableBody = document.querySelector("#productTable tbody");
let products = [];
let editIndex = -1;

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const quantity = document.getElementById("quantity").value;
  const category = document.getElementById("category").value;

  const product = { name, price, quantity, category };

  if (editIndex === -1) {
    products.push(product);
  } else {
    products[editIndex] = product;
    editIndex = -1;
  }

  form.reset();
  renderTable();
});

function renderTable() {
  tableBody.innerHTML = "";
  products.forEach((p, i) => {
    tableBody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${p.name}</td>
        <td>$${p.price}</td>
        <td>${p.quantity}</td>
        <td>${p.category}</td>
        <td class="actions">
          <button class="edit" onclick="editProduct(${i})">Edit</button>
          <button class="delete" onclick="deleteProduct(${i})">Delete</button>
        </td>
      </tr>
    `;
  });
}

window.editProduct = function(i) {
  const p = products[i];
  document.getElementById("name").value = p.name;
  document.getElementById("price").value = p.price;
  document.getElementById("quantity").value = p.quantity;
  document.getElementById("category").value = p.category;
  editIndex = i;
};

window.deleteProduct = function(i) {
  products.splice(i, 1);
  renderTable();
};
