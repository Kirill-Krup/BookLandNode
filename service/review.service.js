const {
  buildReviewCreateDTO,
  mapReviewToDTO,
} = require('../dto/review.dto');
const { reviewRepository, userRepository, bookRepository } = require('../repository');
const NotFoundError = require('../errors/not-found-error');

const getAllReviews = async () => {
  const reviews = await reviewRepository.findAll();
  return reviews.map(mapReviewToDTO);
};

const getMyReviewsById = async (userId) => {
  const reviews = await reviewRepository.findByUserId(userId);
  return reviews.map(mapReviewToDTO);
};

const createReview = async (payload) => {
  const dto = buildReviewCreateDTO(payload);
  const user = await userRepository.findById(dto.userId);
  if (!user) {
    throw new NotFoundError(`Пользователь ${dto.userId}`);
  }

  const book = await bookRepository.findById(dto.bookId);
  if (!book) {
    throw new NotFoundError(`Книга ${dto.bookId}`);
  }

  const review = await reviewRepository.create({
    userId: dto.userId,
    bookId: dto.bookId,
    rating: dto.rating,
    comment: dto.comment,
    reviewDate: dto.reviewDate || new Date(),
    isApproved: dto.isApproved ?? true,
  });

  const created = await reviewRepository.findById(review.id);
  return mapReviewToDTO(created || review);
};

const deleteReviewById = async (id) => {
  await reviewRepository.deleteById(id);
};

module.exports = {
  createReview,
  deleteReviewById,
  getAllReviews,
  getMyReviewsById,
};

