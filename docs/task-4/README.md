# Task 4 Submission README

This folder contains the deployment and submission documentation for Task 4 of the Software Engineering Capstone project.

The Capstone CRM application is a full-stack web application built with Next.js, Prisma, and PostgreSQL. The application was deployed to Vercel with Neon PostgreSQL used as the production database.

## Submitted Application Information

**Deployed application URL:**  
[https://toddpolak-d424-capstone.vercel.app](https://toddpolak-d424-capstone.vercel.app)

**GitLab repository URL:**  
[https://gitlab.com/wgu-gitlab-environment/student-repos/toddpolakdev/d424-software-engineering-capstone](https://gitlab.com/wgu-gitlab-environment/student-repos/toddpolakdev/d424-software-engineering-capstone)

**GitLab working branch URL:**  
[https://gitlab.com/wgu-gitlab-environment/student-repos/toddpolakdev/d424-software-engineering-capstone/-/tree/working-branch](https://gitlab.com/wgu-gitlab-environment/student-repos/toddpolakdev/d424-software-engineering-capstone/-/tree/working-branch)

## Task 4 Requirements Covered

### A. Cloud Deployment

The application was deployed to Vercel as a full-stack web application. The production deployment includes authentication, role-based access, contact management, contact history tracking, reporting, and production database connectivity.

### A1. Cloud Provider Justification

Vercel was selected because the application was built with Next.js, and Vercel provides strong support for deploying Next.js applications. Vercel also supports Git-based deployments, production build logs, preview deployments, environment variable management, and a stable production URL.

The production database is hosted with Neon PostgreSQL. Neon was selected because it provides a managed PostgreSQL database that works well with Prisma and Vercel.

### A2. Container Images

Container images were implemented using Docker. The project includes a `Dockerfile` and `.dockerignore` file that allow the application to be built and run as a production-style container image.

The Docker image was built locally and verified by running the production application from the image. Runtime secrets are supplied through environment variables and are not copied into the image or committed to GitLab.

More details are available in:

```txt
docs/task-4/CONTAINER-IMAGES.md
```

### B. GitLab Export and Deployment Automation

The project was exported from GitLab as a compressed file for submission. The export includes the application source code, Docker configuration, deployment automation scripts, documentation, and branch history files.

Deployment is automated through Vercel’s GitLab integration. When changes are pushed to the configured production branch, Vercel automatically builds and deploys the application.

The repository also includes a manual Vercel CLI deployment script:

```txt
scripts/deploy-vercel.sh
```

The script can be run with:

```bash
npm run deploy:vercel
```

More details are available in:

```txt
docs/task-4/DEPLOYMENT.md
```

## Included Task 4 Files

```txt
docs/task-4/README.md
docs/task-4/DEPLOYMENT.md
docs/task-4/CONTAINER-IMAGES.md
```

## Branch History

Branch history will be submitted using the GitLab repository graph.

**GitLab branch history / repository graph URL:**  
[https://gitlab.com/wgu-gitlab-environment/student-repos/toddpolakdev/d424-software-engineering-capstone/-/network/working-branch](https://gitlab.com/wgu-gitlab-environment/student-repos/toddpolakdev/d424-software-engineering-capstone/-/network/working-branch)

## Final Submission Items

The final Task 4 submission includes:

```txt
1. GitLab compressed project export
2. GitLab repository URL
3. Deployed Vercel application URL
4. Branch history documentation
5. Deployment automation scripts
6. Docker container image files
```
