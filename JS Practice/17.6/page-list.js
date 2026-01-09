import { loadItems, removeItem } from './storage.js';

export function renderListPage(container, openAddPage) {
  const items = loadItems();

  container.innerHTML = `
    <h1>Склад</h1>
    <div class="top-add-button">
      <button id="add-button" class="btn-add">Добавить запись</button>
    </div>
    <div class="table-wrapper">
      <table id="items-table">
        <thead>
          <tr>
            <th data-key="name">Название</th>
            <th data-key="shelf">Полка</th>
            <th data-key="weight">Вес</th>
            <th data-key="time">Время хранения</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${items.map(itemToRow).join('')}
        </tbody>
      </table>
    </div>
  `;

  document.getElementById('add-button').addEventListener('click', openAddPage);

  const headers = container.querySelectorAll('th[data-key]');
  headers.forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.key;
      const sorted = [...loadItems()].sort((a, b) => {
        if (a[key] > b[key]) return 1;
        if (a[key] < b[key]) return -1;
        return 0;
      });
      const tbody = container.querySelector('tbody');
      tbody.innerHTML = sorted.map(itemToRow).join('');
      attachDeleteHandlers(container);
    });
  });

  attachDeleteHandlers(container);
}

function itemToRow(item) {
  return `
    <tr data-id="${item.id}">
      <td>${item.name}</td>
      <td>${item.shelf}</td>
      <td>${item.weight}</td>
      <td>${item.time}</td>
      <td><button class="btn-delete">Удалить</button></td>
    </tr>
  `;
}

function attachDeleteHandlers(container) {
  const buttons = container.querySelectorAll('.btn-delete');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tr = btn.closest('tr');
      const id = tr.dataset.id;
      removeItem(id);
      tr.remove();
    });
  });
}
