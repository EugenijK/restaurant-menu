const MENU = [
  // SUSHI
  {
    category: "Sushi",
    name: "Avocado Roll",
    desc: "Авокадо, огурец, кунжут, нори, рис",
    price: "29 zł",
    tags: ["Vegan", "Best seller"],
    image: "images/avocado-roll.jpg"
  },
  {
    category: "Sushi",
    name: "Tofu Nigiri",
    desc: "Маринованный тофу, рис, нори",
    price: "24 zł",
    tags: ["Vegan"],
    image: "images/tofu-nigiri.jpg"
  },

  // RAMEN
  {
    category: "Ramen",
    name: "Miso Ramen",
    desc: "Мисо-бульон, тофу, грибы, кукуруза, нори",
    price: "45 zł",
    tags: ["Vegan", "Hot"],
    image: "images/miso-ramen.jpg"
  },
  {
    category: "Ramen",
    name: "Spicy TanTan",
    desc: "Острый бульон, соевый фарш, зелёный лук, кунжут",
    price: "48 zł",
    tags: ["Vegan", "Spicy"],
    image: "images/tantan-ramen.jpg"
  },

  // DRINKS
  {
    category: "Drinks",
    name: "Matcha Lemonade",
    desc: "Матча, лимон, лёд",
    price: "18 zł",
    tags: ["Cold"],
    image: "images/matcha-lemonade.jpg"
  },
];

const tabsEl = document.getElementById("tabs");
const gridEl = document.getElementById("grid");

document.getElementById("year").textContent = new Date().getFullYear();

const categories = ["All", ...new Set(MENU.map(i => i.category))];

let active = "All";

function renderTabs() {
  tabsEl.innerHTML = "";
  categories.forEach(c => {
    const b = document.createElement("button");
    b.className = "tab" + (c === active ? " active" : "");
    b.textContent = c;
    b.onclick = () => { active = c; renderTabs(); renderGrid(); };
    tabsEl.appendChild(b);
  });
}

function renderGrid() {
  const items = active === "All" ? MENU : MENU.filter(i => i.category === active);
  gridEl.innerHTML = items.map(i => `
    <article class="card">
      <img src="${i.image}" alt="${i.name}" loading="lazy" />
      <div class="body">
        <div class="name">
          <div>${i.name}</div>
          <div class="price">${i.price}</div>
        </div>
        <p class="desc">${i.desc}</p>
        <div class="badges">
          ${(i.tags || []).map(t => `<span class="badge">${t}</span>`).join("")}
        </div>
      </div>
    </article>
  `).join("");
}

renderTabs();
renderGrid();