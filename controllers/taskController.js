import Task from "../models/Task.js";
import { getTodayRange } from "../utils/dateHelper.js";

/**
 * Create a new task
 * @route POST /api/tasks
 */
export const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to create task",
      error: process.env.NODE_ENV === "development" ? error : undefined,
    });
  }
};

/**
 * Get all tasks with optional filtering
 * @route GET /api/tasks
 */
export const getAllTasks = async (req, res) => {
  try {
    const { completed, priority, sortBy = "dueDate", order = "asc" } = req.query;

    const filter = {};
    if (completed !== undefined) {
      filter.completed = completed === "true";
    }
    if (priority) {
      filter.priority = priority;
    }

    const sortOrder = order === "desc" ? -1 : 1;
    const tasks = await Task.find(filter).sort({ [sortBy]: sortOrder });

    res.json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
      error: error.message,
    });
  }
};

/**
 * Get today's tasks
 * @route GET /api/tasks/today
 */
export const getTodayTasks = async (req, res) => {
  try {
    const { start, end } = getTodayRange();
    const tasks = await Task.find({
      dueDate: { $gte: start, $lte: end },
    }).sort({ dueDate: 1 });

    res.json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch today's tasks",
      error: error.message,
    });
  }
};

/**
 * Get a single task by ID
 * @route GET /api/tasks/:id
 */
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch task",
      error: error.message,
    });
  }
};

/**
 * Update a task
 * @route PUT /api/tasks/:id
 */
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update task",
      error: error.message,
    });
  }
};

/**
 * Mark task as complete
 * @route PATCH /api/tasks/:id/complete
 */
export const completeTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    if (task.completed) {
      return res.status(400).json({
        success: false,
        message: "Task is already completed",
      });
    }

    await task.markComplete();

    res.json({
      success: true,
      message: "Task marked as complete",
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to complete task",
      error: error.message,
    });
  }
};

/**
 * Delete a task
 * @route DELETE /api/tasks/:id
 */
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.json({
      success: true,
      message: "Task deleted successfully",
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete task",
      error: error.message,
    });
  }
};

/**
 * Get overdue tasks
 * @route GET /api/tasks/overdue
 */
export const getOverdueTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      completed: false,
      dueDate: { $lt: new Date() },
    }).sort({ dueDate: 1 });

    res.json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch overdue tasks",
      error: error.message,
    });
  }
};

/**
 * Get upcoming tasks (next 7 days by default)
 * @route GET /api/tasks/upcoming
 */
export const getUpcomingTasks = async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 7;
    const tasks = await Task.getUpcomingTasks(days);

    res.json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch upcoming tasks",
      error: error.message,
    });
  }
};
