import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getToken } from "next-auth/jwt";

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

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("AUTH_SECRET is not defined");
  }

  return secret;
}

export async function getCurrentUser(): Promise<AppUser | null> {
  const requestHeaders = await headers();
  const token = await getToken({
    req: {
      headers: requestHeaders,
    },
    secret: getAuthSecret(),
  });

  const id =
    typeof token?.id === "string"
      ? token.id
      : typeof token?.sub === "string"
        ? token.sub
        : null;

  if (!id || !isAppRole(token?.role)) {
    return null;
  }

  return {
    id,
    name: typeof token.name === "string" ? token.name : null,
    email: typeof token.email === "string" ? token.email : null,
    role: token.role,
  };
}

function getLoginPath(callbackUrl = "/") {
  const loginUrl = new URL("http://localhost/login");

  loginUrl.searchParams.set("callbackUrl", callbackUrl);

  return `${loginUrl.pathname}${loginUrl.search}`;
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
