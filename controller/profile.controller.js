const userService = require('../service/user.service');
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

const getProfile = async (req, res, next) => {
  try {
    const username = requireUsername(req);
    const profile = await userService.getProfileByLogin(username);
    res.status(200).json(profile);
  } catch (error) {
    next(error);
  }
};

const getAllProfileInfo = async (req, res, next) => {
  try {
    const username = requireUsername(req);
    const profile = await userService.getAllProfileByLogin(username);
    res.status(200).json(profile);
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const username = requireUsername(req);
    const profile = await userService.updateUser(username, req.body);
    res.status(200).json(profile);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProfileInfo,
  getProfile,
  updateProfile,
};

