const authService = require('../service/auth.service');

const setAuthCookie = (res, token, options = {}) => {
  res.cookie('jwt', token, {
    httpOnly: true,
    secure: false,
    maxAge: 24 * 60 * 60 * 1000,
    path: '/',
    sameSite: 'lax',
    ...options,
  });
};

const login = async (req, res, next) => {
  try {
    const authResponse = await authService.login(req.body);
    setAuthCookie(res, authResponse.token);
    res.status(200).json(authResponse.user);
  } catch (error) {
    next(error);
  }
};

const register = async (req, res, next) => {
  try {
    const authResponse = await authService.register(req.body);
    setAuthCookie(res, authResponse.token);
    res.status(200).json(authResponse);
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    res.clearCookie('jwt', {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
    });
    res.sendStatus(204);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  login,
  register,
  logout,
};

