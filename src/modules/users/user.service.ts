import { UserRepository } from './users.repository';
import { CreateUserDto, UserResponseDto } from './dto/create-user.dto';
import { UserMapper } from './mappers/user.mapper';
import { ConflictError, NotFoundError } from '../../common/exceptions/app.exception';
import { logger } from '../../config/logger';

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async createUser(data: CreateUserDto): Promise<UserResponseDto> {
    logger.info(`Creating user with email: ${data.email}`);
    
    // Check if email already exists
    const existingEmail = await this.userRepository.findByEmail(data.email);
    if (existingEmail) {
      throw new ConflictError('Email already exists');
    }
    
    // Check if username already exists
    const existingUsername = await this.userRepository.findByUsername(data.username);
    if (existingUsername) {
      throw new ConflictError('Username already exists');
    }
    
    const user = await this.userRepository.create(data);
    logger.info(`User created successfully with ID: ${user.id}`);
    
    return UserMapper.toResponseDto(user);
  }

  async getUserById(id: number): Promise<UserResponseDto> {
    logger.info(`Fetching user with ID: ${id}`);
    
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundError('User', id);
    }
    
    return UserMapper.toResponseDto(user);
  }

  async getAllUsers(): Promise<UserResponseDto[]> {
    logger.info('Fetching all users');
    
    const users = await this.userRepository.findAll();
    return UserMapper.toResponseDtoList(users);
  }

  async updateUser(id: number, data: Partial<CreateUserDto>): Promise<UserResponseDto> {
    logger.info(`Updating user with ID: ${id}`);
    
    // Check if user exists
    const exists = await this.userRepository.exists(id);
    if (!exists) {
      throw new NotFoundError('User', id);
    }
    
    // Check email uniqueness if updating email
    if (data.email) {
      const existingEmail = await this.userRepository.findByEmail(data.email);
      if (existingEmail && existingEmail.id !== id) {
        throw new ConflictError('Email already exists');
      }
    }
    
    // Check username uniqueness if updating username
    if (data.username) {
      const existingUsername = await this.userRepository.findByUsername(data.username);
      if (existingUsername && existingUsername.id !== id) {
        throw new ConflictError('Username already exists');
      }
    }
    
    const user = await this.userRepository.update(id, data);
    if (!user) {
      throw new NotFoundError('User', id);
    }
    
    logger.info(`User updated successfully with ID: ${id}`);
    return UserMapper.toResponseDto(user);
  }

  async deleteUser(id: number): Promise<void> {
    logger.info(`Deleting user with ID: ${id}`);
    
    const exists = await this.userRepository.exists(id);
    if (!exists) {
      throw new NotFoundError('User', id);
    }
    
    await this.userRepository.delete(id);
    logger.info(`User deleted successfully with ID: ${id}`);
  }
}