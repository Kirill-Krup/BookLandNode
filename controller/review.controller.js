const reviewService = require('../service/review.service');

const getAllReviews = async (req, res, next) => {
  try {
    const reviews = await reviewService.getAllReviews();
    res.status(200).json(reviews);
  } catch (error) {
    next(error);
  }
};

const getMyReviews = async (req, res, next) => {
  try {
    const reviews = await reviewService.getMyReviewsById(Number(req.params.id));
    res.status(200).json(reviews);
  } catch (error) {
    next(error);
  }
};

const createReview = async (req, res, next) => {
  try {
    const review = await reviewService.createReview(req.body);
    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

const deleteReview = async (req, res, next) => {
  try {
    await reviewService.deleteReviewById(Number(req.params.id));
    res.sendStatus(204);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createReview,
  deleteReview,
  getAllReviews,
  getMyReviews,
};

