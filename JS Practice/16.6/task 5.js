const PING_URL = 'https://sb-film.skillbox.cc/ping';

const networkStatusEl = document.getElementById('network-status');
const networkStatusTextEl = document.getElementById('network-status-text');

function showStatus(message) {
  networkStatusTextEl.textContent = message;
  networkStatusEl.style.display = 'block';
}

function hideStatus() {
  networkStatusEl.style.display = 'none';
}

async function checkNetwork() {
  const start = performance.now();

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 1000);

  try {
    const response = await fetch(PING_URL, {
      method: 'POST',
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const duration = performance.now() - start;

    if (!response.ok) {
      showStatus('Неполадки с сетью');
      return;
    }

    if (duration > 500) {
      showStatus('Медленное соединение');
    } else {
      hideStatus();
    }
  } catch (error) {
    clearTimeout(timeoutId);

    showStatus('Неполадки с сетью');
  }
}

checkNetwork();
setInterval(checkNetwork, 5000);
