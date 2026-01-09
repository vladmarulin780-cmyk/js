let heights = [150, 160, 155, 172, 180];

const heightsList = document.getElementById('heightsList');
const addHeightBtn = document.getElementById('addHeightBtn');
const filterBtn = document.getElementById('filterBtn');

function renderHeights(list = heights) {
  heightsList.innerHTML = '';

  list.forEach(h => {
    const li = document.createElement('li');
    li.textContent = h + ' см';
    heightsList.appendChild(li);
  });
}

addHeightBtn.addEventListener('click', () => {
  const value = prompt('Введите рост ученика (число)');

  if (!value || value.trim() === '') {
    alert('Рост не введён!');
    return;
  }

  const num = Number(value);

  if (Number.isNaN(num)) {
    alert('Введите корректное число!');
    return;
  }

  heights.push(num);
  renderHeights();
});

filterBtn.addEventListener('click', () => {
  const value = prompt('Введите минимальный рост для фильтрации');

  if (!value || value.trim() === '') {
    renderHeights();
    return;
  }

  const min = Number(value);

  if (Number.isNaN(min)) {
    alert('Введите корректное число!');
    return;
  }

  const filtered = heights.filter(h => h >= min);
  renderHeights(filtered);
});

renderHeights();
