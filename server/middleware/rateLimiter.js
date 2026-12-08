
const { rateLimit } = require("express-rate-limit");

const limiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 5,

    message: {
        success: false,
        message: "Too many requests. Try again later."
    }
});

module.exports = limiter;