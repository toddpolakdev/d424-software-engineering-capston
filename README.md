# Capstone CRM

Capstone CRM is a full-stack contact management web application built for the WGU Software Engineering Capstone project. The application allows users to manage contacts, search and filter contact records, view reports, and access the system based on assigned user roles.

## Features

- User authentication
- Admin and standard user roles
- Protected application routes
- Contact create, read, update, and delete functionality
- Contact search and filtering
- Contact history tracking
- Report dashboard
- Dark and light mode
- Responsive desktop and mobile layouts
- Object-oriented programming structure for users, contacts, and reports

## Tech Stack

- Next.js
- React
- TypeScript
- CSS Modules
- Prisma ORM
- PostgreSQL
- Neon Database
- NextAuth
- Vercel

## Local Setup Guide

### 1. Clone the Repository

```bash
git clone <repository-url>
cd d424-software-engineering-capstone
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root of the project.

```env
DATABASE_URL="your-neon-or-local-postgresql-connection-string"
AUTH_SECRET="your-auth-secret"
NEXTAUTH_URL="http://localhost:3000"
```

If the project uses `NEXTAUTH_SECRET` instead of `AUTH_SECRET`, use the variable name already configured in the authentication files.

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run Database Migrations

```bash
npx prisma migrate dev
```

### 6. Seed the Database

```bash
npx prisma db seed
```

### 7. Start the Development Server

```bash
npm run dev
```

The application will run locally at:

```text
http://localhost:3000
```

## Test Users

The seed script creates sample users for testing.

| Role          | Purpose                               |
| ------------- | ------------------------------------- |
| Admin         | Can access admin-only functionality   |
| Standard User | Can access standard CRM functionality |

Use the seeded credentials from the project seed file when testing locally.

## Main Application Pages

| Page        | Purpose                                                     |
| ----------- | ----------------------------------------------------------- |
| Home        | Main dashboard landing page                                 |
| Contacts    | Contact management, search, filtering, create, edit, delete |
| Reports     | Summary reports and grouped contact data                    |
| Users/Admin | Admin user management, when available                       |

## Object-Oriented Programming

This project includes object-oriented programming concepts to organize shared logic, reduce repeated code, and keep business rules separated from UI components.

### Inheritance

Inheritance is used through shared base classes.

- `BaseEntity` provides shared properties and behavior for entity models.
- `User` extends `BaseEntity`.
- `Contact` extends `BaseEntity`.
- `BaseReport` provides shared report structure.
- `ContactSummaryReport` extends `BaseReport`.
- `CompanyReport` extends `BaseReport`.

This allows common functionality to be defined once and reused by more specific classes.

### Polymorphism

Polymorphism is used in the report classes.

Each report class follows the same base report structure but produces different report output. For example, `ContactSummaryReport` and `CompanyReport` can both be handled as report objects while each class generates its own specific data.

This makes the reporting code easier to expand because new report types can be added without rewriting the shared report structure.

### Encapsulation

Encapsulation is used by keeping entity and report logic inside dedicated classes and helper files instead of spreading that logic throughout the UI.

Examples include:

- Contact and user data are organized through model classes.
- Report calculations are handled inside report classes.
- Mapping and formatting logic is separated from page components.
- Server actions control database changes instead of allowing UI components to directly modify the database.

This improves maintainability because the UI can focus on display while business logic stays isolated in reusable files.

## Deployment Overview

The application is designed to be deployed on Vercel with a Neon PostgreSQL production database.

General deployment steps:

1. Push the completed project to the repository.
2. Import the project into Vercel.
3. Add production environment variables in Vercel.
4. Connect the Neon production database.
5. Run Prisma migrations against the production database.
6. Deploy the application.
7. Verify authentication, contact management, reports, and role-based access.

## Useful Commands

```bash
npm run dev
npm run build
npm run lint
npx prisma generate
npx prisma migrate dev
npx prisma studio
npx prisma db seed
```

## Project Status

This project was completed as part of the WGU Software Engineering Capstone. It demonstrates full-stack application development, database integration, authentication, role-based access control, object-oriented programming, responsive UI design, testing, documentation, and cloud deployment.

## Documentation

- [User Guide](docs/USER_GUIDE.md)
- [Maintenance Guide](docs/MAINTENANCE_GUIDE.md)
- [Project Diagrams](docs/DIAGRAMS.md)
