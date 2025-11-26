const { Sequelize } = require('sequelize');
const initModels = require('../model');
const runMigrations = require('../utils/run-migrations');

const {
  DB_NAME = 'bookland',
  DB_USER = 'postgres',
  DB_PASS = '12345',
  DB_HOST = 'localhost',
  DB_PORT = 5432,
  DB_LOGGING = 'false',
  DB_SSL = 'false',
} = process.env;

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  port: Number(DB_PORT),
  dialect: 'postgres',
  logging: DB_LOGGING === 'true' ? console.log : false,
  define: {
    underscored: false,
  },
  dialectOptions:
    DB_SSL === 'true'
      ? {
          ssl: {
            require: true,
            rejectUnauthorized: false,
          },
        }
      : {},
});

const models = initModels(sequelize);

const connectDatabase = async ({ shouldRunMigrations = false } = {}) => {
  await sequelize.authenticate();

  if (shouldRunMigrations) {
    await runMigrations(sequelize);
  }

  return models;
};

module.exports = {
  connectDatabase,
  models,
  runMigrations,
  sequelize,
};

