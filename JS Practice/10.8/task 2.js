const addItemBtn = document.getElementById('addItemBtn');
const removeItemBtn = document.getElementById('removeItemBtn');
const itemsList = document.getElementById('itemsList');

addItemBtn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = 'Новый элемент списка';
  itemsList.appendChild(li); 
});

removeItemBtn.addEventListener('click', () => {
  const lastItem = itemsList.lastElementChild;
  if (lastItem) {
    itemsList.removeChild(lastItem); 
  }
});
