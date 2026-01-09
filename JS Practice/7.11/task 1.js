let books = ['Война и мир', 'Преступление и наказание', 'Мастер и Маргарита'];

const booksList = document.getElementById('booksList');
const addBookBtn = document.getElementById('addBookBtn');
const searchBookBtn = document.getElementById('searchBookBtn');

function renderBooks(highlightTitle = '') {
  booksList.innerHTML = '';

  books.forEach(title => {
    const li = document.createElement('li');
    li.textContent = title;

    if (
      highlightTitle &&
      title.toLowerCase() === highlightTitle.toLowerCase()
    ) {
      li.classList.add('highlight');
    }

    booksList.appendChild(li);
  });
}

addBookBtn.addEventListener('click', () => {
  const title = prompt('Введите название книги');

  if (!title || title.trim() === '') {
    alert('Название книги не введено!');
    return;
  }

  books.push(title.trim());
  renderBooks();
});

searchBookBtn.addEventListener('click', () => {
  const query = prompt('Введите название книги для поиска');

  if (!query || query.trim() === '') {
    renderBooks();
    return;
  }

  const normalized = query.trim().toLowerCase();
  const found = books.some(b => b.toLowerCase() === normalized);

  if (!found) {
    alert('Книга не найдена!');
    renderBooks();
    return;
  }

  renderBooks(query.trim());
});

renderBooks();
