// routes/taskRoutes.js
const express = require("express");
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createTask); // Create
router.get("/", protect, getTasks); // Read all
router.get("/:id", protect, getTaskById); // Read one
router.put("/:id", protect, updateTask); // Update
router.delete("/:id", protect, deleteTask); // Delete

module.exports = router;
