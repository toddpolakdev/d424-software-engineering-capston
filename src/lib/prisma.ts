import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  prismaPool?: Pool;
  prismaConnectionString?: string;
};

function canReuseCachedPool() {
  return (
    Boolean(globalForPrisma.prismaPool) &&
    globalForPrisma.prismaConnectionString === connectionString
  );
}

function createPrismaClient() {
  const canReusePool = canReuseCachedPool();

  const pool = canReusePool
    ? globalForPrisma.prismaPool!
    : new Pool({ connectionString });

  const adapter = new PrismaPg(pool);

  const canReusePrisma = canReusePool && globalForPrisma.prisma;

  const client = canReusePrisma
    ? globalForPrisma.prisma!
    : new PrismaClient({ adapter });

  if (!canReusePrisma) {
    void globalForPrisma.prisma?.$disconnect().catch(() => undefined);
  }

  if (!canReusePool) {
    void globalForPrisma.prismaPool?.end().catch(() => undefined);
  }

  globalForPrisma.prisma = client;
  globalForPrisma.prismaPool = pool;
  globalForPrisma.prismaConnectionString = connectionString;

  return client;
}

export function getPrismaClient() {
  if (globalForPrisma.prisma && canReuseCachedPool()) {
    return globalForPrisma.prisma;
  }

  return createPrismaClient();
}

function isRecoverableConnectionError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);

  return /connection terminated unexpectedly|connection closed|econnreset|etimedout|epipe/i.test(
    message,
  );
}

async function resetPrismaConnection() {
  const currentClient = globalForPrisma.prisma;
  const currentPool = globalForPrisma.prismaPool;

  globalForPrisma.prisma = undefined;
  globalForPrisma.prismaPool = undefined;
  globalForPrisma.prismaConnectionString = undefined;

  await currentClient?.$disconnect().catch(() => undefined);
  await currentPool?.end().catch(() => undefined);

  return createPrismaClient();
}

export async function withPrismaRetry<T>(
  operation: (client: PrismaClient) => Promise<T>,
) {
  try {
    return await operation(getPrismaClient());
  } catch (error) {
    if (!isRecoverableConnectionError(error)) {
      throw error;
    }

    const client = await resetPrismaConnection();
    return operation(client);
  }
}

export const prisma = getPrismaClient();
