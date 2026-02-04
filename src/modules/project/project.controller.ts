import { Request, Response } from "express";
import { AppSuccess } from "../utils/response";
import { createProject, getProjects, getProjectById, updateProject, deleteProject } from "../services/projectService";

export const createProjectHandler = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const result = createProject(userId, req.body);
  const response = new AppSuccess(result, "Project created successfully", 201);
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};

export const getProjectsHandler = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const result = getProjects(userId);
  const response = new AppSuccess(result);
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};

export const getProjectByIdHandler = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const projectId = parseInt(req.params.projectId, 10);
  const result = getProjectById(projectId, userId);
  const response = new AppSuccess(result);
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};

export const updateProjectHandler = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const projectId = parseInt(req.params.projectId, 10);
  const result = updateProject(projectId, userId, req.body);
  const response = new AppSuccess(result, "Project updated successfully");
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};

export const deleteProjectHandler = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const projectId = parseInt(req.params.projectId, 10);
  deleteProject(projectId, userId);
  const response = new AppSuccess(null, "Project deleted successfully");
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};