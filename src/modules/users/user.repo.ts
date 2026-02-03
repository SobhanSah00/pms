import { database } from '../../../database/database';
import { UserRow } from '../schemas/user.schema';
import { CreateUserDto } from '../dto/create-user.dto';
import { logger } from '../../../config/logger';

export class UserRepository {
  async create(data: CreateUserDto): Promise<UserRow> {
    const sql = `
      INSERT INTO users (email, username, full_name)
      VALUES (?, ?, ?)
    `;
    
    const result = await database.run(sql, [
      data.email,
      data.username,
      data.full_name,
    ]);
    
    logger.info(`User created with ID: ${result.lastID}`);
    
    const user = await this.findById(result.lastID);
    if (!user) {
      throw new Error('Failed to retrieve created user');
    }
    
    return user;
  }

  async findById(id: number): Promise<UserRow | undefined> {
    const sql = `
      SELECT id, email, username, full_name, created_at, updated_at
      FROM users
      WHERE id = ?
    `;
    
    return await database.get<UserRow>(sql, [id]);
  }

  async findByEmail(email: string): Promise<UserRow | undefined> {
    const sql = `
      SELECT id, email, username, full_name, created_at, updated_at
      FROM users
      WHERE email = ?
    `;
    
    return await database.get<UserRow>(sql, [email]);
  }

  async findByUsername(username: string): Promise<UserRow | undefined> {
    const sql = `
      SELECT id, email, username, full_name, created_at, updated_at
      FROM users
      WHERE username = ?
    `;
    
    return await database.get<UserRow>(sql, [username]);
  }

  async findAll(): Promise<UserRow[]> {
    const sql = `
      SELECT id, email, username, full_name, created_at, updated_at
      FROM users
      ORDER BY created_at DESC
    `;
    
    return await database.all<UserRow>(sql);
  }

  async update(id: number, data: Partial<CreateUserDto>): Promise<UserRow | undefined> {
    const updates: string[] = [];
    const values: any[] = [];
    
    if (data.email) {
      updates.push('email = ?');
      values.push(data.email);
    }
    if (data.username) {
      updates.push('username = ?');
      values.push(data.username);
    }
    if (data.full_name) {
      updates.push('full_name = ?');
      values.push(data.full_name);
    }
    
    updates.push('updated_at = datetime("now")');
    values.push(id);
    
    const sql = `
      UPDATE users
      SET ${updates.join(', ')}
      WHERE id = ?
    `;
    
    await database.run(sql, values);
    logger.info(`User updated with ID: ${id}`);
    
    return await this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    const sql = `DELETE FROM users WHERE id = ?`;
    const result = await database.run(sql, [id]);
    
    logger.info(`User deleted with ID: ${id}`);
    return result.changes > 0;
  }

  async exists(id: number): Promise<boolean> {
    const sql = `SELECT 1 FROM users WHERE id = ? LIMIT 1`;
    const result = await database.get(sql, [id]);
    return !!result;
  }
}