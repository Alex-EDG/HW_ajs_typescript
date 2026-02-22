import Cart from '../service/Cart';
import Book from '../domain/Book';
import MusicAlbum from '../domain/MusicAlbum';
import Phone from '../domain/Phone';
import Movie from '../domain/Movie';

test('Вновь созданная корзина должна быть пустой -> success', () => {

  const cart = new Cart();

  expect(cart.items.length).toBe(0);
});

test('В корзину можно добавить товыры типа Book, MusicALbum, Movie, Phone -> success', () => {

  const cart = new Cart();
  cart.add(new Book(1, 'Вишнёвый сад', 'Чехов А.П.', 600, 830));
  cart.add(new MusicAlbum(2, 'Река', 'Любэ', 650));
  cart.add(new Movie(3, 'The Avengers', 'Avengers Assemble!', 'fantastic', 'USA', 2012, 500, 137));
  cart.add(new Phone(4, 'A32', 'Samsung', 'South Korea', 2020, 3500, true, 1));

  expect(cart.items.length).toBe(4);
});

test('Невозможно добавить два одинаковых уникальных товара -> success', () => {

  const cart = new Cart();
  cart.add(new Movie(3, 'The Avengers', 'Avengers Assemble!', 'fantastic', 'USA', 2012, 500, 137));
  cart.add(new Movie(3, 'The Avengers', 'Avengers Assemble!', 'fantastic', 'USA', 2012, 500, 137));

  expect(cart.items.length).toBe(1);
  expect(cart.getSum()).toBe(500);
});

test('Возможно добавить два одинаковых не уникальных товара -> success', () => {

  const cart = new Cart();
  cart.add(new Phone(4, 'A32', 'Samsung', 'South Korea', 2020, 3500, true, 1));
  cart.add(new Phone(4, 'A32', 'Samsung', 'South Korea', 2020, 3500, true, 2));

  expect(cart.items.length).toBe(1);
  expect(cart.getSum()).toBe(10500);
});

test('Получить сумму без учёта скидки', () => {

  const cart = new Cart();
  cart.add(new MusicAlbum(2, 'Река', 'Любэ', 650));
  cart.add(new Movie(3, 'The Avengers', 'Avengers Assemble!', 'fantastic', 'USA', 2012, 500, 137));
  cart.add(new Phone(4, 'A32', 'Samsung', 'South Korea', 2020, 3500, true, 1));

  expect(cart.getSum()).toBe(4650);
});

test('Получить сумму c учётом скидки 5%', () => {
  const cart = new Cart();
  cart.add(new Movie(3, 'The Avengers', 'Avengers Assemble!', 'fantastic', 'USA', 2012, 500, 137));
  cart.add(new Phone(4, 'A32', 'Samsung', 'South Korea', 2020, 3500, true, 1));

  expect(cart.getSumWithDiscount(5)).toBe(3800);
});

test('Удалить уникальный товар из корзины. Добавим два уникальных товара, удалим один -> остаток - один товар', () => {
  const cart = new Cart();
  cart.add(new MusicAlbum(2, 'Река', 'Любэ', 650));
  cart.add(new Phone(4, 'A32', 'Samsung', 'South Korea', 2020, 3500, true, 1));
  cart.deleteItem(2);

  expect(cart.items.length).toBe(1);
});

test('Удалить неуникальный товар из корзины. Добавим два товара, удалим один -> остаток - один товар', () => {
  const cart = new Cart();
  cart.add(new Phone(4, 'A32', 'Samsung', 'South Korea', 2020, 3500, true, 1));
  cart.add(new Phone(4, 'A32', 'Samsung', 'South Korea', 2020, 3500, true, 2));
  cart.deleteItem(4);

  expect(cart.items.length).toBe(1);
  expect(cart.items[0]?.amount).toBe(2);
});

test('Удалить единственный неуникальный товар из корзины. Добавим один товара, удалим один -> остаток - 0', () => {
  const cart = new Cart();
  cart.add(new Phone(4, 'A32', 'Samsung', 'South Korea', 2020, 3500, true, 1));
  cart.deleteItem(4);

  expect(cart.items.length).toBe(0);
});

test('Удалить не существующий товар из корзины - false', () => {

  const cart = new Cart();
  cart.add(new Movie(3, 'The Avengers', 'Avengers Assemble!', 'fantastic', 'USA', 2012, 500, 137));

  expect(() => { cart.deleteItem(5); }).toThrow();
});
