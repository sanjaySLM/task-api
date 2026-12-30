// In-memory data: it resets each time the server restarts.
// A real database replaces this later.
let tasks = [
  { id: 1, title: 'Learn Express', done: false },
  { id: 2, title: 'Deploy to Azure', done: false },
];
let nextId = 3;

const isValidTitle = (title) =>
  typeof title === 'string' && title.trim() !== '';

// Runs first for any route containing :id, and loads the task into req.task
export const loadTask = (req, res, next, id) => {
  // URL params are always strings, so convert to a number
  const task = tasks.find((t) => t.id === Number(id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  req.task = task;
  next();
};

export const getTasks = (req, res) => {
  res.json(tasks);
};

export const getTask = (req, res) => {
  res.json(req.task);
};

export const createTask = (req, res) => {
  const { title } = req.body ?? {};
  if (!isValidTitle(title)) {
    return res.status(400).json({ error: 'title is required' });
  }

  const task = { id: nextId++, title: title.trim(), done: false };
  tasks.push(task);
  res.status(201).json(task);
};

export const updateTask = (req, res) => {
  const { title, done } = req.body ?? {};
  if (!isValidTitle(title) || typeof done !== 'boolean') {
    return res
      .status(400)
      .json({ error: 'title (text) and done (true/false) are required' });
  }

  req.task.title = title.trim();
  req.task.done = done;
  res.json(req.task);
};

export const deleteTask = (req, res) => {
  tasks = tasks.filter((t) => t.id !== req.task.id);
  res.status(204).end(); // 204 = success, nothing to return
};

export const getCount = (req, res) => {
  res.json({count:tasks.length});
};
