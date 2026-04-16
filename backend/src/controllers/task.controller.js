const { prisma } = require("../config/db");
const asyncHandler = require("../utils/asyncHandler");

const createTask = asyncHandler(async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;

  const task = await prisma.task.create({
    data: {
      title,
      description,
      status,
      priority,
      dueDate: dueDate ? new Date(dueDate) : null,
      userId: req.user.userId,
    },
  });

  return res.status(201).json({ task });
});

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, q, dueFrom, dueTo } = req.query;
  const where = { userId: req.user.userId };

  if (status) {
    where.status = status;
  }

  if (priority) {
    where.priority = priority;
  }

  if (q) {
    const safe = escapeRegex(q.trim());
    where.OR = [
      { title: { contains: safe, mode: "insensitive" } },
      { description: { contains: safe, mode: "insensitive" } },
    ];
  }

  if (dueFrom || dueTo) {
    where.dueDate = {};
    if (dueFrom) {
      where.dueDate.gte = new Date(dueFrom);
    }
    if (dueTo) {
      where.dueDate.lte = new Date(dueTo);
    }
  }

  const tasks = await prisma.task.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
  return res.json({ tasks });
});

const getTaskById = asyncHandler(async (req, res) => {
  const task = await prisma.task.findFirst({
    where: { id: req.params.id, userId: req.user.userId },
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.json({ task });
});

const updateTask = asyncHandler(async (req, res) => {
  const updates = req.body;

  const existing = await prisma.task.findFirst({
    where: { id: req.params.id, userId: req.user.userId },
  });

  if (!existing) {
    return res.status(404).json({ message: "Task not found" });
  }

  const task = await prisma.task.update({
    where: { id: req.params.id },
    data: {
      ...updates,
      dueDate: updates.dueDate ? new Date(updates.dueDate) : updates.dueDate,
    },
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.json({ task });
});

const deleteTask = asyncHandler(async (req, res) => {
  const task = await prisma.task.findFirst({
    where: { id: req.params.id, userId: req.user.userId },
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  await prisma.task.delete({ where: { id: req.params.id } });

  return res.status(204).send();
});

const getTaskStats = asyncHandler(async (req, res) => {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const endOfDay = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1
  );

  const [total, byStatus, byPriority, overdue, dueToday] = await Promise.all([
    prisma.task.count({ where: { userId: req.user.userId } }),
    prisma.task.groupBy({
      by: ["status"],
      where: { userId: req.user.userId },
      _count: { status: true },
    }),
    prisma.task.groupBy({
      by: ["priority"],
      where: { userId: req.user.userId },
      _count: { priority: true },
    }),
    prisma.task.count({
      where: {
        userId: req.user.userId,
        dueDate: { lt: now },
        status: { not: "completed" },
      },
    }),
    prisma.task.count({
      where: {
        userId: req.user.userId,
        dueDate: { gte: startOfDay, lt: endOfDay },
      },
    }),
  ]);

  const toCountMap = (items, key) =>
    items.reduce((acc, item) => {
      acc[item[key]] = item._count[key];
      return acc;
    }, {});

  return res.json({
    total,
    byStatus: toCountMap(byStatus || [], "status"),
    byPriority: toCountMap(byPriority || [], "priority"),
    overdue,
    dueToday,
  });
});

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
};
