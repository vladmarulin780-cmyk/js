export class Delivery {
  constructor(name, address, distance) {
    this._name = name;
    this._address = address;
    this._distance = distance; 
  }

  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
    this.updateView();
  }

  get address() {
    return this._address;
  }
  set address(value) {
    this._address = value;
    this.updateView();
  }

  get distance() {
    return this._distance;
  }
  set distance(value) {
    this._distance = value;
    this.updateView();
  }

  createElement() {
    const card = document.createElement('div');
    card.className = 'delivery-card';

    const nameEl = document.createElement('div');
    nameEl.className = 'delivery-name';

    const addrEl = document.createElement('div');
    addrEl.className = 'delivery-address';

    const distEl = document.createElement('div');
    distEl.className = 'delivery-distance';

    card.append(nameEl, addrEl, distEl);

    this._elements = { card, nameEl, addrEl, distEl };
    this.updateView();

    return card;
  }

  updateView() {
    if (!this._elements) return;
    this._elements.nameEl.textContent = this._name;
    this._elements.addrEl.textContent = this._address;
    this._elements.distEl.textContent = `${this._distance} км`;
  }
}
