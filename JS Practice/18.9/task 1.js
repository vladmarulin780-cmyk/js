const catImages = [
  'cats/cat1.jpg',
  'cats/cat2.jpg',
  'cats/cat3.jpg',
];

const dogImages = [
  'dogs/dog1.jpg',
  'dogs/dog2.jpg',
  'dogs/dog3.jpg',
];

function getRandomDelay() {
  const min = 2000;
  const max = 5000;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function fetchCatsMock() {
  const delay = getRandomDelay();
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(catImages);
    }, delay);
  });
}

function fetchDogsMock() {
  const delay = getRandomDelay();
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(dogImages);
    }, delay);
  });
}

const container = document.getElementById('container');

function renderImagesRow(title, urls) {
  const titleEl = document.createElement('h2');
  titleEl.textContent = title;

  const rowEl = document.createElement('div');
  rowEl.style.display = 'flex';
  rowEl.style.gap = '10px';
  rowEl.style.marginBottom = '20px';

  urls.forEach((url) => {
    const img = document.createElement('img');
    img.src = url;
    img.width = 120;
    img.height = 80;
    img.style.objectFit = 'cover';
    rowEl.appendChild(img);
  });

  container.appendChild(titleEl);
  container.appendChild(rowEl);
}

fetchCatsMock().then((images) => {
  renderImagesRow('Коты', images);
});

fetchDogsMock().then((images) => {
  renderImagesRow('Собаки', images);
});
