const jwtSecret = process.env.JWT_SECRET;
const jwtExpiresIn = process.env.JWT_EXPIRES_IN;

if (!jwtSecret) {
    throw new Error("JWT_SECRET is missing from environment variables");
} else if (!jwtExpiresIn) {
    throw new Error("JWT_EXPIRES is missing from environment variables");
}

const accessTokenCookieMaxAgeDays = Number(
    process.env.ACCESS_TOKEN_COOKIE_MAX_AGE_DAYS
);

module.exports = {
    jwtSecret,
    jwtExpiresIn,

    accessTokenCookieMaxAgeMs:
        accessTokenCookieMaxAgeDays * 24 * 60 * 60 * 1000,
};