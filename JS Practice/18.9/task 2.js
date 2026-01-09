const barFill = document.getElementById('progress-bar-fill');
const secondsEl = document.getElementById('seconds');

function progress(timeSeconds) {
  const time = Math.max(timeSeconds, 2); 
  const timeMs = time * 1000;

  const start = performance.now();
  let passed = 0;
  secondsEl.textContent = 'Прошло: 0 с';

  function animate(now) {
    const elapsed = now - start;
    const fraction = Math.min(1, elapsed / timeMs);
    barFill.style.transform = `scaleX(${fraction})`;

    if (elapsed < timeMs) {
      requestAnimationFrame(animate);
    }
  }

  requestAnimationFrame(animate);

  const intervalId = setInterval(() => {
    passed += 1;
    secondsEl.textContent = `Прошло: ${passed} с`;
    if (passed >= time) {
      clearInterval(intervalId);
    }
  }, 1000);
}

progress(4);
