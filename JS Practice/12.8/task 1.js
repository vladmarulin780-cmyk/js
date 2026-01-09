const giftArr = [
  { title: 'Скидка 20% на первую покупку в нашем магазине!', icon: '/img/discount.svg' },
  { title: 'Скидка 10% на всё!', icon: '/img/discount_2.svg' },
  { title: 'Подарок при первой покупке в нашем магазине!', icon: '/img/gift.svg' },
  { title: 'Бесплатная доставка для вас!', icon: '/img/delivery.svg' },
  { title: 'Сегодня день больших скидок!', icon: '/img/discount_3.svg' }
];

function getRandomGift(arr) {
  const index = Math.floor(Math.random() * arr.length);
  return arr[index];
}

const popup = document.getElementById('giftPopup');
const giftTitle = document.getElementById('giftTitle');
const giftIcon = document.getElementById('giftIcon');
const giftOkBtn = document.getElementById('giftOkBtn');
const giftCloseBtn = document.getElementById('giftCloseBtn');

function showGiftPopup() {
  const gift = getRandomGift(giftArr);
  giftTitle.textContent = gift.title;
  giftIcon.src = gift.icon;
  popup.classList.remove('hidden');
}

function hideGiftPopup() {
  popup.classList.add('hidden');
}

setTimeout(showGiftPopup, 3000);

giftOkBtn.addEventListener('click', hideGiftPopup);
giftCloseBtn.addEventListener('click', hideGiftPopup);
