# Capstone CRM Maintenance Guide

## Overview

This maintenance guide describes how to maintain, update, troubleshoot, and support the Capstone CRM application after deployment.

Capstone CRM is a full-stack web application built with Next.js, React, TypeScript, Prisma, PostgreSQL, NextAuth, Neon, and Vercel.

## Application Maintenance Responsibilities

Maintenance tasks include:

- Reviewing application errors
- Updating dependencies
- Managing database migrations
- Monitoring the production database
- Managing environment variables
- Verifying authentication
- Testing role-based access
- Reviewing application logs
- Backing up or preserving important data
- Updating project documentation as features change

## Local Development Maintenance

To run the application locally:

```bash
npm install
npm run dev
```

The local application runs at:

```text
http://localhost:3000
```

Before making changes, confirm that the local environment variables are configured correctly.

Required variables may include:

```env
DATABASE_URL="your-database-connection-string"
AUTH_SECRET="your-auth-secret"
NEXTAUTH_URL="http://localhost:3000"
```

Use the exact variable names currently configured in the project.

## Database Maintenance

The application uses Prisma ORM with PostgreSQL.

### Generate Prisma Client

Run this command after Prisma schema changes:

```bash
npx prisma generate
```

### Create a Local Migration

When the Prisma schema changes, create a migration:

```bash
npx prisma migrate dev
```

### View Local Database Records

Use Prisma Studio to inspect local data:

```bash
npx prisma studio
```

### Seed the Database

To reload sample data:

```bash
npx prisma db seed
```

## Production Database Maintenance

The production database is hosted with Neon PostgreSQL.

When maintaining the production database:

- Keep the production database connection string private.
- Store production environment variables in Vercel.
- Do not commit `.env` files to the repository.
- Apply schema changes carefully.
- Test migrations locally before applying them to production.
- Verify the application after each database change.

## Deployment Maintenance

The application is deployed with Vercel.

Typical deployment flow:

1. Commit changes to the project repository.
2. Push the branch to the remote repository.
3. Open or review the deployment in Vercel.
4. Confirm the build completes successfully.
5. Test the deployed application.

Before deploying, run:

```bash
npm run lint
npm run build
```

Both commands should pass before production deployment.

## Environment Variable Maintenance

Environment variables should be managed separately for local development and production.

### Local Environment

Local variables are stored in:

```text
.env
```

### Production Environment

Production variables are stored in the Vercel project settings.

Important environment variables may include:

| Variable     | Purpose                               |
| ------------ | ------------------------------------- |
| DATABASE_URL | PostgreSQL database connection string |
| AUTH_SECRET  | Authentication secret                 |
| NEXTAUTH_URL | Application URL                       |

Do not expose secret values in screenshots, documentation, commits, or videos.

## Authentication Maintenance

The application uses authentication to protect private pages.

When maintaining authentication:

- Confirm users can sign in.
- Confirm users can sign out.
- Confirm protected pages redirect unauthenticated users.
- Confirm admin-only features are hidden or blocked for standard users.
- Confirm session information displays correctly in the application header.

## Role-Based Access Maintenance

The application includes Admin and Standard User roles.

When changing role-based behavior:

1. Test with an admin account.
2. Test with a standard user account.
3. Verify that restricted actions are only available to authorized users.
4. Verify that standard users cannot access admin-only functionality.

## Contact Management Maintenance

The Contacts page should be tested after any UI, database, or server action changes.

Verify that users can:

- Add contacts
- Edit contacts
- Delete contacts
- Search contacts
- Filter contacts by type
- Sort contact records
- View contact history
- Use the page on desktop and mobile layouts

## Reports Maintenance

The Reports page should be tested after changes to contact data, database queries, or report classes.

Verify that reports display:

- Total contacts
- Recently added contacts
- Contacts grouped by company
- Contacts grouped by owner or user
- Report generated timestamp

If new report types are added, they should follow the existing object-oriented report structure.

## Object-Oriented Code Maintenance

The project includes object-oriented programming concepts through entity, report, and contact history event classes.

When maintaining OOP code:

- Keep shared entity behavior in `BaseEntity`.
- Keep shared report behavior in `BaseReport`.
- Add new report types by extending `BaseReport`.
- Keep report calculations out of UI components when possible.
- Keep shared history event behavior in `BaseHistoryEvent`.
- Add new contact history event types by extending `BaseHistoryEvent`.
- Keep contact history comparison logic out of server actions when possible.
- Keep mapping and formatting logic in helper files instead of page components.

This keeps the project easier to maintain and easier to explain during review.

## Dependency Maintenance

Periodically review dependencies for updates.

Useful commands:

```bash
npm outdated
npm install
npm run lint
npm run build
```

After updating dependencies:

1. Run lint.
2. Run a production build.
3. Test authentication.
4. Test contact CRUD.
5. Test reports.
6. Test the deployed application.

## Troubleshooting

### Application will not start locally

Check that dependencies are installed:

```bash
npm install
```

Check that environment variables exist in `.env`.

Then restart the development server:

```bash
npm run dev
```

### Database connection fails

Check the `DATABASE_URL`.

Confirm that:

- The database exists.
- The connection string is correct.
- The database provider is available.
- Prisma has been generated.

Run:

```bash
npx prisma generate
```

### Prisma errors occur

Try regenerating Prisma Client:

```bash
npx prisma generate
```

If the schema changed, run:

```bash
npx prisma migrate dev
```

### Authentication does not work

Check the authentication environment variables.

Confirm that:

- The auth secret exists.
- The application URL is correct.
- Test users exist in the database.
- The database seed script has been run if needed.

### Vercel deployment fails

Check the Vercel build logs.

Common issues include:

- Missing environment variables
- TypeScript errors
- ESLint errors
- Prisma Client not generated
- Database connection issues

Run locally before redeploying:

```bash
npm run lint
npm run build
```

## Backup and Recovery Considerations

For a production application, database backups should be reviewed and configured through the database provider.

Recommended practices:

- Use Neon’s available backup or branching features when applicable.
- Avoid manual production database edits unless necessary.
- Export important data before major schema changes.
- Test schema changes in development before production.

## Documentation Maintenance

Update documentation when:

- Setup steps change
- Environment variables change
- New features are added
- User roles change
- Deployment steps change
- Database schema changes
- Screenshots are updated

Important documentation files include:

- `README.md`
- `USER_GUIDE.md`
- `MAINTENANCE_GUIDE.md`
- branch history notes
- Panopto summary or script

## Maintenance Checklist

Before each final deployment or project submission, verify:

- `npm run lint` passes
- `npm run build` passes
- Local login works
- Production login works
- Contact CRUD works
- Search and filters work
- Reports display correctly
- Admin restrictions work
- Standard user restrictions work
- Production environment variables are set
- Screenshots are captured
- Documentation is updated

## Conclusion

This guide provides the core maintenance steps for keeping Capstone CRM stable after development. Regular testing, dependency review, database monitoring, and documentation updates will help keep the application reliable and easier to support.
