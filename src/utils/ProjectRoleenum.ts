export enum ProjectRole {
  OWNER = 'OWNER',
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
}

export const isValidProjectRole = (role: string): role is ProjectRole => {
  return Object.values(ProjectRole).includes(role as ProjectRole);
};