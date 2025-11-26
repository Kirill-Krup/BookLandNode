const jwt = require('jsonwebtoken');

const {
  JWT_SECRET = 'bookland-secure-jwt-key-2024-with-min-32-chars-length',
  JWT_EXPIRATION = '84000000',
} = process.env;

const expiresInSeconds = (() => {
  const parsed = Number(JWT_EXPIRATION);
  if (Number.isNaN(parsed)) {
    return JWT_EXPIRATION;
  }
  return Math.floor(parsed / 1000);
})();

const generateToken = (payload) =>
  jwt.sign(payload, JWT_SECRET, { expiresIn: expiresInSeconds });

const verifyToken = (token) => jwt.verify(token, JWT_SECRET);

module.exports = {
  generateToken,
  verifyToken,
};

