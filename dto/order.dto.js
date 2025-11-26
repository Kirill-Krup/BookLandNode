const {
  ensureNumber,
  ensureString,
  mapCollection,
  pickRelation,
  toPlain,
} = require('./mapper-utils');
const { mapUserToProfileDTO } = require('./user.dto');
const { mapBookToSimpleDTO } = require('./book.dto');
const OrderStatus = require('../model/enums/order-status');
const PaymentMethod = require('../model/enums/payment-method');

const mapOrderItemToDTO = (orderItem) => {
  const plain = toPlain(orderItem);
  if (!plain) return null;

  const book = pickRelation(plain, 'book', 'Book');

  return {
    id: ensureNumber(plain.id),
    book: mapBookToSimpleDTO(book),
    quantity: ensureNumber(plain.quantity, 1),
    unitPrice: plain.unitPrice !== undefined ? Number(plain.unitPrice) : null,
    subtotal:
      plain.subtotal !== undefined && plain.subtotal !== null
        ? Number(plain.subtotal)
        : Number(
            (plain.quantity || 0) * (book?.price ?? plain.unitPrice ?? 0),
          ),
  };
};

const mapOrderToDTO = (order) => {
  const plain = toPlain(order);
  if (!plain) return null;

  const user = pickRelation(plain, 'user', 'User');
  const orderItems = mapCollection(
    plain.orderItems ?? plain.OrderItems,
    mapOrderItemToDTO,
  );

  return {
    id: ensureNumber(plain.id),
    user: mapUserToProfileDTO(user),
    orderDate: plain.orderDate ?? plain.order_date ?? null,
    totalAmount:
      plain.totalAmount !== undefined
        ? Number(plain.totalAmount)
        : plain.total_amount !== undefined
        ? Number(plain.total_amount)
        : null,
    status: plain.status ?? OrderStatus.PENDING,
    shippingAddress: plain.shippingAddress ?? plain.shipping_address ?? null,
    paymentMethod: plain.paymentMethod ?? plain.payment_method ?? null,
    trackingNumber: plain.trackingNumber ?? plain.tracking_number ?? null,
    orderItems,
  };
};

const mapOrdersToDTO = (orders = []) => orders.map(mapOrderToDTO);

const extractBookId = (item = {}) =>
  item.bookId ??
  item.book_id ??
  item.book?.id ??
  item.book?.bookId ??
  item.book?.book_id ??
  null;

const extractUnitPrice = (item = {}) =>
  item.unitPrice ??
  item.unit_price ??
  item.book?.price ??
  item.book?.unitPrice ??
  item.book?.unit_price ??
  null;

const buildOrderCreateDTO = (payload = {}) => {
  const items =
    payload.allItems ||
    payload.orderItems ||
    payload.items ||
    payload.cartItems ||
    [];

  return {
    userId: ensureNumber(payload.userId ?? payload.user_id),
    orderDate: payload.orderDate ?? payload.order_date ?? new Date(),
    totalAmount: ensureNumber(payload.totalAmount ?? payload.total_amount, 0),
    status: payload.status || OrderStatus.PENDING,
    shippingAddress: ensureString(
      payload.shippingAddress ?? payload.shipping_address,
    ),
    paymentMethod: payload.paymentMethod || payload.payment_method || PaymentMethod.PURSE,
    trackingNumber: payload.trackingNumber ?? payload.tracking_number ?? null,
    items: items.map((item) => ({
      bookId: ensureNumber(extractBookId(item)),
      quantity: ensureNumber(item.quantity, 1),
      unitPrice: ensureNumber(extractUnitPrice(item)),
    })),
  };
};

const buildOrderStatusUpdateDTO = (payload = {}) => ({
  status: payload.status || OrderStatus.PENDING,
  trackingNumber: payload.trackingNumber ?? payload.tracking_number ?? null,
});

module.exports = {
  buildOrderCreateDTO,
  buildOrderStatusUpdateDTO,
  mapOrderItemToDTO,
  mapOrderToDTO,
  mapOrdersToDTO,
};

