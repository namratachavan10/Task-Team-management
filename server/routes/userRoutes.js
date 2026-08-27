import express from "express";
import { protect } from "../middleware/auth.js";
import { getUsers } from "../controllers/taskController.js";

const router = express.Router();
router.get("/", protect, getUsers);

export default router;
