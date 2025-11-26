const fs = require('fs');
const path = require('path');

const migrationFiles = [
  '001-create-tables.sql',
  '002-add-constraints.sql',
  '003-seed-data.sql',
];

const loadSql = (filename) => {
  const filePath = path.join(__dirname, '..', 'migrations', filename);
  return fs.readFileSync(filePath, 'utf8');
};

const runMigrations = async (sequelize, logger = console) => {
  for (const file of migrationFiles) {
    const sql = loadSql(file);
    logger.info?.(`Applying migration ${file}...`);
    await sequelize.query(sql);
    logger.info?.(`Migration ${file} applied`);
  }
};

module.exports = runMigrations;

