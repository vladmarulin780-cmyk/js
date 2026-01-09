const STORAGE_KEY = 'warehouse-items';

export function loadItems() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveItems(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addItem(item) {
  const items = loadItems();
  items.push(item);
  saveItems(items);
}

export function removeItem(id) {
  const items = loadItems().filter((item) => item.id !== id);
  saveItems(items);
}
