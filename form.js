const form = document.querySelector("form");
const result = document.querySelector("#result");

const prices = {
  "item1": 1200,
  "item2": 150,
  "item3": 140
};

function getResult(quantityText, price, delivery) {
  const quantity = Number(quantityText);
  if (isNaN(quantity) || quantity < 1) {
    return "Укажите корректное количество (целое число больше 0)";
  }
  const total = (price * quantity) + delivery;
  return "Итого: " + total + " руб.";
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); 

  const quantityText = document.querySelector("#quantity").value;
  const select = document.querySelector("#item");
  const selectedValue = select.value;
  const itemName = select.options[select.selectedIndex].text;
  const currentPrice = prices[selectedValue] || 0;
  const message = getResult(quantityText, currentPrice, 0);

  result.textContent = itemName + ". " + message;
});