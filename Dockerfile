FROM node:22-alpine AS deps

WORKDIR /app

# Build-time placeholders only.
# Prisma requires DATABASE_URL and DIRECT_URL during npm install / prisma generate.
# Real database credentials are supplied at runtime through .env.docker locally
# or through Vercel environment variables in production.
ENV DATABASE_URL="postgresql://build_user:build_password@localhost:5432/build_db?schema=public"
ENV DIRECT_URL="postgresql://build_user:build_password@localhost:5432/build_db?schema=public"

COPY package*.json ./
COPY prisma ./prisma
COPY prisma.config.ts ./

RUN npm ci


FROM node:22-alpine AS builder

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

# Build-time placeholders only.
# These are not used by the running container.
ENV DATABASE_URL="postgresql://build_user:build_password@localhost:5432/build_db?schema=public"
ENV DIRECT_URL="postgresql://build_user:build_password@localhost:5432/build_db?schema=public"

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npx prisma generate
RUN npm run build


FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=builder /app ./

EXPOSE 3000

CMD ["npm", "run", "start"]