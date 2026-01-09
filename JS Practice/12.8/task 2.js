const promocodeObj = {
  promocode: 'PROM50',
  gift: 'Скидка 50%'
};

function getCookie() {
  if (!document.cookie) return {};
  return document.cookie.split('; ').reduce((acc, item) => {
    const [name, value] = item.split('=');
    acc[name] = value;
    return acc;
  }, {});
}

function setCookie(name, value, days = 30) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
}

const promoForm = document.getElementById('promoForm');
const promoInput = document.getElementById('promoInput');
const promoMessage = document.getElementById('promoMessage');
const promoContainer = document.getElementById('promoContainer');

function applyPromoUI(promo, gift) {
  promoInput.value = promo;
  promoInput.disabled = true;
  promoForm.querySelector('button[type="submit"]').disabled = true;
  promoContainer.classList.add('promo-active');
  promoMessage.textContent = `Промокод активирован: ${gift}`;
}

function resetPromoUI() {
  promoInput.disabled = false;
  promoForm.querySelector('button[type="submit"]').disabled = false;
  promoContainer.classList.remove('promo-active');
  promoMessage.textContent = '';
}

promoForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const value = promoInput.value.trim();

  if (value === promocodeObj.promocode) {
    applyPromoUI(promocodeObj.promocode, promocodeObj.gift);
    setCookie('promo', promocodeObj.promocode);
  } else {
    resetPromoUI();
    promoInput.value = '';
  }
});

window.addEventListener('DOMContentLoaded', () => {
  const cookie = getCookie();
  if (cookie.promo === promocodeObj.promocode) {
    applyPromoUI(promocodeObj.promocode, promocodeObj.gift);
  }
});
