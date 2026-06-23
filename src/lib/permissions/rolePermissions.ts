export type UserRole = "ADMIN" | "USER";

export type PermissionUser = {
  role: UserRole;
};

export function isAdmin(user: PermissionUser | null | undefined) {
  return user?.role === "ADMIN";
}

export function canManageUsers(user: PermissionUser | null | undefined) {
  return isAdmin(user);
}

export function canDeleteContacts(user: PermissionUser | null | undefined) {
  return isAdmin(user);
}

export function canEditContacts(user: PermissionUser | null | undefined) {
  return Boolean(user);
}

export function canCreateContacts(user: PermissionUser | null | undefined) {
  return Boolean(user);
}

export function canViewReports(user: PermissionUser | null | undefined) {
  return Boolean(user);
}
