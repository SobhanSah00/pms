import { Request, Response } from "express";
import { AppSuccess } from "../utils/response";
import { addProjectMember, updateProjectMemberRole, removeProjectMember } from "../services/projectMemberService";
import { getProjectMembers } from "../services/projectService";

export const addMemberHandler = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const projectId = parseInt(req.params.projectId, 10);
  const result = addProjectMember(projectId, userId, req.body);
  const response = new AppSuccess(result, "Member added successfully", 201);
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};

export const getMembersHandler = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const projectId = parseInt(req.params.projectId, 10);
  const result = getProjectMembers(projectId, userId);
  const response = new AppSuccess(result);
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};

export const updateMemberHandler = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const projectId = parseInt(req.params.projectId, 10);
  const targetUserId = parseInt(req.params.userId, 10);
  const result = updateProjectMemberRole(projectId, userId, targetUserId, req.body);
  const response = new AppSuccess(result, "Member role updated successfully");
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};

export const removeMemberHandler = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const projectId = parseInt(req.params.projectId, 10);
  const targetUserId = parseInt(req.params.userId, 10);
  removeProjectMember(projectId, userId, targetUserId);
  const response = new AppSuccess(null, "Member removed successfully");
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};