import { Router } from 'express';
import { ProjectController } from '../modules/projects/projects.controller';

const router = Router();
const projectController = new ProjectController();
const projectMemberController = new ProjectMemberController();

// Project routes
router.post('/', projectController.createProject);
router.get('/:projectId', projectController.getProjectById);


export default router;