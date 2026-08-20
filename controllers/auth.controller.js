import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import catchAsync from '../utils/catchAsync.util.js';
import { CustomError } from '../utils/CustomError.util.js';

const generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
};

export const register = catchAsync(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new CustomError('Email already in use', 400);
  }

  const user = await User.create({ name, email, password });
  const token = generateToken(user);

  res.status(201).json({
    status: 'success',
    token,
    user,
  });
});

export const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new CustomError('Invalid email or password', 401);
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new CustomError('Invalid email or password', 401);
  }

  const token = generateToken(user);

  res.status(200).json({
    status: 'success',
    token,
    user,
  });
});
