# Deployment Documentation

This document describes how the Capstone CRM application was deployed to a cloud service provider and how deployment automation was implemented.

## Cloud Provider

The application was deployed using Vercel.

Vercel was selected because the Capstone CRM application was built with Next.js, and Vercel provides strong support for building and deploying Next.js applications. Vercel also provides managed hosting, build logs, preview deployments, production deployments, environment variable management, and Git-based deployment automation.

## Production Database

The production database is hosted with Neon PostgreSQL.

Neon was selected because it provides a managed PostgreSQL database that works well with Prisma and Vercel. The application uses Prisma to connect to the PostgreSQL database.

Database credentials are stored as environment variables and are not committed to GitLab.

## Production Environment Variables

The following environment variables are configured in Vercel for production:

```txt
DATABASE_URL
DIRECT_URL
AUTH_SECRET
AUTH_TRUST_HOST
NEXTAUTH_URL
AUTH_URL
```

The `DATABASE_URL` value uses the production Neon PostgreSQL connection string.

The `DIRECT_URL` value uses the direct Neon PostgreSQL connection string.

The `AUTH_SECRET` value is used by Auth.js / NextAuth for authentication security.

The `AUTH_TRUST_HOST` value is set to allow the application to trust the production host.

The `NEXTAUTH_URL` and `AUTH_URL` values are set to the deployed Vercel production URL so authentication redirects use the production application URL instead of a local development URL.

## Primary Deployment Automation

The primary deployment process uses Vercel’s GitLab integration.

When changes are pushed to the configured production branch, Vercel automatically builds and deploys the application.

The production branch used for deployment is:

```txt
working-branch
```

This provides an automated deployment workflow from GitLab to Vercel.

## Manual Deployment Automation Script

The repository also includes a manual Vercel CLI deployment script:

```txt
scripts/deploy-vercel.sh
```

The script installs dependencies, generates the Prisma client, runs linting, and triggers a production deployment using the Vercel CLI.

The script can be run with:

```bash
npm run deploy:vercel
```

The deployment script is included to satisfy the requirement for deployment automation scripts in the GitLab project export.

## Deployment Script

```bash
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
```

## Deployment Notes

The manual deployment script uses Vercel’s cloud build process. This allows production secrets to remain stored in Vercel environment variables instead of being pulled into local files or committed to the repository.

The project can be deployed manually with:

```bash
npm run deploy:vercel
```

The project can also be deployed automatically by pushing changes to the configured GitLab branch:

```bash
git push origin working-branch
```

## Verification Steps

After deployment, the production application was verified by checking the following:

```txt
1. The deployed Vercel URL loads successfully.
2. Login works in production.
3. Contacts page loads in production.
4. Reports page loads in production.
5. Logout redirects to the production login page, not localhost.
6. The production database connection works through Neon PostgreSQL.
```
