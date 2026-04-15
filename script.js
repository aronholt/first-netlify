async function getUsers() {
  const res = await fetch("https://first-aiven-test-fj1d.onrender.com/users");
  const data = await res.json();
  console.log(data);
  const container = document.querySelector(".container");
  container.innerHTML = "";
  data.forEach((user) => {
    container.innerHTML += `<h3>${user.name}</h3>`;
  });
}
getUsers();

document.querySelector;
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const res = await fetch("https://first-aiven-test-fj1d.onrender.com/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });
  const data = await res.json();
});
