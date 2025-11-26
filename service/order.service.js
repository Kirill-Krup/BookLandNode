const {
  buildOrderCreateDTO,
  buildOrderStatusUpdateDTO,
  mapOrderToDTO,
  mapOrdersToDTO,
} = require('../dto/order.dto');
const {
  orderRepository,
  orderItemRepository,
  userRepository,
  bookRepository,
} = require('../repository');
const OrderStatus = require('../model/enums/order-status');
const PaymentMethod = require('../model/enums/payment-method');
const NotFoundError = require('../errors/not-found-error');
const BadRequestError = require('../errors/bad-request-error');

const generateTrackingNumber = () =>
  `TRK${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

const normalizeOrderItems = async (items = []) => {
  if (!items.length) {
    throw new BadRequestError('Корзина пуста');
  }

  const normalized = [];

  for (const item of items) {
    if (!item.bookId) {
      throw new BadRequestError('Не удалось определить книгу в заказе');
    }

    const book = await bookRepository.findById(item.bookId);
    if (!book) {
      throw new NotFoundError(`Книга ${item.bookId}`);
    }

    const unitPrice =
      item.unitPrice !== null && item.unitPrice !== undefined
        ? Number(item.unitPrice)
        : Number(book.price ?? 0);

    normalized.push({
      bookId: item.bookId,
      quantity: item.quantity || 1,
      unitPrice: unitPrice || 0,
    });
  }

  return normalized;
};

const createOrder = async (username, payload) => {
  const dto = buildOrderCreateDTO(payload);
  const user = await userRepository.findByLogin(username);

  if (!user) {
    throw new NotFoundError(`Пользователь ${username}`);
  }

  const normalizedItems = await normalizeOrderItems(dto.items);
  const calculatedTotal = normalizedItems.reduce(
    (sum, item) => sum + Number(item.unitPrice || 0) * Number(item.quantity || 0),
    0,
  );
  const totalAmount =
    dto.totalAmount && dto.totalAmount > 0 ? dto.totalAmount : calculatedTotal;

  if (totalAmount <= 0) {
    throw new BadRequestError('Сумма заказа должна быть больше нуля');
  }

  if (Number(user.wallet || 0) < Number(totalAmount || 0)) {
    throw new BadRequestError('Недостаточно средств на балансе');
  }

  const order = await orderRepository.create({
    userId: user.id,
    totalAmount,
    status: OrderStatus.PENDING,
    shippingAddress: dto.shippingAddress,
    paymentMethod: dto.paymentMethod || PaymentMethod.PURSE,
    trackingNumber: generateTrackingNumber(),
  });

  // Получаем ID заказа (Sequelize модель может иметь id в разных местах)
  let orderId;
  if (order) {
    if (typeof order.get === 'function') {
      orderId = order.get('id');
    } else if (order.id !== undefined) {
      orderId = order.id;
    } else if (order.dataValues && order.dataValues.id !== undefined) {
      orderId = order.dataValues.id;
    }
  }
  
  if (!orderId) {
    throw new BadRequestError('Не удалось создать заказ: ID не определен');
  }

  // Убеждаемся, что есть элементы для добавления
  if (!normalizedItems || normalizedItems.length === 0) {
    throw new BadRequestError('Нет товаров для добавления в заказ');
  }

  // Создаем order items
  const orderItemsData = normalizedItems.map((item) => ({
    orderId: orderId,
    bookId: item.bookId,
    quantity: item.quantity || 1,
    unitPrice: item.unitPrice || 0,
  }));

  // Сохраняем order items
  const createdItems = await orderItemRepository.bulkCreate(orderItemsData);
  
  if (!createdItems || createdItems.length === 0) {
    throw new BadRequestError('Не удалось добавить товары в заказ');
  }

  user.wallet = Number(user.wallet || 0) - Number(totalAmount || 0);
  await userRepository.updateById(user.id, { wallet: user.wallet });

  // Получаем созданный заказ с order items
  const created = await orderRepository.findById(orderId);
  if (!created) {
    throw new NotFoundError(`Заказ ${orderId}`);
  }
  
  return mapOrderToDTO(created);
};

const deleteOrder = async (id) => {
  const order = await orderRepository.findById(id);
  if (!order) {
    throw new NotFoundError(`Заказ ${id}`);
  }
  const user = await userRepository.findById(order.userId);
  if (user) {
    user.wallet = Number(user.wallet || 0) + Number(order.totalAmount || 0);
    await userRepository.updateById(user.id, { wallet: user.wallet });
  }
  await orderRepository.deleteById(id);
};

const getAllActiveOrders = async (username) => {
  const user = await userRepository.findByLogin(username);
  if (!user) {
    throw new NotFoundError(`Пользователь ${username}`);
  }
  const orders = await orderRepository.getOrdersByUserId(user.id);
  const active = orders.filter((order) =>
    [OrderStatus.PENDING, OrderStatus.PROCESSING, OrderStatus.SHIPPED].includes(order.status),
  );
  return mapOrdersToDTO(active);
};

const getMyHistory = async (username) => {
  const user = await userRepository.findByLogin(username);
  if (!user) {
    throw new NotFoundError(`Пользователь ${username}`);
  }
  const orders = await orderRepository.getOrdersByUserId(user.id);
  const history = orders.filter((order) =>
    [OrderStatus.CANCELLED, OrderStatus.DELIVERED].includes(order.status),
  );
  return mapOrdersToDTO(history);
};

const getOrderDetails = async (id) => {
  const order = await orderRepository.findById(id);
  if (!order) {
    throw new NotFoundError(`Заказ ${id}`);
  }
  return mapOrderToDTO(order);
};

const getAllOrders = async () => {
  const orders = await orderRepository.findAll();
  return mapOrdersToDTO(orders);
};

const updateOrderStatus = async (id, payload) => {
  const order = await orderRepository.findById(id);
  if (!order) {
    throw new NotFoundError(`Заказ ${id}`);
  }

  const dto = buildOrderStatusUpdateDTO(payload);
  order.status = dto.status || OrderStatus.DELIVERED;
  order.trackingNumber = dto.trackingNumber || order.trackingNumber;
  await orderRepository.save(order);

  const updated = await orderRepository.findById(id);
  return mapOrderToDTO(updated);
};

module.exports = {
  createOrder,
  deleteOrder,
  getAllActiveOrders,
  getAllOrders,
  getMyHistory,
  getOrderDetails,
  updateOrderStatus,
};

