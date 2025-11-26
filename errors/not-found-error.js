const AppError = require('./app-error');

class NotFoundError extends AppError {
  constructor(resource = 'Resource', status = 404) {
    super(`${resource} not found`, status);
  }
}

module.exports = NotFoundError;

