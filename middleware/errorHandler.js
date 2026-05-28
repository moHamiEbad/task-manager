function errorHandler(err, req, res, next) {

    const statusCode = err.statusCode || 500;
    const isExpected = err.isExpected === true;

    const response = {
        status: "error",
        message: isExpected ? err.message : "Internal server error",
    };

    const logJson = {
        message: err.message,
        statusCode,
        isExpected,
        method: req.method,
        url: req.originalUrl,
        stack: err.stack,
    };

    if (err.details) {
        response.details = err.details;
        logJson.details = err.details;
    }

    console.error(logJson);
    res.status(statusCode).json(response);
}

module.exports = errorHandler;