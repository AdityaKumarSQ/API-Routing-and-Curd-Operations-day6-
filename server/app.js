const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const connectDB = require("./config/db.js");

// Routes
const userRoutes = require("./routes/user.route");
const taskRoutes = require("./routes/task.route");

// Middleware
const logger = require("./middleware/logger");
const limiter = require("./middleware/rateLimiter");
const errorHandler = require("./middleware/errorHandlers");
const auth = require("./middleware/auth");

const app = express();

// Global middleware
app.use(logger);
app.use(limiter);

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health route
app.get("/", (req, res) => {
    res.send("Server is Running");
});

// Protected routes
app.use("/api/users", auth, userRoutes);
app.use("/api/tasks", auth, taskRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Error handler (Always register last)
app.use(errorHandler);

// Server start
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is Running on port ${PORT}`);
    });
};

startServer();