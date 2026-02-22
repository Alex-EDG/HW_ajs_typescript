import type Buyable from '../domain/Buyable';

export default class Cart {
  private _items: Buyable[] = [];

  add(item: Buyable): void {
    const itemId: number = this._items.findIndex(items => items.id === item.id);
    if (itemId === -1) {
      this._items.push(item);
    } else if (typeof this._items[itemId]?.amount === 'number' && typeof item.amount === 'number' && item.notUnique) {
      this._items[itemId].amount += item.amount;
    };
  };

  get items(): Buyable[] {
    return [...this._items];
  };

  getSum(): number {
    return this._items.reduce((accumulator: number, item: Buyable) => accumulator + (
      (typeof item.amount === 'number' && item.notUnique) ? item.amount * item.price : item.price
    ), 0);
  };

  getSumWithDiscount(discount: number): number {
    const result = this.getSum();
    return result - (result * (discount / 100));
  };

  deleteItem(id: number): void {
    const itemId: number = this._items.findIndex(item => item.id === id);
    if (itemId === -1) {
      throw new Error('Don`t found good with this id.');
    };
    if (typeof this._items[itemId]?.amount === 'number' && this._items[itemId].notUnique) {
      if (this._items[itemId].amount > 1) {
        this._items[itemId].amount--;
      } else {
        this._items.splice(itemId, 1);
      };
    } else {
      this._items.splice(itemId, 1);
    };
  };
};
