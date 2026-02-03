import { z } from 'zod';

// Input DTOs
export const CreateProjectDto = z.object({
  name: z.string().min(3, 'Project name must be at least 3 characters').max(100, 'Project name must not exceed 100 characters'),
  description: z.string().max(500, 'Description must not exceed 500 characters').optional(),
  created_by: z.number().int().positive('Created by must be a valid user ID'),
});

export type CreateProjectDto = z.infer<typeof CreateProjectDto>;

export const UpdateProjectDto = z.object({
  name: z.string().min(3, 'Project name must be at least 3 characters').max(100, 'Project name must not exceed 100 characters').optional(),
  description: z.string().max(500, 'Description must not exceed 500 characters').optional().nullable(),
});

export type UpdateProjectDto = z.infer<typeof UpdateProjectDto>;

// Output DTOs
export interface ProjectResponseDto {
  id: number;
  name: string;
  description: string | null;
  createdBy: number;
  createdAt: string;
  updatedAt: string;
  creator?: {
    username: string;
    email: string;
  };
}

export interface ProjectListResponseDto {
  projects: ProjectResponseDto[];
  total: number;
}