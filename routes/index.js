const express = require('express');
const authController = require('../controller/auth.controller');
const authorController = require('../controller/author.controller');
const bookController = require('../controller/book.controller');
const cartController = require('../controller/cart.controller');
const genreController = require('../controller/genre.controller');
const orderController = require('../controller/order.controller');
const profileController = require('../controller/profile.controller');
const replenishmentController = require('../controller/replenishment.controller');
const reviewController = require('../controller/review.controller');
const userController = require('../controller/user.controller');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Auth
router.post('/auth/login', authController.login);
router.post('/auth/register', authController.register);
router.post('/logout', authController.logout);
router.post('/auth/logout', authController.logout);

// Authors
router.post('/authors/createAuthor', requireAdmin, authorController.createAuthor);
router.get('/authors/getAllAuthors', authorController.getAllAuthors);
router.delete('/authors/deleteAuthor/:id', requireAdmin, authorController.deleteAuthor);

// Books
router.get('/books/threeNewBooks', bookController.getThreeNewBooks);
router.get('/books/fivePopularBooks', bookController.getFivePopularBooks);
router.get('/books/getAllBooks', bookController.getAllBooks);
router.post('/books/createBook', requireAdmin, bookController.createBook);
router.delete('/books/deleteBook/:id', requireAdmin, bookController.deleteBook);
router.put('/books/updateBook/:id', requireAdmin, bookController.updateBook);

// Genres
router.post('/genres/createGenre', genreController.createGenre);
router.get('/genres/getAllGenres', genreController.getAllGenres);
router.delete('/genres/deleteGenre/:id', genreController.deleteGenre);

// Cart
router.get('/api/cart/getUserCart', requireAuth, cartController.getUserCart);
router.post('/api/cart/addItem', requireAuth, cartController.addItem);
router.post('/api/cart/removeItem', requireAuth, cartController.removeItem);
router.delete('/api/cart/deleteItem', requireAuth, cartController.deleteItem);
router.delete('/api/cart/deleteCart/:id', requireAuth, cartController.deleteCart);

// Orders
router.get('/api/orders/allOrders', requireAdmin, orderController.getAllOrders);
router.get('/api/orders/getAllMyActiveOrders', requireAuth, orderController.getAllMyActiveOrders);
router.get('/api/orders/getOrderDetails/:id', requireAuth, orderController.getOrderDetails);
router.get('/api/orders/getMyOrdersHistory', requireAuth, orderController.getMyOrdersHistory);
router.post('/api/orders/newOrder', requireAuth, orderController.newOrder);
router.delete('/api/orders/deleteOrder/:id', requireAuth, orderController.deleteOrder);
router.put('/api/orders/updateOrderStatus/:id', requireAuth, orderController.updateOrderStatus);

// Replenishments
router.post(
  '/api/replenishments/newReplenishment',
  requireAuth,
  replenishmentController.createReplenishment,
);

// Reviews
router.get('/api/reviews/getAllReviews', requireAdmin, reviewController.getAllReviews);
router.get('/api/reviews/getMyReviews/:id', reviewController.getMyReviews);
router.post('/api/reviews/createReview', requireAuth, reviewController.createReview);
router.delete('/api/reviews/deleteReview/:id', requireAuth, reviewController.deleteReview);

// Profile
router.get('/profile/getProfile', requireAuth, profileController.getProfile);
router.get('/profile/getAllProfileInfo', requireAuth, profileController.getAllProfileInfo);
router.put('/profile/update', requireAuth, profileController.updateProfile);
router.post(
  '/profile/createNewActivity',
  requireAuth,
  userController.createNewActivity,
);

// Users
router.get('/users/allUsers', requireAdmin, userController.getAllUsers);
router.put('/users/blockUser/:id', requireAdmin, userController.blockUser);
router.put('/users/unBlockUser/:id', requireAdmin, userController.unBlockUser);
router.delete('/users/deleteUser/:id', requireAdmin, userController.deleteUser);
router.post('/users/createNewActivity', requireAuth, userController.createNewActivity);

module.exports = router;

