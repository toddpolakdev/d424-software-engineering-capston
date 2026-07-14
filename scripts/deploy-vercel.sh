#!/usr/bin/env bash
set -e

echo "Pulling Vercel production environment settings..."
vercel pull --yes --environment=production

echo "Installing dependencies..."
npm ci

echo "Generating Prisma client..."
npx prisma generate

echo "Running lint..."
npm run lint

echo "Building Vercel production output..."
vercel build --prod

echo "Deploying prebuilt output to Vercel production..."
vercel deploy --prebuilt --prod