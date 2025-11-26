const {
  ensureNumber,
  ensureString,
  pickRelation,
  toPlain,
} = require('./mapper-utils');
const { mapUserToProfileDTO } = require('./user.dto');
const PaymentMethod = require('../model/enums/payment-method');
const ReplenishmentStatus = require('../model/enums/replenishment-status');

const mapReplenishmentToDTO = (replenishment) => {
  const plain = toPlain(replenishment);
  if (!plain) return null;

  const user = pickRelation(plain, 'user', 'User');

  return {
    id: plain.id ?? null,
    user: mapUserToProfileDTO(user),
    amount: plain.amount !== undefined ? Number(plain.amount) : null,
    replenishmentDate:
      plain.replenishmentDate ?? plain.replenishment_date ?? null,
    paymentMethod: plain.paymentMethod ?? plain.payment_method ?? null,
    status: plain.status ?? ReplenishmentStatus.COMPLETED,
  };
};

const buildReplenishmentCreateDTO = (payload = {}) => ({
  userId: ensureNumber(payload.userId ?? payload.user_id),
  amount: ensureNumber(payload.amount),
  paymentMethod: payload.paymentMethod || payload.payment_method || PaymentMethod.PURSE,
  status: payload.status || ReplenishmentStatus.COMPLETED,
});

module.exports = {
  buildReplenishmentCreateDTO,
  mapReplenishmentToDTO,
};

