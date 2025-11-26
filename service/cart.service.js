const {
  buildAddToCartDTO,
  buildDeleteFromCartDTO,
  mapCartToDTO,
} = require('../dto/cart.dto');
const { userRepository, cartRepository, cartItemRepository, bookRepository } = require('../repository');
const NotFoundError = require('../errors/not-found-error');

const ensureUser = async (username) => {
  const user = await userRepository.findByLogin(username);
  if (!user) {
    throw new NotFoundError(`Пользователь ${username}`);
  }
  return user;
};

const ensureCart = async (user) => {
  let cart = await cartRepository.findByUserId(user.id);
  if (!cart) {
    cart = await cartRepository.create({
      userId: user.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  return cartRepository.findByUserId(cart.userId);
};

const getUserCart = async (username) => {
  const user = await ensureUser(username);
  const cart = await cartRepository.findByUserId(user.id);
  if (!cart) {
    return {
      id: null,
      user: null,
      cartItems: [],
      totalPrice: 0,
    };
  }
  return mapCartToDTO(cart);
};

const addItemToCart = async (username, payload) => {
  const addDTO = buildAddToCartDTO(payload);
  const user = await ensureUser(username);
  const cart = await ensureCart(user);

  const book = await bookRepository.findById(addDTO.bookId);
  if (!book) {
    throw new NotFoundError(`Книга ${addDTO.bookId}`);
  }

  const existingItem =
    cart.cartItems?.find((item) => Number(item.bookId) === Number(addDTO.bookId)) || null;

  if (existingItem) {
    existingItem.quantity += addDTO.quantity;
    await cartItemRepository.save(existingItem);
  } else {
    await cartItemRepository.create({
      cartId: cart.id,
      bookId: addDTO.bookId,
      quantity: addDTO.quantity,
    });
  }

  await cartRepository.save(cart);
  const freshCart = await cartRepository.findByUserId(user.id);
  return mapCartToDTO(freshCart);
};

const removeItemFromCart = async (username, payload) => {
  const deleteDTO = buildDeleteFromCartDTO(payload);
  const user = await ensureUser(username);
  const cart = await cartRepository.findByUserId(user.id);
  if (!cart) {
    throw new NotFoundError('Корзина');
  }

  const cartItem = cart.cartItems?.find((item) => Number(item.bookId) === Number(deleteDTO.bookId));
  if (!cartItem) {
    throw new NotFoundError(`Книга ${deleteDTO.bookId} в корзине`);
  }

  if (cartItem.quantity > 1) {
    cartItem.quantity -= 1;
    await cartItemRepository.save(cartItem);
  } else {
    await cartItemRepository.delete(cartItem);
  }

  cart.updatedAt = new Date();
  await cartRepository.save(cart);

  const freshCart = await cartRepository.findByUserId(user.id);
  return mapCartToDTO(freshCart);
};

const deleteItemFromCart = async (username, payload) => {
  const deleteDTO = buildDeleteFromCartDTO(payload);
  const user = await ensureUser(username);
  const cart = await cartRepository.findByUserId(user.id);
  if (!cart) {
    throw new NotFoundError('Корзина');
  }

  const cartItem = cart.cartItems?.find((item) => Number(item.bookId) === Number(deleteDTO.bookId));
  if (!cartItem) {
    throw new NotFoundError(`Книга ${deleteDTO.bookId} в корзине`);
  }

  await cartItemRepository.delete(cartItem);
  cart.updatedAt = new Date();
  await cartRepository.save(cart);
};

const deleteCart = async (id) => {
  await cartRepository.deleteById(id);
};

module.exports = {
  addItemToCart,
  deleteCart,
  deleteItemFromCart,
  getUserCart,
  removeItemFromCart,
};

