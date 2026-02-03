import { Router } from 'express';
import userRoutes from './user.routes';
import projectRoutes from './project.routes';

const router = Router();

// Mount routes
router.use('/users', userRoutes);
router.use('/projects', projectRoutes);

export default router;