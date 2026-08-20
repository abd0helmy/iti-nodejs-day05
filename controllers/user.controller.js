import User from '../models/user.model.js';
import catchAsync from '../utils/catchAsync.util.js';
import { CustomError } from '../utils/CustomError.util.js';

export const createUser = catchAsync(async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    throw new CustomError('Name, email, and password are required', 400);
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new CustomError('Email already in use', 400);
  }

  const user = await User.create({ name, email, password, role });

  res.status(201).json(user);
});

export const getUsers = catchAsync(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.status(200).json(users);
});

export const getUserById = catchAsync(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    throw new CustomError('User not found', 404);
  }

  res.status(200).json(user);
});

export const updateUser = catchAsync(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',
    runValidators: true,
  });

  if (!user) {
    throw new CustomError('User not found', 404);
  }

  res.status(200).json(user);
});

export const deleteUser = catchAsync(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    throw new CustomError('User not found', 404);
  }

  res.status(200).json({ message: 'User deleted successfully' });
});
