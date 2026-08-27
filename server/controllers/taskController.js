import mongoose from "mongoose";
import Task from "../models/Task.js";
import User from "../models/User.js";

export const getTasks = async (req, res) => {
  const { search = "", status, priority, sort = "asc", page = 1, limit = 8 } = req.query;

  const filter = {};
  if (search) filter.title = { $regex: search, $options: "i" };
  if (status && status !== "All") filter.status = status;
  if (priority && priority !== "All") filter.priority = priority;

  const pageNumber = Math.max(Number(page) || 1, 1);
  const pageLimit = Math.min(Math.max(Number(limit) || 8, 1), 50);

  const [tasks, total] = await Promise.all([
    Task.find(filter)
      .populate("assignedUser", "name email")
      .populate("createdBy", "name email")
      .sort({ dueDate: sort === "desc" ? -1 : 1 })
      .skip((pageNumber - 1) * pageLimit)
      .limit(pageLimit),
    Task.countDocuments(filter)
  ]);

  res.json({
    tasks,
    total,
    page: pageNumber,
    pages: Math.max(Math.ceil(total / pageLimit), 1)
  });
};

export const getTask = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: "Task not found." });
  }
  const task = await Task.findById(req.params.id)
    .populate("assignedUser", "name email")
    .populate("createdBy", "name email");

  if (!task) return res.status(404).json({ message: "Task not found." });
  res.json(task);
};

export const createTask = async (req, res) => {
  const { title, description, priority, dueDate, status, assignedUser } = req.body;

  if (!title || !dueDate || !assignedUser) {
    return res.status(400).json({ message: "Title, due date and assigned user are required." });
  }

  const assignee = await User.findById(assignedUser);
  if (!assignee) return res.status(400).json({ message: "Assigned user does not exist." });

  const task = await Task.create({
    title,
    description,
    priority,
    dueDate,
    status,
    assignedUser,
    createdBy: req.user._id
  });

  res.status(201).json(await task.populate("assignedUser", "name email"));
};

export const updateTask = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: "Task not found." });
  }

  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found." });

  const allowed = ["title", "description", "priority", "dueDate", "status", "assignedUser"];
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) task[key] = req.body[key];
  });

  await task.save();
  res.json(await task.populate("assignedUser", "name email"));
};

export const deleteTask = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: "Task not found." });
  }

  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found." });

  res.json({ message: "Task deleted successfully." });
};

export const getUsers = async (req, res) => {
  const users = await User.find().select("name email").sort({ name: 1 });
  res.json(users);
};
