const form = document.getElementById('surveyForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const ratingInput = document.getElementById('rating');
const ratingValue = document.getElementById('ratingValue');
const result = document.getElementById('result');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');

ratingInput.addEventListener('input', () => {
  ratingValue.textContent = ratingInput.value;
});

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener('submit', (e) => {
  e.preventDefault();

  nameError.textContent = '';
  emailError.textContent = '';

  let isValid = true;

  if (!nameInput.value.trim()) {
    nameError.textContent = 'Имя обязательно для заполнения';
    isValid = false;
  }

  if (!emailInput.value.trim()) {
    emailError.textContent = 'Email обязателен для заполнения';
    isValid = false;
  } else if (!emailRegex.test(emailInput.value.trim())) {
    emailError.textContent = 'Введите корректный email';
    isValid = false;
  }

  if (!isValid) return;

  const gender = form.elements['gender'].value;
  const interests = Array.from(
    document.querySelectorAll('.interest:checked')
  ).map((el) => el.value);

  const comments = document.getElementById('comments').value;

  result.style.display = 'block';
  result.innerHTML = `
    <h2>Данные пользователя</h2>
    <p><strong>Имя:</strong> ${nameInput.value}</p>
    <p><strong>Email:</strong> ${emailInput.value}</p>
    <p><strong>Пол:</strong> ${gender}</p>
    <p><strong>Оценка сервиса:</strong> ${ratingInput.value}</p>
    <p><strong>Интересы:</strong> ${interests.join(', ') || 'не выбраны'}</p>
    <p><strong>Комментарии:</strong> ${comments || 'нет'}</p>
  `;
});
