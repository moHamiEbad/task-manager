const jwt = require("jsonwebtoken");
const AppError = require("../model/AppError");
const {jwtExpiresIn, jwtSecret} = require("../config/config");

function createAccessToken(user) {
    return jwt.sign(
        {
            sub: String(user.id),
            username: user.username,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: jwtExpiresIn,
        }
    );
}

function verifyAccessToken(token) {
    try {
        return jwt.verify(token, jwtSecret);
    } catch (err) {
        throw new AppError("Invalid or expired login session", 401);
    }
}

module.exports = {
    createAccessToken,
    verifyAccessToken,
};