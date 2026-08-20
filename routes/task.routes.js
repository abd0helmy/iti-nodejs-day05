import { Router } from 'express';
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/task.controller.js';
import {
  createTaskValidator,
  updateTaskValidator,
  taskIdParamValidator,
} from '../validators/task.validator.js';
import { authorizeTaskAccess } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', getTasks);
router.get('/:id', taskIdParamValidator, authorizeTaskAccess, getTaskById);
router.post('/', createTaskValidator, createTask);
router.put('/:id', taskIdParamValidator, authorizeTaskAccess, updateTaskValidator, updateTask);
router.delete('/:id', taskIdParamValidator, authorizeTaskAccess, deleteTask);

export default router;


