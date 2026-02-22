import Cart from './service/Cart';
import Book from './domain/Book';
import MusicAlbum from './domain/MusicAlbum';
import Movie from './domain/Movie';

const cart = new Cart();
console.log(cart.items);

cart.add(new Book(1, 'Вишнёвый сад', 'Чехов А.П.', 600, 830));
cart.add(new MusicAlbum(2, 'Река', 'Любэ', 650));
cart.add(new Movie(3, 'The Avengers', 'Avengers Assemble!', 'fantastic', 'USA', 2012, 500, 137));

console.log(cart.items);
