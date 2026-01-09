import { addItem } from './storage.js';

export function renderAddPage(container, openListPage) {
  container.innerHTML = `
    <h1>Добавить запись</h1>
    <div class="form-container">
      <form id="add-form">
        <div class="form-field">
          <input class="form-input" name="name" placeholder="Название" required>
        </div>
        <div class="form-field">
          <input class="form-input" name="shelf" placeholder="Полка" required>
        </div>
        <div class="form-field">
          <input class="form-input" name="weight" type="number" min="0" placeholder="Вес" required>
        </div>
        <div class="form-field">
          <input class="form-input" name="time" type="date" required>
        </div>
        <button type="submit" class="btn-submit">Добавить запись</button>
      </form>
    </div>
  `;

  const form = document.getElementById('add-form');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name').trim();
    const shelf = formData.get('shelf').trim();
    const weight = formData.get('weight').trim();
    const time = formData.get('time').trim();

    if (!name || !shelf || !weight || !time) {
      alert('Все поля обязательны');
      return;
    }

    const item = {
      id: String(Date.now()),
      name,
      shelf,
      weight,
      time,
    };

    addItem(item);
    openListPage();
  });
}
