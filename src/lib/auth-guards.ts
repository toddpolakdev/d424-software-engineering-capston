import { redirect } from "next/navigation";
import { auth } from "@/auth";

export type AppRole = "ADMIN" | "USER";

export async function requireUser() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return session.user;
}

export async function requireAdmin() {
  const user = await requireUser();

  if (user.role !== "ADMIN") {
    redirect("/contacts");
  }

  return user;
}

export function userIsAdmin(role: AppRole) {
  return role === "ADMIN";
}
