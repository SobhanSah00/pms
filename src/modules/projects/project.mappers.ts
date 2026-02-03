import { ProjectRow, ProjectWithCreator } from '../schemas/project.schema';
import { ProjectResponseDto } from '../dto/project.dto';

export class ProjectMapper {
  static toResponseDto(row: ProjectRow | ProjectWithCreator): ProjectResponseDto {
    const response: ProjectResponseDto = {
      id: row.id,
      name: row.name,
      description: row.description,
      createdBy: row.created_by,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };

    // Add creator info if available
    if ('creator_username' in row && row.creator_username) {
      response.creator = {
        username: row.creator_username,
        email: row.creator_email || '',
      };
    }

    return response;
  }

  static toResponseDtoList(rows: (ProjectRow | ProjectWithCreator)[]): ProjectResponseDto[] {
    return rows.map(row => this.toResponseDto(row));
  }
}