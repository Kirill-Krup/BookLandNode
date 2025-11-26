const UnauthorizedError = require('../errors/unauthorized-error');
const ForbiddenError = require('../errors/forbidden-error');
const { verifyToken } = require('../utils/jwt-provider');

const extractToken = (req) => {
  if (req.cookies?.jwt) {
    return req.cookies.jwt;
  }

  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }

  return null;
};

const attachUser = (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    return next();
  }

  try {
    const payload = verifyToken(token);
    req.user = {
      login: payload.sub,
      role: payload.role || 'USER',
    };
  } catch (err) {
    // токен невалиден – продолжаем без пользователя
  }

  return next();
};

const requireAuth = (req, res, next) => {
  if (!req.user) {
    return next(new UnauthorizedError('Требуется авторизация'));
  }
  return next();
};

const requireRole = (role) => (req, res, next) => {
  if (!req.user) {
    return next(new UnauthorizedError('Требуется авторизация'));
  }

  if ((req.user.role || 'USER') !== role) {
    return next(new ForbiddenError());
  }

  return next();
};

module.exports = {
  attachUser,
  requireAdmin: requireRole('ADMIN'),
  requireAuth,
};

