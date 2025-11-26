const { connectDatabase, runMigrations, sequelize } = require('../configuration/database');

const migrate = async () => {
  await connectDatabase();
  await runMigrations(sequelize);
  console.log('Migrations applied successfully');
  process.exit(0);
};

migrate().catch((error) => {
  console.error('Migration failed:', error);
  process.exit(1);
});

