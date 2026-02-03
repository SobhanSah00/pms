import { Router } from 'express';
import { UserController } from '../modules/users/users.controller';

const router = Router();
const userController = new UserController();

// User routes
router.post('/', userController.createUser);
router.get('/:userId', userController.getUserById);

export default router;