import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import Task from '../models/task.model.js';
import { CustomError } from '../utils/CustomError.util.js';
import catchAsync from '../utils/catchAsync.util.js';

export const authenticate = catchAsync(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new CustomError('Access token is required', 401);
  }

  const token = authHeader.split(' ')[1];

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw new CustomError('Access token has expired', 401);
    }
    throw new CustomError('Invalid access token', 401);
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    throw new CustomError('User not found', 401);
  }

  req.user = user;
  next();
});

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      throw new CustomError('Authentication required', 401);
    }

    if (!roles.includes(req.user.role)) {
      throw new CustomError('You do not have permission to perform this action', 403);
    }

    next();
  };
};

export const authorizeOwner = (req, res, next) => {
  if (req.user.role === 'admin') return next();

  if (req.params.id !== req.user._id.toString()) {
    throw new CustomError('You can only access your own resource', 403);
  }

  next();
};

export const authorizeTaskAccess = catchAsync(async (req, res, next) => {
  if (req.user.role === 'admin') return next();

  const task = await Task.findById(req.params.id);
  if (!task) {
    throw new CustomError('Task not found', 404);
  }

  const userId = req.user._id.toString();
  const isAssignedTo = task.assignedTo?.toString() === userId;
  const isCollaborator = task.collaborators?.some(
    (c) => c.toString() === userId,
  );

  if (!isAssignedTo && !isCollaborator) {
    throw new CustomError('You do not have access to this task', 403);
  }

  next();
});

