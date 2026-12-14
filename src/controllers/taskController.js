const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "../data/tasks.json");

const readTasks = () => {
  const data = fs.readFileSync(dataPath, "utf8");
  return JSON.parse(data);
};

const writeTasks = (tasks) => {
  fs.writeFileSync(dataPath, JSON.stringify(tasks, null, 2));
};

const createTask = (req, res) => {
  const tasks = readTasks();

  const newId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;

  const newTask = {
    id: newId,
    title: req.body.title,
    description: req.body.description,
    status: req.body.status || "pending",
    priority: req.body.priority || "medium",
    assignee: req.body.assignee,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json(newTask);
};

const getTasks = (req, res) => {
  const tasks = readTasks();
  res.status(200).json(tasks);
};

const getTaskById = (req, res) => {
  const tasks = readTasks();
  const id = Number(req.params.id);

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Görev bulunamadı" });
  }

  res.status(200).json(task);
};

const updateTask = (req, res) => {
  const tasks = readTasks();
  const id = Number(req.params.id);

  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Görev bulunamadı" });
  }

  const { title, description, status, priority, assignee } = req.body;

  if (title !== undefined) tasks[index].title = title;
  if (description !== undefined) tasks[index].description = description;
  if (status !== undefined) tasks[index].status = status;
  if (priority !== undefined) tasks[index].priority = priority;
  if (assignee !== undefined) tasks[index].assignee = assignee;

  writeTasks(tasks);

  res.status(200).json(tasks[index]);
};

const deleteTask = (req, res) => {
  const tasks = readTasks();
  const id = Number(req.params.id);

  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Görev bulunamadı" });
  }

  const deletedTask = tasks.splice(index, 1)[0];
  writeTasks(tasks);

  res.status(200).json({ message: "Görev silindi", task: deletedTask });
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };
