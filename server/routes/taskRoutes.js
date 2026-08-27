import express from "express";
import { protect } from "../middleware/auth.js";
import {
  createTask,
  deleteTask,
  getTask,
  getTasks,
  updateTask
} from "../controllers/taskController.js";

const router = express.Router();

router.use(protect);
router.get("/", getTasks);
router.get("/:id", getTask);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
