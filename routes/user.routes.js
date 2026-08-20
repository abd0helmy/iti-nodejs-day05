import { Router } from 'express';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/user.controller.js';
import {
  createUserValidator,
  updateUserValidator,
  userIdParamValidator,
} from '../validators/user.validator.js';
import { authorize, authorizeOwner } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', authorize('admin'), getUsers);
router.get('/:id', userIdParamValidator, authorizeOwner, getUserById);
router.post('/', authorize('admin'), createUserValidator, createUser);
router.put('/:id', userIdParamValidator, authorizeOwner, updateUserValidator, updateUser);
router.delete('/:id', userIdParamValidator, authorizeOwner, deleteUser);

export default router;



