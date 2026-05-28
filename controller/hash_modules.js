const bcrypt = require("bcryptjs");

const SALT_ROUNDS = 10;

async function hash(text) {
    return await bcrypt.hash(text, SALT_ROUNDS);
}

async function compare(text1, text2) {
    return await bcrypt.compare(text1, text2);
}

module.exports = {
    hash,
    compare,
}