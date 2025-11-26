const {
  ensureNumber,
  mapCollection,
  pickRelation,
  toPlain,
} = require('./mapper-utils');
const { mapUserToProfileDTO } = require('./user.dto');
const { mapBookToSimpleDTO } = require('./book.dto');

const mapWishlistItemToDTO = (wishlistItem) => {
  const plain = toPlain(wishlistItem);
  if (!plain) return null;

  const book = pickRelation(plain, 'book', 'Book');

  return {
    id: plain.id ?? null,
    book: mapBookToSimpleDTO(book),
    addedDate: plain.addedDate ?? plain.added_date ?? plain.createdAt ?? null,
  };
};

const mapWishlistToDTO = (input = {}) => {
  if (Array.isArray(input)) {
    return {
      id: null,
      user: null,
      items: mapCollection(input, mapWishlistItemToDTO),
    };
  }

  const plain = toPlain(input) || {};
  const user = pickRelation(plain, 'user', 'User') || input.user;

  let itemsSource =
    plain.items || plain.wishlistItems || plain.WishlistItems || input.items;

  if (!itemsSource && (plain.book || plain.Book)) {
    itemsSource = [plain];
  }

  return {
    id: plain.id ?? null,
    user: mapUserToProfileDTO(user),
    items: mapCollection(itemsSource, mapWishlistItemToDTO),
  };
};

const buildAddToWishlistDTO = (payload = {}) => ({
  bookId: ensureNumber(payload.bookId ?? payload.book_id),
});

module.exports = {
  buildAddToWishlistDTO,
  mapWishlistItemToDTO,
  mapWishlistToDTO,
};

