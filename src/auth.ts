import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

import { withPrismaRetry } from "@/lib/prisma";
import { authConfig } from "./auth.config";

type AppRole = "ADMIN" | "USER";

function isAppRole(role: unknown): role is AppRole {
  return role === "ADMIN" || role === "USER";
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      const appToken = token as typeof token & {
        id?: string;
        role?: AppRole;
      };

      if (user) {
        appToken.id = user.id;

        if (isAppRole(user.role)) {
          appToken.role = user.role;
        }
      }

      return appToken;
    },
    async session({ session, token }) {
      const appToken = token as typeof token & {
        id?: string;
        role?: AppRole;
      };

      if (
        session.user &&
        typeof appToken.id === "string" &&
        isAppRole(appToken.role)
      ) {
        session.user.id = appToken.id;
        session.user.role = appToken.role;
      }

      return session;
    },
  },
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        const email = credentials?.email;
        const password = credentials?.password;

        if (typeof email !== "string" || typeof password !== "string") {
          return null;
        }

        const user = await withPrismaRetry((client) =>
          client.user.findUnique({
            where: {
              email,
            },
          }),
        );

        if (!user || !user.passwordHash) {
          return null;
        }

        const passwordIsValid = await bcrypt.compare(
          password,
          user.passwordHash,
        );

        if (!passwordIsValid) {
          return null;
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
});
