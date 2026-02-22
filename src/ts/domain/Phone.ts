import type Buyable from './Buyable';

export default class Phone implements Buyable {
  constructor(
    readonly id: number,
    readonly name: string,
    readonly manufacturer: string,
    readonly productionCountry: string,
    readonly releaseYear: number,
    readonly price: number,
    readonly notUnique: boolean,
    public amount: number
  ) { };
};
