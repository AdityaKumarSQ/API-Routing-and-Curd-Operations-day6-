
const express = require("express");

const { createUser,getallUser,getUser} = require("../controller/user.controller");
const {getUserTasks} = require("../controller/task.controller");

const router = express.Router();

router.post("/", createUser);
router.get("/", getallUser);
router.get("/:id", getUser);

// Nested Route
router.get("/:id/tasks", getUserTasks);

module.exports = router;