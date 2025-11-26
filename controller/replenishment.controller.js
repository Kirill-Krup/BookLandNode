const replenishmentService = require('../service/replenishment.service');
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

const createReplenishment = async (req, res, next) => {
  try {
    const username = requireUsername(req);
    const dto = await replenishmentService.createReplenishment(username, req.body);
    res.status(201).json(dto);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createReplenishment,
};

