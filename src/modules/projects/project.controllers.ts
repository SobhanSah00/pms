import { Request, Response, NextFunction } from 'express';
import { ProjectService } from './projects.service';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';
import { ResponseUtil } from '../../common/utils/response.util';
import { logger } from '../../config/logger';

export class ProjectController {
  private projectService: ProjectService;

  constructor() {
    this.projectService = new ProjectService();
  }

  createProject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      logger.info('POST /api/projects - Creating new project');
      
      const validatedData = CreateProjectDto.parse(req.body);
      const project = await this.projectService.createProject(validatedData);
      
      // Set cookie with last created project
      res.cookie('lastProjectId', project.id, {
        httpOnly: true,
        maxAge: 86400000, // 24 hours
        secure: process.env.NODE_ENV === 'production',
      });
      
      ResponseUtil.created(res, project);
    } catch (error) {
      next(error);
    }
  };

  getProjectById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const projectId = parseInt(req.params.projectId, 10);
      logger.info(`GET /api/projects/${projectId} - Fetching project`);
      
      if (isNaN(projectId)) {
        ResponseUtil.error(res, 'Invalid project ID', 400, 'INVALID_ID');
        return;
      }
      
      const project = await this.projectService.getProjectById(projectId);
      ResponseUtil.success(res, project);
    } catch (error) {
      next(error);
    }
  };

  getAllProjects = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      logger.info('GET /api/projects - Fetching all projects');
      
      const projects = await this.projectService.getAllProjects();
      ResponseUtil.success(res, { projects, total: projects.length });
    } catch (error) {
      next(error);
    }
  };

  updateProject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const projectId = parseInt(req.params.projectId, 10);
      logger.info(`PUT /api/projects/${projectId} - Updating project`);
      
      if (isNaN(projectId)) {
        ResponseUtil.error(res, 'Invalid project ID', 400, 'INVALID_ID');
        return;
      }
      
      const validatedData = UpdateProjectDto.parse(req.body);
      const project = await this.projectService.updateProject(projectId, validatedData);
      
      ResponseUtil.success(res, project);
    } catch (error) {
      next(error);
    }
  };

  deleteProject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const projectId = parseInt(req.params.projectId, 10);
      logger.info(`DELETE /api/projects/${projectId} - Deleting project`);
      
      if (isNaN(projectId)) {
        ResponseUtil.error(res, 'Invalid project ID', 400, 'INVALID_ID');
        return;
      }
      
      await this.projectService.deleteProject(projectId);
      
      // Clear project cookie
      res.clearCookie('lastProjectId');
      
      ResponseUtil.noContent(res);
    } catch (error) {
      next(error);
    }
  };
}