    const cardTextInput = document.getElementById('cardText');
const cardColorSelect = document.getElementById('cardColor');
const card = document.getElementById('card');

cardTextInput.addEventListener('input', (e) => {
  const value = e.target.value;
  card.textContent = value || 'Ваша карта';
});

cardTextInput.addEventListener('focus', () => {
  cardTextInput.style.borderColor = 'blue';
  cardTextInput.style.backgroundColor = '#eef';
});

cardTextInput.addEventListener('blur', () => {
  cardTextInput.style.borderColor = '#ccc';
  cardTextInput.style.backgroundColor = 'white';
});

cardColorSelect.addEventListener('change', (e) => {
  const color = e.target.value;
  card.style.backgroundColor = color;
});
