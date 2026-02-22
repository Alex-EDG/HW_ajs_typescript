import type Buyable from './Buyable';

export default class Movie implements Buyable {
  constructor(
    readonly id: number,
    readonly name: string,
    readonly slogan: string,
    readonly genre: string,
    readonly productionCountry: string,
    readonly releaseYear: number,
    readonly price: number,
    readonly timing: number
  ) { };
};
