const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 3
        },
        description: {
            type: String,
            trim: true
        },
        status: {
            type: String,
            enum: ["pending", "in-progress", "completed"],
            default: "pending"
        },
        priority: {
            type: String,
            enum: ["low", "medium", "high"],
            default: "medium"
        }
    },
    {
        timestamps: {
            createdAt: "created_at",
            updatedAt: "updated_at"
        }
    }
);

// Database indexes
taskSchema.index({ userId: 1 });
taskSchema.index({ status: 1 });
taskSchema.index({ priority: 1 });

// Mongoose middleware
taskSchema.pre("save", function () {
    console.log("Saving task:", this.title);
});

taskSchema.post("save", function (doc) {
    console.log("Task saved successfully:", doc._id);
});
taskSchema.pre("find", function () {
    console.log("Finding tasks:", this.getFilter());
});

taskSchema.pre("findOne", function () {
    console.log("Finding single task:", this.getFilter());
});

taskSchema.pre("updateOne", function () {
    console.log("Updating task:", this.getFilter());
});

taskSchema.pre("updateMany", function () {
    console.log("Updating multiple tasks:", this.getFilter());
});

taskSchema.pre("deleteOne", function () {
    console.log("Deleting task:", this.getFilter());
});

taskSchema.pre("deleteMany", function () {
    console.log("Deleting multiple tasks:", this.getFilter());
});

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;