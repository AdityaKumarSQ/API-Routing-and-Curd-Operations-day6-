const errorHandler = (err, req, res, next) => {

    console.error(err.message);

    if (res.headersSent) {
        return next(err);
    }

    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid MongoDB ID"
        });
    }

    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Duplicate value already exists"
        });
    }

    res.status(err.status || 500).json({
        success: false,
        message: "Request failed"
    });
};

module.exports = errorHandler;