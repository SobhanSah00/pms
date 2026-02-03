import { ProjectRepository } from './projects.repository';
import { CreateProjectDto, UpdateProjectDto, ProjectResponseDto } from './dto/project.dto';
import { ProjectMapper } from './mappers/project.mapper';
import { NotFoundError } from '../../common/exceptions/app.exception';
import { logger } from '../../config/logger';
import { UserRepository } from '../users/users.repository';

export class ProjectService {
  private projectRepository: ProjectRepository;
  private userRepository: UserRepository;

  constructor() {
    this.projectRepository = new ProjectRepository();
    this.userRepository = new UserRepository();
  }

  async createProject(data: CreateProjectDto): Promise<ProjectResponseDto> {
    logger.info(`Creating project: ${data.name}`);
    
    // Verify user exists
    const userExists = await this.userRepository.exists(data.created_by);
    if (!userExists) {
      throw new NotFoundError('User', data.created_by);
    }
    
    const project = await this.projectRepository.create(data);
    logger.info(`Project created successfully with ID: ${project.id}`);
    
    return ProjectMapper.toResponseDto(project);
  }

  async getProjectById(id: number): Promise<ProjectResponseDto> {
    logger.info(`Fetching project with ID: ${id}`);
    
    const project = await this.projectRepository.findById(id);
    if (!project) {
      throw new NotFoundError('Project', id);
    }
    
    return ProjectMapper.toResponseDto(project);
  }

  async getAllProjects(): Promise<ProjectResponseDto[]> {
    logger.info('Fetching all projects');
    
    const projects = await this.projectRepository.findAll();
    return ProjectMapper.toResponseDtoList(projects);
  }

  async getProjectsByCreator(userId: number): Promise<ProjectResponseDto[]> {
    logger.info(`Fetching projects created by user ID: ${userId}`);
    
    // Verify user exists
    const userExists = await this.userRepository.exists(userId);
    if (!userExists) {
      throw new NotFoundError('User', userId);
    }
    
    const projects = await this.projectRepository.findByCreator(userId);
    return ProjectMapper.toResponseDtoList(projects);
  }

  async updateProject(id: number, data: UpdateProjectDto): Promise<ProjectResponseDto> {
    logger.info(`Updating project with ID: ${id}`);
    
    // Check if project exists
    const exists = await this.projectRepository.exists(id);
    if (!exists) {
      throw new NotFoundError('Project', id);
    }
    
    const project = await this.projectRepository.update(id, data);
    if (!project) {
      throw new NotFoundError('Project', id);
    }
    
    logger.info(`Project updated successfully with ID: ${id}`);
    return ProjectMapper.toResponseDto(project);
  }

  async deleteProject(id: number): Promise<void> {
    logger.info(`Deleting project with ID: ${id}`);
    
    const exists = await this.projectRepository.exists(id);
    if (!exists) {
      throw new NotFoundError('Project', id);
    }
    
    await this.projectRepository.delete(id);
    logger.info(`Project deleted successfully with ID: ${id}`);
  }
}