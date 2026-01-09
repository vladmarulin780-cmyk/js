let prices = [100, 500, 250, 750, 300];

const pricesList = document.getElementById('pricesList');
const sortAscBtn = document.getElementById('sortAscBtn');
const sortDescBtn = document.getElementById('sortDescBtn');

function renderPrices() {
  pricesList.innerHTML = '';

  prices.forEach((price) => {
    const li = document.createElement('li');
    li.textContent = price + ' руб.';
    pricesList.appendChild(li);
  });
}

function sortAsc() {
  prices.sort((a, b) => a - b);
  renderPrices();
}

function sortDesc() {
  prices.sort((a, b) => b - a);
  renderPrices();
}

sortAscBtn.addEventListener('click', sortAsc);
sortDescBtn.addEventListener('click', sortDesc);

renderPrices();
