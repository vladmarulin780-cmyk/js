import { Delivery } from './delivery.js';

export class EditDelivery extends Delivery {
  constructor(name, address, distance, status = 'delivery') {
    super(name, address, distance);
    this._status = status;
  }

  get status() {
    return this._status;
  }
  set status(value) {
    this._status = value;
    this.updateView();
  }

  createElement(onEditClick) {
    const card = super.createElement();
    card.classList.add('delivery-card_edit');

    const statusEl = document.createElement('div');
    statusEl.className = 'delivery-status';

    const btn = document.createElement('button');
    btn.textContent = 'Изменить';
    btn.className = 'delivery-edit-btn';

    const footer = document.createElement('div');
    footer.className = 'delivery-footer';
    footer.append(statusEl, btn);

    card.appendChild(footer);

    this._elements.statusEl = statusEl;
    this._elements.editBtn = btn;

    this.updateView();

    if (onEditClick) {
      btn.addEventListener('click', () => onEditClick(this));
    }

    return card;
  }

  updateView() {
    super.updateView();
    if (!this._elements) return;

    if (this._elements.statusEl) {
      const map = {
        delivery: 'Доставляется',
        delivered: 'Доставлен',
        canceled: 'Отменён',
      };
      this._elements.statusEl.textContent = map[this._status] || this._status;
    }

    if (this._elements.card) {
      this._elements.card.classList.remove(
        'delivery-card_delivery',
        'delivery-card_delivered',
        'delivery-card_canceled',
      );
      this._elements.card.classList.add(`delivery-card_${this._status}`);
    }
  }

  static getTotalDistance(deliveries) {
    return deliveries
      .filter((d) => d.status !== 'canceled')
      .reduce((sum, d) => sum + Number(d.distance), 0);
  }
}
