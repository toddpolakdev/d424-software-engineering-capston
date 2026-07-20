# Container Image Documentation

This document describes how container images were implemented for the Capstone CRM application.

## Container Image Tool

Docker was used to implement the container image requirement.

The project includes the following Docker files:

```txt
Dockerfile
.dockerignore
```

The Dockerfile allows the application to be built and run as a production-style container image.

## Dockerfile Overview

The Dockerfile uses a multi-stage build process.

### Dependency Stage

The dependency stage installs the application dependencies.

It also copies the Prisma schema and Prisma configuration before running `npm ci` because the project runs Prisma generation during installation.

### Build Stage

The build stage generates the Prisma client and builds the Next.js application.

The build stage uses placeholder database URLs because Prisma requires `DATABASE_URL` and `DIRECT_URL` to exist during client generation and build time.

These placeholder values are not real production credentials.

### Runner Stage

The runner stage starts the production application.

The final running container does not include real database secrets in the Dockerfile. Runtime secrets are provided through environment variables.

## Build-Time Placeholder Environment Variables

The Dockerfile includes placeholder values for:

```txt
DATABASE_URL
DIRECT_URL
```

These are required only during image build so Prisma can resolve environment variables while generating the Prisma client.

The placeholder values are not used as production database credentials.

Real credentials are supplied at runtime through an environment file for local Docker testing or through Vercel environment variables in production.

## Building the Docker Image

The Docker image can be built with:

```bash
docker build -t capstone-crm:latest .
```

The project also includes a package script:

```bash
npm run docker:build
```

## Running the Docker Image Locally

The Docker image can be run locally with:

```bash
docker run --env-file .env.docker -p 3000:3000 capstone-crm:latest
```

The project also includes a package script:

```bash
npm run docker:run
```

The `.env.docker` file is used only for local Docker testing and is not committed to GitLab.

## Runtime Environment Variables

The running Docker container requires the following runtime environment variables:

```txt
DATABASE_URL
DIRECT_URL
AUTH_SECRET
AUTH_TRUST_HOST
NEXTAUTH_URL
AUTH_URL
```

For local Docker testing, these values are supplied through:

```txt
.env.docker
```

For production deployment, these values are supplied through Vercel environment variables.

## Security Notes

Real database credentials and authentication secrets are not copied into the Docker image.

The following files are ignored and should not be committed:

```txt
.env
.env.local
.env.docker
.env.*
.vercel
```

The Docker image is intended to prove that the application can be packaged and run in a repeatable containerized environment.

## Vercel Runtime Note

The live production deployment uses Vercel’s managed cloud deployment pipeline.

Vercel does not use the custom Docker image as the production runtime for this project. Instead, the Docker image implementation provides a repeatable containerized build and runtime validation artifact for the capstone requirement.

## Verification

The container image was verified with the following commands:

```bash
npm run docker:build
```

```bash
npm run docker:run
```

After running the container, the application was verified at:

```txt
http://localhost:3000
```

The application loaded successfully, connected to the database through runtime environment variables, and allowed authentication from the Docker container.
