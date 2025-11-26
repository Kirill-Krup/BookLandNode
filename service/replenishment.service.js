const {
  buildReplenishmentCreateDTO,
  mapReplenishmentToDTO,
} = require('../dto/replenishment.dto');
const { replenishmentRepository, userRepository } = require('../repository');
const NotFoundError = require('../errors/not-found-error');

const createReplenishment = async (username, payload) => {
  const dto = buildReplenishmentCreateDTO(payload);
  const user = await userRepository.findByLogin(username);
  if (!user) {
    throw new NotFoundError(`Пользователь ${username}`);
  }

  user.wallet = Number(user.wallet || 0) + Number(dto.amount || 0);
  await userRepository.updateById(user.id, { wallet: user.wallet });

  const replenishment = await replenishmentRepository.create({
    userId: user.id,
    amount: dto.amount,
    paymentMethod: dto.paymentMethod,
    status: dto.status,
  });

  return mapReplenishmentToDTO(replenishment);
};

module.exports = {
  createReplenishment,
};

