export const ROLES = ["MANAGER", "TEAMLEADER", "FLOORSTAFF"] as const;

export type UserRole = (typeof ROLES)[number];

export function canDeleteMovie(role?: string | null) {
  return role === "MANAGER";
}
