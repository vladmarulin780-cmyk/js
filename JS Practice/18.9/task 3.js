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
      resolve({ images: catImages, delay });
    }, delay);
  });
}

function fetchDogsMock() {
  const delay = getRandomDelay();
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ images: dogImages, delay });
    }, delay);
  });
}

const container = document.getElementById('container');

function progress(timeMs, parent, label) {
  const wrapper = document.createElement('div');
  wrapper.className = 'progress-wrapper';

  const titleEl = document.createElement('div');
  titleEl.textContent = label;

  const bar = document.createElement('div');
  bar.className = 'progress-bar';

  const fill = document.createElement('div');
  fill.className = 'progress-bar__fill';

  bar.appendChild(fill);
  wrapper.appendChild(titleEl);
  wrapper.appendChild(bar);

  const timeEl = document.createElement('div');
  timeEl.className = 'progress-time';
  wrapper.appendChild(timeEl);

  parent.appendChild(wrapper);

  const totalSeconds = Math.max(2, Math.round(timeMs / 1000));
  let passed = 0;
  timeEl.textContent = 'Прошло: 0 с';

  const start = performance.now();

  function animate(now) {
    const elapsed = now - start;
    const fraction = Math.min(1, elapsed / timeMs);
    fill.style.transform = `scaleX(${fraction})`;
    if (elapsed < timeMs) {
      requestAnimationFrame(animate);
    }
  }

  requestAnimationFrame(animate);

  const intervalId = setInterval(() => {
    passed += 1;
    timeEl.textContent = `Прошло: ${passed} с`;
    if (passed >= totalSeconds) {
      clearInterval(intervalId);
    }
  }, 1000);
}

function renderImagesRow(title, urls) {
  const titleEl = document.createElement('div');
  titleEl.className = 'row-title';
  titleEl.textContent = title;

  const rowEl = document.createElement('div');
  rowEl.className = 'images-row';

  urls.forEach((url) => {
    const img = document.createElement('img');
    img.src = url;
    rowEl.appendChild(img);
  });

  container.appendChild(titleEl);
  container.appendChild(rowEl);
}

fetchCatsMock()
  .then(({ images, delay }) => {
    progress(delay, container, 'Загрузка котов');

    return new Promise((resolve) => {
      setTimeout(() => {
        renderImagesRow('Коты', images);
        resolve();
      }, delay);
    });
  })
  .then(() => {
    return fetchDogsMock().then(({ images, delay }) => {
      progress(delay, container, 'Загрузка собак');

      return new Promise((resolve) => {
        setTimeout(() => {
          renderImagesRow('Собаки', images);
          resolve();
        }, delay);
      });
    });
  });
