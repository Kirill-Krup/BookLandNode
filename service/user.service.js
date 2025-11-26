const {
  buildCreateUserActivityDTO,
  buildUpdateUserDTO,
  mapUserToAllProfileDTO,
  mapUserToProfileDTO,
} = require('../dto/user.dto');
const { userRepository, userActivityRepository } = require('../repository');
const NotFoundError = require('../errors/not-found-error');

const ensureUser = async (loginOrId) => {
  const user =
    typeof loginOrId === 'number'
      ? await userRepository.findById(loginOrId)
      : await userRepository.findByLogin(loginOrId);
  if (!user) {
    throw new NotFoundError('Пользователь');
  }
  return user;
};

const getProfileByLogin = async (login) => {
  const user = await ensureUser(login);
  return mapUserToProfileDTO(user);
};

const getAllProfileByLogin = async (login) => {
  const user = await ensureUser(login);
  return mapUserToAllProfileDTO(user);
};

const updateUser = async (login, payload) => {
  const user = await ensureUser(login);
  const dto = buildUpdateUserDTO({ ...payload, id: user.id });
  const updated = await userRepository.updateById(user.id, {
    firstName: dto.firstName,
    lastName: dto.lastName,
    email: dto.email,
    phone: dto.phone,
    deliveryAddress: dto.deliveryAddress,
  });
  return mapUserToAllProfileDTO(updated);
};

const getAllUsers = async () => {
  const users = await userRepository.findAll();
  return users.map(mapUserToProfileDTO);
};

const blockUserById = async (id) => {
  const user = await ensureUser(Number(id));
  const updated = await userRepository.updateById(user.id, { isBlocked: true });
  return mapUserToProfileDTO(updated);
};

const unBlockUserById = async (id) => {
  const user = await ensureUser(Number(id));
  const updated = await userRepository.updateById(user.id, { isBlocked: false });
  return mapUserToProfileDTO(updated);
};

const deleteUserById = async (id) => {
  await userRepository.deleteById(id);
};

const createNewActivity = async (payload) => {
  const dto = buildCreateUserActivityDTO(payload);
  const user = await ensureUser(Number(dto.userId));
  await userActivityRepository.create({
    userId: dto.userId,
    type: dto.activityType,
    description: dto.activityDescription,
  });
  return mapUserToProfileDTO(user);
};

module.exports = {
  blockUserById,
  createNewActivity,
  deleteUserById,
  getAllProfileByLogin,
  getAllUsers,
  getProfileByLogin,
  unBlockUserById,
  updateUser,
};

