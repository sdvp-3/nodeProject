const inputEl = document.getElementById("input-el");
const btn = document.getElementById("add-btn");
const renderOut = document.getElementById("render");
async function getDataandRender() {
  const name = inputEl.value.trim();
  const res = await fetch(
    `http://localhost:8000/api?name=${encodeURIComponent(name)}`
  );

  const data = await res.json();

  const result = data
    .map((item) => `
      <img src="${item.image}"
           alt="${item.name}"
           onerror="this.src='https://picsum.photos/800/600'" />
    `)
    .join("");

  renderOut.innerHTML = result;
}
btn.addEventListener("click", getDataandRender);
