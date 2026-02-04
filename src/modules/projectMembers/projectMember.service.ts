import { AppError } from "../utils/response";
import { logger } from "../utils/logger";
import { projectRepository } from "../repositories/projectRepository";
import { projectMemberRepository } from "../repositories/projectMemberRepository";
import { userRepository } from "../repositories/userRepository";
import { mapProjectMember, ProjectMemberResponse } from "../mappers";
import { Role } from "../types";
import { getMembership, assertPermission, assertCanManage, assertCanAssign } from "../utils/rbac";

export const addProjectMember = (
  projectId: number,
  actorUserId: number,
  data: { userId: number; role: string }
): ProjectMemberResponse => {
  logger.info("Adding project member", { projectId, actorUserId, targetUserId: data.userId });

  const project = projectRepository.findById(projectId);
  if (!project) {
    throw new AppError("Project not found", 404, "PROJECT_NOT_FOUND");
  }

  const actorMembership = getMembership(projectId, actorUserId);
  assertPermission(actorMembership.role as Role, "MEMBER_ADD");
  assertCanAssign(actorMembership.role as Role, data.role as Role);

  const targetUser = userRepository.findById(data.userId);
  if (!targetUser) {
    throw new AppError("User not found", 404, "USER_NOT_FOUND");
  }

  const existingMembership = projectMemberRepository.findByProjectAndUser(projectId, data.userId);
  if (existingMembership) {
    throw new AppError("User is already a member of this project", 409, "ALREADY_MEMBER");
  }

  const member = projectMemberRepository.create(projectId, data.userId, data.role);

  logger.info("Project member added", { projectId, userId: data.userId, role: data.role });
  return mapProjectMember(member);
};

export const updateProjectMemberRole = (
  projectId: number,
  actorUserId: number,
  targetUserId: number,
  data: { role: string }
): ProjectMemberResponse => {
  logger.info("Updating project member role", { projectId, actorUserId, targetUserId });

  const project = projectRepository.findById(projectId);
  if (!project) {
    throw new AppError("Project not found", 404, "PROJECT_NOT_FOUND");
  }

  const actorMembership = getMembership(projectId, actorUserId);
  assertPermission(actorMembership.role as Role, "MEMBER_UPDATE");

  const targetMembership = projectMemberRepository.findByProjectAndUser(projectId, targetUserId);
  if (!targetMembership) {
    throw new AppError("Member not found in this project", 404, "MEMBER_NOT_FOUND");
  }

  if (actorUserId === targetUserId) {
    throw new AppError("You cannot change your own role", 400, "CANNOT_CHANGE_OWN_ROLE");
  }

  assertCanManage(actorMembership.role as Role, targetMembership.role as Role);
  assertCanAssign(actorMembership.role as Role, data.role as Role);

  const updatedMember = projectMemberRepository.updateRole(projectId, targetUserId, data.role);
  if (!updatedMember) {
    throw new AppError("Failed to update member role", 500, "UPDATE_FAILED");
  }

  logger.info("Project member role updated", { projectId, userId: targetUserId, newRole: data.role });
  return mapProjectMember(updatedMember);
};

export const removeProjectMember = (projectId: number, actorUserId: number, targetUserId: number): void => {
  logger.info("Removing project member", { projectId, actorUserId, targetUserId });

  const project = projectRepository.findById(projectId);
  if (!project) {
    throw new AppError("Project not found", 404, "PROJECT_NOT_FOUND");
  }

  const actorMembership = getMembership(projectId, actorUserId);

  const targetMembership = projectMemberRepository.findByProjectAndUser(projectId, targetUserId);
  if (!targetMembership) {
    throw new AppError("Member not found in this project", 404, "MEMBER_NOT_FOUND");
  }

  if (actorUserId === targetUserId) {
    if (targetMembership.role === "OWNER") {
      const ownerCount = projectMemberRepository.countOwners(projectId);
      if (ownerCount <= 1) {
        throw new AppError("Cannot remove the last owner. Transfer ownership first.", 400, "LAST_OWNER");
      }
    }
    projectMemberRepository.delete(projectId, targetUserId);
    logger.info("User left project", { projectId, userId: targetUserId });
    return;
  }

  assertPermission(actorMembership.role as Role, "MEMBER_REMOVE");
  assertCanManage(actorMembership.role as Role, targetMembership.role as Role);

  if (targetMembership.role === "OWNER") {
    const ownerCount = projectMemberRepository.countOwners(projectId);
    if (ownerCount <= 1) {
      throw new AppError("Cannot remove the last owner", 400, "LAST_OWNER");
    }
  }

  projectMemberRepository.delete(projectId, targetUserId);

  logger.info("Project member removed", { projectId, userId: targetUserId });
};