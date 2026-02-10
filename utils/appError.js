class AppError extends Error {
  constructor(message, statusCode, statusText, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.statusText = statusText;
    this.errors = errors;
    this.isOperational = true;
  }
}

module.exports = AppError;
