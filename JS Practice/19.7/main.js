import { EditDelivery } from './editDelivery.js';

const listEl = document.getElementById('deliveries');
const totalBtn = document.getElementById('total-btn');
const totalEl = document.getElementById('total-result');

const modal = document.getElementById('edit-modal');
const form = document.getElementById('edit-form');
const nameInput = form.elements['name'];
const addressInput = form.elements['address'];
const distanceInput = form.elements['distance'];
const statusSelect = form.elements['status'];

let currentEditing = null;

const deliveryArr = [
  new EditDelivery('Ольга', 'ул. Вымыслов, д. 12', 8, 'delivery'),
  new EditDelivery('Дмитрий', 'ул. Задачная, д. 7', 3, 'delivered'),
  new EditDelivery('Оля', 'ул. Ткачей, д. 43', 11, 'canceled'),
];

function renderList() {
  listEl.innerHTML = '';
  deliveryArr.forEach((delivery) => {
    const card = delivery.createElement(openEditModal);
    listEl.appendChild(card);
  });
}

function openEditModal(delivery) {
  currentEditing = delivery;

  nameInput.value = delivery.name;
  addressInput.value = delivery.address;
  distanceInput.value = delivery.distance;
  statusSelect.value = delivery.status;

  modal.style.display = 'block';
}

function closeModal() {
  modal.style.display = 'none';
  currentEditing = null;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!currentEditing) return;

  currentEditing.name = nameInput.value.trim();
  currentEditing.address = addressInput.value.trim();
  currentEditing.distance = Number(distanceInput.value);
  currentEditing.status = statusSelect.value;

  closeModal();
});

document.getElementById('edit-cancel').addEventListener('click', () => {
  closeModal();
});

totalBtn.addEventListener('click', () => {
  const totalDistance = EditDelivery.getTotalDistance(deliveryArr);
  totalEl.textContent = `Общее расстояние: ${totalDistance} км`;
});

renderList();
