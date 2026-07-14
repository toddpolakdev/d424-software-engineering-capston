#!/usr/bin/env bash
set -e

echo "Installing dependencies..."
npm ci

echo "Generating Prisma client..."
npx prisma generate

echo "Running lint..."
npm run lint

echo "Deploying to Vercel production..."
vercel deploy --prod