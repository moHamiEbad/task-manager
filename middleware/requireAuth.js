const AppError = require("../model/AppError");
const {verifyAccessToken} = require("../utils/jwt")

function requireAuth(req, res, next) {
    const token = req.cookies?.accessToken;

    if (!token) {
        return next(new AppError("You must log in first", 401, true));
    }

    const payload = verifyAccessToken(token);

    req.user = {
        id: Number(payload.sub),
        username: payload.username,
    };

    next();
}

module.exports = requireAuth;