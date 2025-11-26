const path = require('path');
const express = require('express');
const cookieParser = require('cookie-parser');
const routes = require('./routes');
const { connectDatabase } = require('./configuration/database');
const AppError = require('./errors/app-error');
const { attachUser } = require('./middleware/auth');

const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(attachUser);

app.use(express.static(path.join(__dirname, 'resources', 'public')));
app.use(routes);

app.get('/', (req, res) => {
  res.redirect('/HTML/home.html');
});

app.use((req, res, next) => {
  next(new AppError('Not Found', 404));
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || 'Internal Server Error',
    error: err.message || 'Internal Server Error',
    status,
  });
});

const start = async () => {
  await connectDatabase({ shouldRunMigrations: false });
  app.listen(PORT, () => {
    console.log(`BookLandNode server running on port ${PORT}`);
  });
};

start().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

