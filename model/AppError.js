class AppError extends Error {
    constructor(message, statusCode, details) {
        super(message);

        this.statusCode = statusCode;
        this.details = details;
        this.isExpected = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;