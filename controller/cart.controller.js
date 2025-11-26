const cartService = require('../service/cart.service');
const BadRequestError = require('../errors/bad-request-error');

const extractUsername = (req) =>
  req.user?.login || req.user?.name || req.auth?.name || req.body?.username || req.query?.username;

const requireUsername = (req) => {
  const username = extractUsername(req);
  if (!username) {
    throw new BadRequestError('Не удалось определить текущего пользователя');
  }
  return username;
};

const getUserCart = async (req, res, next) => {
  try {
    const username = requireUsername(req);
    const cart = await cartService.getUserCart(username);
    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

const addItem = async (req, res, next) => {
  try {
    const username = requireUsername(req);
    const cart = await cartService.addItemToCart(username, req.body);
    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

const removeItem = async (req, res, next) => {
  try {
    const username = requireUsername(req);
    const cart = await cartService.removeItemFromCart(username, req.body);
    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

const deleteItem = async (req, res, next) => {
  try {
    const username = requireUsername(req);
    await cartService.deleteItemFromCart(username, req.body);
    res.sendStatus(200);
  } catch (error) {
    next(error);
  }
};

const deleteCart = async (req, res, next) => {
  try {
    await cartService.deleteCart(Number(req.params.id));
    res.sendStatus(200);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addItem,
  deleteCart,
  deleteItem,
  getUserCart,
  removeItem,
};

