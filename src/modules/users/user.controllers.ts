import { Request, Response, NextFunction } from 'express';
import { UserService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ResponseUtil } from '../../common/utils/response.util';
import { logger } from '../../config/logger';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  createUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      logger.info('POST /api/users - Creating new user');
      
      const validatedData = CreateUserDto.parse(req.body);
      const user = await this.userService.createUser(validatedData);
      
      // Set a cookie with user ID (example)
      res.cookie('userId', user.id, {
        httpOnly: true,
        maxAge: 86400000, // 24 hours
        secure: process.env.NODE_ENV === 'production',
      });
      
      ResponseUtil.created(res, user);
    } catch (error) {
      next(error);
    }
  };

  getUserById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = parseInt(req.params.userId, 10);
      logger.info(`GET /api/users/${userId} - Fetching user`);
      
      if (isNaN(userId)) {
        ResponseUtil.error(res, 'Invalid user ID', 400, 'INVALID_ID');
        return;
      }
      
      const user = await this.userService.getUserById(userId);
      ResponseUtil.success(res, user);
    } catch (error) {
      next(error);
    }
  };

  getAllUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      logger.info('GET /api/users - Fetching all users');
      
      const users = await this.userService.getAllUsers();
      ResponseUtil.success(res, { users, total: users.length });
    } catch (error) {
      next(error);
    }
  };

  updateUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = parseInt(req.params.userId, 10);
      logger.info(`PUT /api/users/${userId} - Updating user`);
      
      if (isNaN(userId)) {
        ResponseUtil.error(res, 'Invalid user ID', 400, 'INVALID_ID');
        return;
      }
      
      const validatedData = CreateUserDto.partial().parse(req.body);
      const user = await this.userService.updateUser(userId, validatedData);
      
      ResponseUtil.success(res, user);
    } catch (error) {
      next(error);
    }
  };

  deleteUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = parseInt(req.params.userId, 10);
      logger.info(`DELETE /api/users/${userId} - Deleting user`);
      
      if (isNaN(userId)) {
        ResponseUtil.error(res, 'Invalid user ID', 400, 'INVALID_ID');
        return;
      }
      
      await this.userService.deleteUser(userId);
      
      // Clear user cookie if deleting current user
      res.clearCookie('userId');
      
      ResponseUtil.noContent(res);
    } catch (error) {
      next(error);
    }
  };
}