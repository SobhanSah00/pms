import { UserRow } from '../schemas/user.schema';
import { UserResponseDto } from '../dto/create-user.dto';

export class UserMapper {
  static toResponseDto(row: UserRow): UserResponseDto {
    return {
      id: row.id,
      email: row.email,
      username: row.username,
      fullName: row.full_name,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  static toResponseDtoList(rows: UserRow[]): UserResponseDto[] {
    return rows.map(row => this.toResponseDto(row));
  }
}