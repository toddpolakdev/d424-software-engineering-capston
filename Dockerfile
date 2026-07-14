FROM node:22-alpine AS deps

WORKDIR /app

ENV DATABASE_URL="postgresql://postgres:postgres@localhost:5432/capstone?schema=public"
ENV DIRECT_URL="postgresql://postgres:postgres@localhost:5432/capstone?schema=public"

COPY package*.json ./
COPY prisma ./prisma
COPY prisma.config.ts ./

RUN npm ci


FROM node:22-alpine AS builder

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1
ENV DATABASE_URL="postgresql://postgres:postgres@localhost:5432/capstone?schema=public"
ENV DIRECT_URL="postgresql://postgres:postgres@localhost:5432/capstone?schema=public"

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