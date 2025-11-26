const {
  ensureNumber,
  ensureString,
  pickRelation,
  toPlain,
} = require('./mapper-utils');
const { mapUserToProfileDTO } = require('./user.dto');
const { mapBookToSimpleDTO } = require('./book.dto');

const mapReviewToDTO = (review) => {
  const plain = toPlain(review);
  if (!plain) return null;

  const user = pickRelation(plain, 'user', 'User');
  const book = pickRelation(plain, 'book', 'Book');

  return {
    id: ensureNumber(plain.id),
    user: mapUserToProfileDTO(user),
    book: mapBookToSimpleDTO(book),
    rating: ensureNumber(plain.rating, 1),
    comment: plain.comment ?? null,
    reviewDate: plain.reviewDate ?? plain.review_date ?? null,
    isApproved:
      plain.isApproved ??
      plain.is_approved ??
      false,
  };
};

const buildReviewCreateDTO = (payload = {}) => ({
  userId: ensureNumber(payload.userId ?? payload.user_id),
  bookId: ensureNumber(payload.bookId ?? payload.book_id),
  rating: ensureNumber(payload.rating, 1),
  comment: ensureString(payload.comment),
  reviewDate: payload.reviewDate ?? payload.review_date ?? new Date(),
  isApproved: payload.isApproved ?? payload.is_approved ?? false,
});

module.exports = {
  buildReviewCreateDTO,
  mapReviewToDTO,
};

