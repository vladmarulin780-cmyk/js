const form = document.getElementById('productForm');
const nameInput = document.getElementById('productName');
const weightInput = document.getElementById('productWeight');
const distanceInput = document.getElementById('productDistance');
const tbody = document.getElementById('productsBody');

const nameError = document.getElementById('nameError');
const weightError = document.getElementById('weightError');
const distanceError = document.getElementById('distanceError');

function calcDeliveryCost(weight, distance) {
  return (weight * distance) / 10;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  nameError.textContent = '';
  weightError.textContent = '';
  distanceError.textContent = '';

  const name = nameInput.value.trim();
  const weight = Number(weightInput.value);
  const distance = Number(distanceInput.value);

  let isValid = true;

  if (!name) {
    nameError.textContent = 'Введите название товара';
    isValid = false;
  }

  if (!weight || weight <= 0) {
    weightError.textContent = 'Вес должен быть положительным числом';
    isValid = false;
  }

  if (!distance || distance <= 0) {
    distanceError.textContent = 'Расстояние должно быть положительным числом';
    isValid = false;
  }

  if (!isValid) return;

  const cost = calcDeliveryCost(weight, distance);

  const tr = document.createElement('tr');

  tr.innerHTML = `
    <td>${name}</td>
    <td>${weight.toFixed(1)}</td>
    <td>${distance.toFixed(0)}</td>
    <td>${cost.toFixed(2)}</td>
  `;

  tbody.appendChild(tr);

  form.reset();
});
