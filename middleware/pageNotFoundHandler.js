const AppError = require("../model/AppError");


function pageNotFoundHandler(req, res, next) {
    next(
        new AppError(
            `Cannot ${req.method} ${req.originalUrl}`,
            404,
            true
        )
    );
}

module.exports = pageNotFoundHandler;