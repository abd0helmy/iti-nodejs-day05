import { body, param } from 'express-validator';
import mongoose from 'mongoose';
import User from '../models/user.model.js';
import { validateResult } from './validateResult.middleware.js';

export const createTaskValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 3, max: 100 })
    .withMessage('Title must be between 3 and 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
  body('status')
    .optional()
    .trim()
    .toLowerCase()
    .isIn(['pending', 'in-progress', 'completed'])
    .withMessage('Status must be pending, in-progress, or completed'),
  body('priority')
    .optional()
    .isInt({ min: 1, max: 10 })
    .withMessage('Priority must be an integer between 1 and 10'),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid ISO 8601 date')
    .custom((value) => {
      if (new Date(value) < new Date().setHours(0, 0, 0, 0)) {
        throw new Error('Due date cannot be in the past');
      }
      return true;
    }),
  body('assignedTo')
    .optional({ nullable: true })
    .isMongoId()
    .withMessage('assignedTo must be a valid User Mongo ID')
    .custom(async (value) => {
      if (value) {
        const userExists = await User.exists({ _id: value });
        if (!userExists) {
          throw new Error('Assigned user does not exist');
        }
      }
      return true;
    }),
  body('collaborators')
    .optional()
    .isArray()
    .withMessage('collaborators must be an array of User Mongo IDs')
    .custom(async (userIDs) => {
      if (Array.isArray(userIDs) && userIDs.length > 0) {
        const validIDs = userIDs.filter((id) => mongoose.Types.ObjectId.isValid(id));
        if (validIDs.length > 0) {
          const count = await User.countDocuments({ _id: { $in: validIDs } });
          if (count !== userIDs.length) {
            throw new Error('One or more collaborator users do not exist');
          }
        }
      }
      return true;
    }),
  body('collaborators.*')
    .isMongoId()
    .withMessage('Each collaborator must be a valid User Mongo ID'),
  validateResult,
];

export const updateTaskValidator = [
  param('id').isMongoId().withMessage('Invalid Task ID format'),
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isLength({ min: 3, max: 100 })
    .withMessage('Title must be between 3 and 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
  body('status')
    .optional()
    .trim()
    .toLowerCase()
    .isIn(['pending', 'in-progress', 'completed'])
    .withMessage('Status must be pending, in-progress, or completed'),
  body('priority')
    .optional()
    .isInt({ min: 1, max: 10 })
    .withMessage('Priority must be an integer between 1 and 10'),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid ISO 8601 date')
    .custom((value) => {
      if (new Date(value) < new Date().setHours(0, 0, 0, 0)) {
        throw new Error('Due date cannot be in the past');
      }
      return true;
    }),
  body('assignedTo')
    .optional({ nullable: true })
    .isMongoId()
    .withMessage('assignedTo must be a valid User Mongo ID')
    .custom(async (value) => {
      if (value) {
        const userExists = await User.exists({ _id: value });
        if (!userExists) {
          throw new Error('Assigned user does not exist');
        }
      }
      return true;
    }),
  body('collaborators')
    .optional()
    .isArray()
    .withMessage('collaborators must be an array of User Mongo IDs')
    .custom(async (userIDs) => {
      if (Array.isArray(userIDs) && userIDs.length > 0) {
        const validIDs = userIDs.filter((id) => mongoose.Types.ObjectId.isValid(id));
        if (validIDs.length > 0) {
          const count = await User.countDocuments({ _id: { $in: validIDs } });
          if (count !== userIDs.length) {
            throw new Error('One or more collaborator users do not exist');
          }
        }
      }
      return true;
    }),
  body('collaborators.*')
    .isMongoId()
    .withMessage('Each collaborator must be a valid User Mongo ID'),
  validateResult,
];

export const taskIdParamValidator = [
  param('id').isMongoId().withMessage('Invalid Task ID format'),
  validateResult,
];
