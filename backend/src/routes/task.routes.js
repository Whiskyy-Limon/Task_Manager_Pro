const express = require("express");
const { body, param, query } = require("express-validator");
const authMiddleware = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
} = require("../controllers/task.controller");

const router = express.Router();

const statusValues = ["pending", "in_progress", "completed"];
const priorityValues = ["low", "medium", "high"];

router.use(authMiddleware);

router.get(
  "/",
  [
    query("status").optional().isIn(statusValues),
    query("priority").optional().isIn(priorityValues),
    query("q").optional().trim().isLength({ min: 2, max: 80 }),
    query("dueFrom").optional().isISO8601().toDate(),
    query("dueTo").optional().isISO8601().toDate(),
  ],
  validate,
  getTasks
);

router.get("/stats", getTaskStats);

router.get(
  "/:id",
  [param("id").trim().notEmpty().isString()],
  validate,
  getTaskById
);

router.post(
  "/",
  [
    body("title").trim().notEmpty().isLength({ max: 120 }),
    body("description").optional().trim().isLength({ max: 1000 }),
    body("status").optional().isIn(statusValues),
    body("priority").optional().isIn(priorityValues),
    body("dueDate").optional().isISO8601().toDate(),
  ],
  validate,
  createTask
);

router.patch(
  "/:id",
  [
    param("id").trim().notEmpty().isString(),
    body("title").optional().trim().notEmpty().isLength({ max: 120 }),
    body("description").optional().trim().isLength({ max: 1000 }),
    body("status").optional().isIn(statusValues),
    body("priority").optional().isIn(priorityValues),
    body("dueDate").optional().isISO8601().toDate(),
  ],
  validate,
  updateTask
);

router.delete(
  "/:id",
  [param("id").trim().notEmpty().isString()],
  validate,
  deleteTask
);

module.exports = router;
