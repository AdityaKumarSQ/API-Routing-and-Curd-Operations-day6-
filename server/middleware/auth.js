const auth = (req, res, next) => {

    const apiKey = req.headers["x-api-key"];
console.log("Header received:", Boolean(apiKey));
console.log("ENV key loaded:", Boolean(process.env.API_KEY));
console.log("Keys match:", apiKey === process.env.API_KEY);
    if (!process.env.API_KEY || apiKey !== process.env.API_KEY) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized Access"
        });
    }

    next();
};

module.exports = auth;