module.exports = ({ CartItem }) => ({
  save: (cartItem) => cartItem.save(),
  delete: (cartItem) => cartItem.destroy(),
  create: (payload) => CartItem.create(payload),
});

