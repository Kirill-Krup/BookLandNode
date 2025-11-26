const bcrypt = require('bcryptjs');

const hashPassword = async (password) => bcrypt.hash(password, 10);

const comparePassword = async (raw, hashed) => bcrypt.compare(raw, hashed);

module.exports = {
  comparePassword,
  hashPassword,
};

