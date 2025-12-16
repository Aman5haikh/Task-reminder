import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters long"],
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
      default: "",
    },
    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
      validate: {
        validator: function (value) {
          return value >= new Date();
        },
        message: "Due date cannot be in the past",
      },
    },
    completed: {
      type: Boolean,
      default: false,
    },
    priority: {
      type: String,
      enum: {
        values: ["low", "medium", "high"],
        message: "{VALUE} is not a valid priority",
      },
      default: "medium",
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual property: check if task is overdue
taskSchema.virtual("isOverdue").get(function () {
  return !this.completed && this.dueDate < new Date();
});

// Index for faster queries
taskSchema.index({ completed: 1, dueDate: 1 });
taskSchema.index({ title: "text", description: "text" });

// Instance method: mark task as complete
taskSchema.methods.markComplete = function () {
  this.completed = true;
  return this.save();
};

// Static method: get upcoming tasks
taskSchema.statics.getUpcomingTasks = function (days = 7) {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + days);

  return this.find({
    completed: false,
    dueDate: { $lte: futureDate, $gte: new Date() },
  }).sort({ dueDate: 1 });
};

const Task = mongoose.model("Task", taskSchema);

export default Task;
