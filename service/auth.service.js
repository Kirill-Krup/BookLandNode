const {
  buildAuthResponseDTO,
  buildUserLoginDTO,
  buildUserRegistrationDTO,
  mapUserToProfileDTO,
} = require('../dto/user.dto');
const { userRepository } = require('../repository');
const { generateToken } = require('../utils/jwt-provider');
const { comparePassword, hashPassword } = require('../utils/password');
const NotFoundError = require('../errors/not-found-error');
const UnauthorizedError = require('../errors/unauthorized-error');
const ConflictError = require('../errors/conflict-error');

const login = async (payload) => {
  const loginDTO = buildUserLoginDTO(payload);
  const user = await userRepository.findByLoginOrEmail(loginDTO.str);

  if (!user) {
    throw new NotFoundError(`User ${loginDTO.str}`);
  }

  const isValid = await comparePassword(loginDTO.password, user.password);
  if (!isValid) {
    throw new UnauthorizedError('Неверный логин или пароль');
  }

  const token = generateToken({ sub: user.login, role: user.role || 'USER' });
  return buildAuthResponseDTO(token, user);
};

const register = async (payload) => {
  const registrationDTO = buildUserRegistrationDTO(payload);

  if (await userRepository.existsByLogin(registrationDTO.login)) {
    throw new ConflictError('Пользователь с таким логином уже существует');
  }

  if (await userRepository.existsByEmail(registrationDTO.email)) {
    throw new ConflictError('Пользователь с таким email уже существует');
  }

  const user = await userRepository.create({
    login: registrationDTO.login,
    email: registrationDTO.email,
    firstName: registrationDTO.firstName,
    lastName: registrationDTO.lastName,
    phone: registrationDTO.phone,
    deliveryAddress: registrationDTO.deliveryAddress,
    password: await hashPassword(registrationDTO.password),
    registrationDate: new Date(),
    wallet: 0,
  });

  const token = generateToken({ sub: user.login, role: user.role || 'USER' });
  return buildAuthResponseDTO(token, user);
};

module.exports = {
  login,
  register,
};

