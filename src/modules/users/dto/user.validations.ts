import { z } from 'zod';

export const CreateUserDto = z.object({
  email: z.email('Invalid email format'),
  username: z.string().min(3, 'Username must be at least 3 characters').max(50, 'Username must not exceed 50 characters'),
  full_name: z.string().min(1, 'Full name is required').max(100, 'Full name must not exceed 100 characters'),
});

export type CreateUserDto = z.infer<typeof CreateUserDto>;

export interface UserResponseDto {
  id: number;
  email: string;
  username: string;
  fullName: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserListResponseDto {
  users: UserResponseDto[];
  total: number;
}