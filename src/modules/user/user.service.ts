import bcrypt from "bcryptjs";
import { AppError } from "../utils/response";
import { logger } from "../utils/logger";
import { userRepository } from "../repositories/userRepository";
import { refreshTokenRepository } from "../repositories/tokenRepository";
import { mapUser, UserResponse } from "../mappers";

export const getCurrentUser = (userId: number): UserResponse => {
  logger.info("Fetching current user", { userId });

  const user = userRepository.findById(userId);
  if (!user) {
    throw new AppError("User not found", 404, "USER_NOT_FOUND");
  }

  return mapUser(user);
};

export const getUserById = (userId: number): UserResponse => {
  logger.info("Fetching user by ID", { userId });

  const user = userRepository.findById(userId);
  if (!user) {
    throw new AppError("User not found", 404, "USER_NOT_FOUND");
  }

  return mapUser(user);
};

export const updateCurrentUser = (
  userId: number,
  data: { first_name?: string; last_name?: string; username?: string }
): UserResponse => {
  logger.info("Updating current user", { userId });

  const user = userRepository.findById(userId);
  if (!user) {
    throw new AppError("User not found", 404, "USER_NOT_FOUND");
  }

  if (data.username && data.username !== user.username) {
    const existingUsername = userRepository.findByUsername(data.username);
    if (existingUsername) {
      throw new AppError("Username already taken", 409, "USERNAME_TAKEN");
    }
  }

  const updatedUser = userRepository.update(userId, data);
  if (!updatedUser) {
    throw new AppError("Failed to update user", 500, "UPDATE_FAILED");
  }

  logger.info("User updated successfully", { userId });
  return mapUser(updatedUser);
};

export const changePassword = async (
  userId: number,
  data: { currentPassword: string; newPassword: string }
): Promise<void> => {
  logger.info("Attempting to change password", { userId });

  const user = userRepository.findById(userId);
  if (!user) {
    throw new AppError("User not found", 404, "USER_NOT_FOUND");
  }

  const isCurrentPasswordValid = await bcrypt.compare(data.currentPassword, user.password_hash);
  if (!isCurrentPasswordValid) {
    throw new AppError("Current password is incorrect", 400, "INVALID_CURRENT_PASSWORD");
  }

  const salt = await bcrypt.genSalt(12);
  const newPasswordHash = await bcrypt.hash(data.newPassword, salt);

  userRepository.updatePassword(userId, newPasswordHash);
  refreshTokenRepository.deleteByUserId(userId);

  logger.info("Password changed successfully", { userId });
};

export const deleteAccount = (userId: number): void => {
  logger.info("Deleting user account", { userId });

  const user = userRepository.findById(userId);
  if (!user) {
    throw new AppError("User not found", 404, "USER_NOT_FOUND");
  }

  userRepository.delete(userId);

  logger.info("User account deleted", { userId });
};