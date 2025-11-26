const {
  ensureNumber,
  mapCollection,
  pickRelation,
  sumBy,
  toPlain,
} = require('./mapper-utils');
const { mapBookToSimpleDTO } = require('./book.dto');
const { mapUserToProfileDTO } = require('./user.dto');

const mapCartItemToDTO = (cartItem) => {
  const plain = toPlain(cartItem);
  if (!plain) return null;

  const book = pickRelation(plain, 'book', 'Book');
  const quantity = ensureNumber(plain.quantity, 1);
  const price = ensureNumber(book?.price ?? plain.unitPrice ?? plain.price, 0);
  const subtotal =
    plain.subtotal !== undefined && plain.subtotal !== null
      ? Number(plain.subtotal)
      : Number((quantity || 0) * price);

  return {
    id: ensureNumber(plain.id),
    book: mapBookToSimpleDTO(book),
    quantity,
    subtotal,
  };
};

const mapCartToDTO = (cart) => {
  const plain = toPlain(cart);
  if (!plain) return null;

  const user = pickRelation(plain, 'user', 'User');
  const cartItems = mapCollection(
    plain.cartItems ?? plain.CartItems,
    mapCartItemToDTO,
  );

  return {
    id: ensureNumber(plain.id),
    user: mapUserToProfileDTO(user),
    cartItems,
    totalPrice: sumBy(cartItems, (item) => item.subtotal),
  };
};

const buildAddToCartDTO = (payload = {}) => {
  const quantity = ensureNumber(payload.quantity, 1);

  return {
    bookId: ensureNumber(payload.bookId ?? payload.book_id),
    quantity: quantity && quantity > 0 ? quantity : 1,
  };
};

const buildDeleteFromCartDTO = (payload = {}) => ({
  bookId: ensureNumber(payload.bookId ?? payload.book_id),
  quantity: 1,
});

module.exports = {
  buildAddToCartDTO,
  buildDeleteFromCartDTO,
  mapCartItemToDTO,
  mapCartToDTO,
};

