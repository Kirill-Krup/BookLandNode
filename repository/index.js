const { models } = require('../configuration/database');

module.exports = {
  authorRepository: require('./author.repository')(models),
  bookRepository: require('./book.repository')(models),
  cartRepository: require('./cart.repository')(models),
  cartItemRepository: require('./cart-item.repository')(models),
  genreRepository: require('./genre.repository')(models),
  orderRepository: require('./order.repository')(models),
  orderItemRepository: require('./order-item.repository')(models),
  replenishmentRepository: require('./replenishment.repository')(models),
  reviewRepository: require('./review.repository')(models),
  userRepository: require('./user.repository')(models),
  userActivityRepository: require('./user-activity.repository')(models),
};

