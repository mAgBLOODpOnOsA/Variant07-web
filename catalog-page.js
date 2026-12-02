const catalog = [
  { 
    name: "Космические шахматы", 
    specs: "1 шт · 1200 рублей", 
    description: "Увлекательная игра для всей семьи", 
    img: "images/item4.png" 
  },
  { 
    name: "Ягодный чай", 
    specs: "300 мл · 150 рублей", 
    description: "Чай с ягодами и лёгким ароматом", 
    img: "images/item2.png" 
  },
  { 
    name: "Лимонный кекс", 
    specs: "120 г · 140 рублей", 
    description: "Мягкий десерт к любимому напитку", 
    img: "images/item3.png" 
  }
];

function filterByText(items, query) {
  const normalized = query.trim().toLowerCase();
  if (normalized === "") return items;
  return items.filter(item => item.name.toLowerCase().includes(normalized));
}

const catalogList = document.querySelector("#catalog-list");
const statusText = document.querySelector("#status");
const searchInput = document.querySelector("#search");

function renderCatalog(items) {
  catalogList.replaceChildren();
  
  for (const item of items) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h2");
    title.textContent = item.name;

    const image = document.createElement("img");
    image.src = item.img;
    image.alt = item.name;

    const specs = document.createElement("p");
    specs.textContent = item.specs;
    specs.className = "specs";

    const description = document.createElement("p");
    description.textContent = item.description;
    description.className = "description";

    card.append(title, image, specs, description);
    catalogList.append(card);
  }

  if (items.length === 0) {
    statusText.textContent = "Ничего не найдено";
  } else {
    statusText.textContent = "Показано: " + items.length + " из " + catalog.length;
  }
}

searchInput.addEventListener("input", function () {
  const currentQuery = searchInput.value;
  localStorage.setItem("catalog-search-v1", currentQuery);
  const found = filterByText(catalog, currentQuery);
  renderCatalog(found);
});

const savedQuery = localStorage.getItem("catalog-search-v1") || "";
searchInput.value = savedQuery;
renderCatalog(filterByText(catalog, savedQuery));