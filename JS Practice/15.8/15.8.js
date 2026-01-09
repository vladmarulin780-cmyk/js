const API_URL = 'https://sb-film.skillbox.cc/films';
const EMAIL = 'ovikdevil@gmail.com';

let currentFilters = {};

const filmForm = document.getElementById('film-form');
const filmIdInput = document.getElementById('filmId');
const titleInput = document.getElementById('title');
const genreInput = document.getElementById('genre');
const yearInput = document.getElementById('releaseYear');
const isWatchedInput = document.getElementById('isWatched');
const submitBtn = document.getElementById('submitBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');

const titleError = document.getElementById('titleError');
const genreError = document.getElementById('genreError');
const yearError = document.getElementById('yearError');

const filterTitle = document.getElementById('filterTitle');
const filterGenre = document.getElementById('filterGenre');
const filterYear = document.getElementById('filterYear');
const filterWatched = document.getElementById('filterWatched');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');

const filmTableBody = document.getElementById('film-tbody');
const deleteAllBtn = document.getElementById('deleteAllBtn');

async function renderTable(filters = {}) {
  const params = new URLSearchParams();

  if (filters.title) params.append('title', filters.title);
  if (filters.genre) params.append('genre', filters.genre);
  if (filters.releaseYear) params.append('releaseYear', filters.releaseYear);
  if (filters.isWatched !== undefined && filters.isWatched !== '') {
    params.append('isWatched', filters.isWatched);
  }

  const url = params.toString() ? `${API_URL}?${params.toString()}` : API_URL;

  const filmsResponse = await fetch(url, {
    headers: {
      email: EMAIL
    }
  });

  const films = await filmsResponse.json();

  filmTableBody.innerHTML = '';

  films.forEach((film) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${film.title}</td>
      <td>${film.genre}</td>
      <td>${film.releaseYear}</td>
      <td>${film.isWatched ? 'Да' : 'Нет'}</td>
      <td>
        <button class="actions-btn edit" data-action="edit" data-id="${film.id}">Редактировать</button>
        <button class="actions-btn delete" data-action="delete" data-id="${film.id}">Удалить</button>
      </td>
    `;
    filmTableBody.appendChild(row);
  });
}

function clearErrors() {
  titleError.textContent = '';
  genreError.textContent = '';
  yearError.textContent = '';
}

function validateForm() {
  clearErrors();
  let valid = true;

  if (!titleInput.value.trim()) {
    titleError.textContent = 'Введите название';
    valid = false;
  }
  if (!genreInput.value.trim()) {
    genreError.textContent = 'Введите жанр';
    valid = false;
  }

  const yearValue = yearInput.value.trim();
  const yearNum = Number(yearValue);

  if (!yearValue) {
    yearError.textContent = 'Введите год';
    valid = false;
  } else if (Number.isNaN(yearNum) || yearNum <= 0) {
    yearError.textContent = 'Введите корректный год';
    valid = false;
  }

  return valid;
}

function resetForm() {
  filmIdInput.value = '';
  titleInput.value = '';
  genreInput.value = '';
  yearInput.value = '';
  isWatchedInput.checked = false;
  submitBtn.value = 'Добавить фильм';
  cancelEditBtn.style.display = 'none';
  clearErrors();
}

filmForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  const film = {
    title: titleInput.value.trim(),
    genre: genreInput.value.trim(),
    releaseYear: Number(yearInput.value.trim()),
    isWatched: isWatchedInput.checked
  };

  const id = filmIdInput.value;

  if (id) {
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        email: EMAIL
      },
      body: JSON.stringify(film)
    });
  } else {
    await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        email: EMAIL
      },
      body: JSON.stringify(film)
    });
  }

  resetForm();
  await renderTable(currentFilters);
});

cancelEditBtn.addEventListener('click', () => {
  resetForm();
});

filmTableBody.addEventListener('click', async (e) => {
  const btn = e.target;
  if (btn.tagName !== 'BUTTON') return;

  const action = btn.dataset.action;
  const id = btn.dataset.id;

  if (action === 'delete') {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        email: EMAIL
      }
    });
    await renderTable(currentFilters);
  }

  if (action === 'edit') {
    const tr = btn.closest('tr');
    const cells = tr.querySelectorAll('td');

    const title = cells[0].textContent;
    const genre = cells[1].textContent;
    const year = cells[2].textContent;
    const watchedText = cells[3].textContent.trim();

    filmIdInput.value = id;
    titleInput.value = title;
    genreInput.value = genre;
    yearInput.value = year;
    isWatchedInput.checked = watchedText === 'Да';

    submitBtn.value = 'Сохранить изменения';
    cancelEditBtn.style.display = 'inline-block';
    clearErrors();
  }
});

deleteAllBtn.addEventListener('click', async () => {
  if (!confirm('Удалить все фильмы?')) return;

  await fetch(API_URL, {
    method: 'DELETE',
    headers: {
      email: EMAIL
    }
  });

  await renderTable(currentFilters);
});

function updateFilters() {
  currentFilters = {
    title: filterTitle.value.trim() || undefined,
    genre: filterGenre.value.trim() || undefined,
    releaseYear: filterYear.value.trim() || undefined,
    isWatched: filterWatched.value 
  };
  renderTable(currentFilters);
}

filterTitle.addEventListener('input', updateFilters);
filterGenre.addEventListener('input', updateFilters);
filterYear.addEventListener('input', updateFilters);
filterWatched.addEventListener('change', updateFilters);

clearFiltersBtn.addEventListener('click', () => {
  filterTitle.value = '';
  filterGenre.value = '';
  filterYear.value = '';
  filterWatched.value = '';
  currentFilters = {};
  renderTable(currentFilters);
});

renderTable(currentFilters);
