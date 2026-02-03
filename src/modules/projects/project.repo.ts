import { database } from '../../../database/database';
import { ProjectRow, ProjectWithCreator } from '../schemas/project.schema';
import { CreateProjectDto, UpdateProjectDto } from '../dto/project.dto';
import { logger } from '../../../config/logger';

export class ProjectRepository {
  async create(data: CreateProjectDto): Promise<ProjectRow> {
    const sql = `
      INSERT INTO projects (name, description, created_by)
      VALUES (?, ?, ?)
    `;
    
    const result = await database.run(sql, [
      data.name,
      data.description || null,
      data.created_by,
    ]);
    
    logger.info(`Project created with ID: ${result.lastID}`);
    
    const project = await this.findById(result.lastID);
    if (!project) {
      throw new Error('Failed to retrieve created project');
    }
    
    return project;
  }

  async findById(id: number): Promise<ProjectWithCreator | undefined> {
    const sql = `
      SELECT 
        p.id, 
        p.name, 
        p.description, 
        p.created_by, 
        p.created_at, 
        p.updated_at,
        u.username as creator_username,
        u.email as creator_email
      FROM projects p
      LEFT JOIN users u ON p.created_by = u.id
      WHERE p.id = ?
    `;
    
    return await database.get<ProjectWithCreator>(sql, [id]);
  }

  async findAll(): Promise<ProjectWithCreator[]> {
    const sql = `
      SELECT 
        p.id, 
        p.name, 
        p.description, 
        p.created_by, 
        p.created_at, 
        p.updated_at,
        u.username as creator_username,
        u.email as creator_email
      FROM projects p
      LEFT JOIN users u ON p.created_by = u.id
      ORDER BY p.created_at DESC
    `;
    
    return await database.all<ProjectWithCreator>(sql);
  }

  async findByCreator(userId: number): Promise<ProjectWithCreator[]> {
    const sql = `
      SELECT 
        p.id, 
        p.name, 
        p.description, 
        p.created_by, 
        p.created_at, 
        p.updated_at,
        u.username as creator_username,
        u.email as creator_email
      FROM projects p
      LEFT JOIN users u ON p.created_by = u.id
      WHERE p.created_by = ?
      ORDER BY p.created_at DESC
    `;
    
    return await database.all<ProjectWithCreator>(sql, [userId]);
  }

  async update(id: number, data: UpdateProjectDto): Promise<ProjectRow | undefined> {
    const updates: string[] = [];
    const values: any[] = [];
    
    if (data.name !== undefined) {
      updates.push('name = ?');
      values.push(data.name);
    }
    if (data.description !== undefined) {
      updates.push('description = ?');
      values.push(data.description);
    }
    
    updates.push('updated_at = datetime("now")');
    values.push(id);
    
    const sql = `
      UPDATE projects
      SET ${updates.join(', ')}
      WHERE id = ?
    `;
    
    await database.run(sql, values);
    logger.info(`Project updated with ID: ${id}`);
    
    return await this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    const sql = `DELETE FROM projects WHERE id = ?`;
    const result = await database.run(sql, [id]);
    
    logger.info(`Project deleted with ID: ${id}`);
    return result.changes > 0;
  }

  async exists(id: number): Promise<boolean> {
    const sql = `SELECT 1 FROM projects WHERE id = ? LIMIT 1`;
    const result = await database.get(sql, [id]);
    return !!result;
  }
}