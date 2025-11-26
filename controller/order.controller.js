const orderService = require('../service/order.service');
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

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getAllOrders();
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

const getAllMyActiveOrders = async (req, res, next) => {
  try {
    const username = requireUsername(req);
    const orders = await orderService.getAllActiveOrders(username);
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

const getOrderDetails = async (req, res, next) => {
  try {
    const order = await orderService.getOrderDetails(Number(req.params.id));
    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};

const getMyOrdersHistory = async (req, res, next) => {
  try {
    const username = requireUsername(req);
    const orders = await orderService.getMyHistory(username);
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

const newOrder = async (req, res, next) => {
  try {
    const username = requireUsername(req);
    const order = await orderService.createOrder(username, req.body);
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

const deleteOrder = async (req, res, next) => {
  try {
    await orderService.deleteOrder(Number(req.params.id));
    res.sendStatus(204);
  } catch (error) {
    next(error);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await orderService.updateOrderStatus(Number(req.params.id), req.body);
    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  deleteOrder,
  getAllMyActiveOrders,
  getAllOrders,
  getMyOrdersHistory,
  getOrderDetails,
  newOrder,
  updateOrderStatus,
};

