const btn = document.querySelector(".btn");
const box = document.querySelector(".box");
const dlt = document.querySelector(".dlt");
const url = "https://jsonplaceholder.typicode.com/users"

const render = (data = JSON.parse(localStorage.getItem("users")) || []) => {
  box.innerHTML = data
    .map(
      (item) => `
      <div class="card">
        <h1>${item.name}</h1>
        <p><strong>Username:</strong> ${item.username}</p>
        <p><strong>Email:</strong> ${item.email}</p>
        <p><strong>City:</strong> ${item.address.city}</p>
        <p><strong>Company:</strong> ${item.company.name}</p>
        <button class="dlt",onclick="deleteUser(${item.id})">Delete</button>
      </div> 
      `
    )
    .join("");
};

render();


btn.addEventListener("click", () => {
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      localStorage.setItem("users", JSON.stringify(data));
      render(data);
    })
    .catch((err) => console.error("Xatolik:", err));
});


dlt.addEventListener("click", () => {
  localStorage.removeItem("users");
  render([]);
});

function deleteUser(id) {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const newUsers = users.filter((u) => u.id !== id);
  localStorage.setItem("users", JSON.stringify(newUsers));
  render(newUsers);
}
