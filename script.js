// Put the shop's WhatsApp number here, with country code and no "+" or leading 0
const PHONE = "923000000000";

const products = [
  { name: "Floral Lawn 3-Piece", type: "lawn", price: 3200, color: "#c4567a" },
  { name: "Printed Lawn 2-Piece", type: "lawn", price: 2400, color: "#3f8f86" },
  { name: "Classic Khaddar Suit", type: "khaddar", price: 3800, color: "#8a5a3b" },
  { name: "Winter Khaddar Shawl Set", type: "khaddar", price: 4500, color: "#4b4f7a" },
  { name: "Embroidered Chiffon", type: "party", price: 7500, color: "#7a2e62" },
  { name: "Festive Silk Suit", type: "party", price: 8900, color: "#b8862b" }
];

const link = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const grid = document.getElementById("products");

function show(filter) {
  grid.innerHTML = products
    .filter(p => filter === "all" || p.type === filter)
    .map(p => `
      <article class="card">
        <div class="swatch" style="--c:${p.color}"></div>
        <div class="info">
          <h3>${p.name}</h3>
          <p class="price">Rs. ${p.price.toLocaleString("en-PK")}</p>
          <a class="btn" target="_blank" rel="noopener"
             href="${link("I want to order: " + p.name)}">Order on WhatsApp</a>
        </div>
      </article>`)
    .join("");
}

document.querySelectorAll(".filters button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filters .active").classList.remove("active");
    button.classList.add("active");
    show(button.dataset.filter);
  });
});

document.getElementById("chat").href = link("Hello, I have a question.");
show("all");
