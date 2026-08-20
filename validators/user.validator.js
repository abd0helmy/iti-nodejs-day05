import { body, param } from 'express-validator';
import { validateResult } from './validateResult.middleware.js';

export const createUserValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('role')
    .optional()
    .trim()
    .toLowerCase()
    .isIn(['admin', 'user'])
    .withMessage('Role must be either admin or user'),
  validateResult,
];

export const updateUserValidator = [
  param('id').isMongoId().withMessage('Invalid User ID format'),
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Name cannot be empty')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail(),
  body('password')
    .optional()
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('role')
    .optional()
    .trim()
    .toLowerCase()
    .isIn(['admin', 'user'])
    .withMessage('Role must be either admin or user'),
  validateResult,
];

export const userIdParamValidator = [
  param('id').isMongoId().withMessage('Invalid User ID format'),
  validateResult,
];
