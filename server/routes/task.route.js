const express = require("express");

const {
    createTask,
    getTask,
    getAllTasks,
    updateTask,
    updateManyTasks,
    deleteTask,
    deleteManyTasks
} = require("../controller/task.controller");

const router = express.Router();

// Create Task
router.post("/", createTask);

// Get All Tasks
router.get("/", getAllTasks);

// Bulk Operations
router.patch("/bulk", updateManyTasks);
router.delete("/bulk", deleteManyTasks);

// Single Task Operations
router.get("/:id", getTask);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
