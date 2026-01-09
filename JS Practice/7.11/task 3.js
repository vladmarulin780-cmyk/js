let products = ['Яблоко', 'Арбуз', 'Банан', 'Молоко'];

products.sort((a, b) => (a > b ? 1 : -1));

const productsList = document.getElementById('productsList');
const addProductBtn = document.getElementById('addProductBtn');

function renderProducts() {
  productsList.innerHTML = '';

  products.forEach(name => {
    const li = document.createElement('li');
    li.textContent = name;
    productsList.appendChild(li);
  });
}

addProductBtn.addEventListener('click', () => {
  const title = prompt('Введите название товара');

  if (!title || title.trim() === '') {
    alert('Название товара не введено!');
    return;
  }

  products.push(title.trim());
  products.sort((a, b) => (a > b ? 1 : -1));
  renderProducts();
});

renderProducts();
