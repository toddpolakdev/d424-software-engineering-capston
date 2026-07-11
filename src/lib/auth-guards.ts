import { redirect } from "next/navigation";
import { auth } from "@/auth";

export type AppRole = "ADMIN" | "USER";

export type AppUser = {
  id: string;
  name?: string | null;
  email?: string | null;
  role: AppRole;
};

function isAppRole(role: unknown): role is AppRole {
  return role === "ADMIN" || role === "USER";
}

export async function getCurrentUser(): Promise<AppUser | null> {
  const session = await auth();
  const sessionUser = session?.user;
  const id = sessionUser?.id;

  if (!id || !isAppRole(sessionUser?.role)) {
    return null;
  }

  return {
    id,
    name: sessionUser.name,
    email: sessionUser.email,
    role: sessionUser.role,
  };
}

function getLoginPath(callbackUrl = "/") {
  const loginUrl = new URLSearchParams({
    callbackUrl,
  });

  return `/login?${loginUrl.toString()}`;
}

export async function requireUser(callbackUrl?: string) {
  const user = await getCurrentUser();

  if (!user) {
    redirect(getLoginPath(callbackUrl));
  }

  return user;
}

export async function requireAdmin(callbackUrl?: string) {
  const user = await requireUser(callbackUrl);

  if (user.role !== "ADMIN") {
    redirect("/");
  }

  return user;
}

export function userIsAdmin(role: AppRole) {
  return role === "ADMIN";
}
