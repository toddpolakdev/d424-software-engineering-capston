export type UserRole = "ADMIN" | "USER";

export function canManageUsers(role: UserRole) {
  return role === "ADMIN";
}

export function canManageContacts(role: UserRole) {
  return role === "ADMIN" || role === "USER";
}

export function canDeleteContact(role: UserRole) {
  return role === "ADMIN";
}

export function canViewReports(role: UserRole) {
  return role === "ADMIN" || role === "USER";
}
