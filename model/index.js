const defineAuthor = require('./author.model');
const defineGenre = require('./genre.model');
const defineBook = require('./book.model');
const defineCart = require('./cart.model');
const defineCartItem = require('./cart-item.model');
const defineOrder = require('./order.model');
const defineOrderItem = require('./order-item.model');
const defineReplenishment = require('./replenishment.model');
const defineReview = require('./review.model');
const defineUser = require('./user.model');
const defineUserActivity = require('./user-activity.model');
const defineWishlist = require('./wishlist.model');

module.exports = function initModels(sequelize) {
  const models = {
    Author: defineAuthor(sequelize),
    Genre: defineGenre(sequelize),
    Book: defineBook(sequelize),
    Cart: defineCart(sequelize),
    CartItem: defineCartItem(sequelize),
    Order: defineOrder(sequelize),
    OrderItem: defineOrderItem(sequelize),
    Replenishment: defineReplenishment(sequelize),
    Review: defineReview(sequelize),
    User: defineUser(sequelize),
    UserActivity: defineUserActivity(sequelize),
    Wishlist: defineWishlist(sequelize),
  };

  Object.values(models).forEach((model) => {
    if (typeof model.associate === 'function') {
      model.associate(models);
    }
  });

  return models;
};

