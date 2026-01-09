const appEl = document.getElementById('app');
const loaderEl = document.getElementById('loader');

function showLoader() {
  loaderEl.style.display = 'block';
}

function hideLoader() {
  loaderEl.style.display = 'none';
}

async function openListPage() {
  showLoader();
  const module = await import('./page-list.js');
  module.renderListPage(appEl, openAddPage);
  hideLoader();
}

async function openAddPage() {
  showLoader();
  const module = await import('./page-add.js');
  module.renderAddPage(appEl, openListPage);
  hideLoader();
}

openListPage();
