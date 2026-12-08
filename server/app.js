const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const connectDB = require("./config/db.js");
const userRoutes = require("./routes/user.route");
const taskRoutes = require("./routes/task.route");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Server is Running");
});
// Register Routes
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);



const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is Running on port ${PORT}`);
  });
};

startServer();
