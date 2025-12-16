import express from "express";
import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTodayTasks,
  completeTask,
  getOverdueTasks,
  getUpcomingTasks,
} from "../controllers/taskController.js";

const router = express.Router();

// Special routes 
router.get("/today", getTodayTasks);
router.get("/overdue", getOverdueTasks);
router.get("/upcoming", getUpcomingTasks);

// General CRUD routes
router
  .route("/")
  .get(getAllTasks) // GET /api/tasks - Get all tasks with optional filtering
  .post(createTask); // POST /api/tasks - Create a new task

router
  .route("/:id")
  .get(getTaskById) // GET /api/tasks/:id - Get single task
  .put(updateTask) // PUT /api/tasks/:id - Update task
  .delete(deleteTask); // DELETE /api/tasks/:id - Delete task

// Task completion route
router.patch("/:id/complete", completeTask); // PATCH /api/tasks/:id/complete

export default router;
