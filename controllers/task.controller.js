import Task from '../models/task.model.js';
import catchAsync from '../utils/catchAsync.util.js';
import { CustomError } from '../utils/CustomError.util.js';
export const createTask = catchAsync(async (req, res) => {
  const {
    title,
    description,
    status,
    priority,
    dueDate,
    collaborators,
  } = req.body;

  if (!title) {
    throw new CustomError('Title is required', 400);
  }

  const task = await Task.create({
    title,
    description,
    status,
    priority,
    dueDate,
    assignedTo: req.user._id,
    collaborators,
  });

  res.status(201).json(task);
});

export const getTasks = catchAsync(async (req, res) => {
  const tasks = await Task.find()
    .populate('assignedTo', 'name email role')
    .populate('collaborators', 'name email role')
    .sort({ createdAt: -1 });
  res.status(200).json(tasks);
});

export const getTaskById = catchAsync(async (req, res) => {
  const task = await Task.findById(req.params.id)
    .populate('assignedTo', 'name email role')
    .populate('collaborators', 'name email role');

  if (!task) {
    throw new CustomError('Task not found', 404);
  }

  res.status(200).json(task);
});

export const updateTask = catchAsync(async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',
    runValidators: true,
  })
    .populate('assignedTo', 'name email role')
    .populate('collaborators', 'name email role');

  if (!task) {
    throw new CustomError('Task not found', 404);
  }

  res.status(200).json(task);
});

export const deleteTask = catchAsync(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    throw new CustomError('Task not found', 404);
  }

  res.status(200).json({ message: 'Task deleted successfully' });
});
