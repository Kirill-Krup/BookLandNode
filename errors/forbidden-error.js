const AppError = require('./app-error');

class ForbiddenError extends AppError {
  constructor(message = 'Недостаточно прав') {
    super(message, 403);
  }
}

module.exports = ForbiddenError;

