const Task = require("../model/task.model");
const User = require("../model/user.model");
const mongoose=require("mongoose");

// 1. Create Task
const createTask = async (req, res, next) => {
    try {
        const { title, description, status, priority, userId } = req.body;

        if (!userId) {
            return res.status(400).json({
                message: "User ID is required"
            });
        }
    

        const user = await User.findOne({ _id: userId });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
            if (!mongoose.isObjectIdOrHexString(userId)) {
    return res.status(400).json({
        success: false,
        message: "Invalid User ID"
    });
}

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            userId
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });

    } catch (error) {
        console.error(error);
        next(error);
    }
};


// 2. Get Single Task
const getTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        const task = await Task.findOne({ _id: id });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            task
        });

    } catch (error) {
        console.error(error);
        next(error);
    }
};


// 3. Get All Tasks with Filtering
const getAllTasks = async (req, res, next) => {
    try {
        const { status, priority } = req.query;

        const filter = {};

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        const tasks = await Task.find(filter);

        res.status(200).json({
            success: true,
            total: tasks.length,
            tasks
        });

    } catch (error) {
        console.error(error);
        next(error);
    }
};


// 4. Update Single Task
const updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        const updates = {};

        const allowedFields = [
            "title",
            "description",
            "status",
            "priority"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields to update"
            });
        }

        const result = await Task.updateOne(
            { _id: id },
            { $set: updates },
            { runValidators: true }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Update request successful",
            matched: result.matchedCount,
            modified: result.modifiedCount
        });

    } catch (error) {
        console.error(error);
        next(error);
    }
};


// 5. Update Multiple Tasks
const updateManyTasks = async (req, res, next) => {
    try {
        const { oldStatus, newStatus } = req.body;

        if (
            typeof oldStatus !== "string" ||
            typeof newStatus !== "string" ||
            !oldStatus.trim() ||
            !newStatus.trim()
        ) {
            return res.status(400).json({
                message: "Both statuses are required"
            });
        }

        const result = await Task.updateMany(
            { status: oldStatus },
            { $set: { status: newStatus } },
            { runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "Bulk update completed",
            matched: result.matchedCount,
            modified: result.modifiedCount
        });

    } catch (error) {
        console.error(error);
        next(error);
    }
};


// 6. Delete Single Task
const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await Task.deleteOne({
            _id: id
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        console.error(error);
        next(error);
    }
};


// 7. Delete Multiple Tasks
const deleteManyTasks = async (req, res, next) => {
    try {
        const { status } = req.query;

        if (typeof status !== "string" || !status.trim()) {
            return res.status(400).json({
                message: "Status is required"
            });
        }

        const result = await Task.deleteMany({
            status
        });

        res.status(200).json({
            success: true,
            message: "Bulk deletion completed",
            deleted: result.deletedCount
        });

    } catch (error) {
        console.error(error);
        next(error);
    }
};


// 8. Get Tasks of a Specific User
const getUserTasks = async (req, res, next) => {
    try {
        const { id } = req.params;

        const user = await User.findOne({ _id: id });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const tasks = await Task.find({
            userId: id
        });

        res.status(200).json({
            success: true,
            total: tasks.length,
            tasks
        });

    } catch (error) {
        console.error(error);
        next(error);
    }
};


module.exports = {
    createTask,
    getTask,
    getAllTasks,
    updateTask,
    updateManyTasks,
    deleteTask,
    deleteManyTasks,
    getUserTasks
};