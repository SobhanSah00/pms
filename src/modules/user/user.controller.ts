import { Request, Response } from "express";
import { AppSuccess } from "../utils/response";
import { getCurrentUser, getUserById, updateCurrentUser, changePassword, deleteAccount } from "../services/userService";

export const getMe = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const result = getCurrentUser(userId);
  const response = new AppSuccess(result);
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};

export const updateMe = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const result = updateCurrentUser(userId, req.body);
  const response = new AppSuccess(result, "Profile updated successfully");
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};

export const deleteMe = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  deleteAccount(userId);
  const response = new AppSuccess(null, "Account deleted successfully");
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};

export const changePasswordHandler = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  await changePassword(userId, req.body);
  const response = new AppSuccess(null, "Password changed successfully");
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};

export const getUserByIdHandler = async (req: Request, res: Response) => {
  const targetUserId = parseInt(req.params.userId, 10);
  const result = getUserById(targetUserId);
  const response = new AppSuccess(result);
  res.status(response.statusCode).json({ success: true, message: response.message, data: response.data });
};