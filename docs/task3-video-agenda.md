# Panopto Video Agenda

## Capstone CRM Software Application Demonstration

## Purpose of Video

This Panopto video demonstrates the functionality of the Capstone CRM software application and summarizes the tools used to design, develop, test, and run the product.

---

## 1. Introduction

In this video, I will demonstrate my Capstone CRM application. The software product is a full-stack web application designed to help users manage contact records, organize customer information, view reports, and restrict administrative features based on user role.

The application includes authentication, role-based access control, contact management, reporting, validation, history tracking, reusable components, and unit testing.

---

## 2. Tools Used

The application was built using the following tools and technologies:

- **Next.js** for the full-stack web application framework
- **React** for building reusable user interface components
- **TypeScript** for type safety and improved maintainability
- **CSS Modules** for component-level styling
- **Prisma** for database modeling and database access
- **PostgreSQL / Neon** for cloud database storage
- **NextAuth** for authentication and session management
- **Vitest** for unit testing
- **GitLab** for source control and project submission
- **Vercel** for cloud deployment
- **Panopto** for the required video recording

---

## 3. Application Login and Authentication Demonstration

I will begin by showing the sign-in page and logging in to the application.

Demonstration points:

- Show the login screen
- Log in as an Admin user
- Show that authenticated users can access protected pages
- Explain that unauthenticated users are redirected away from protected application areas

---

## 4. Dashboard / Home Page Demonstration

Next, I will show the main dashboard area of the application.

Demonstration points:

- Show the application layout
- Show the sidebar navigation
- Show the header area
- Explain that the dashboard provides entry points to the main CRM features

---

## 5. Contact Management Demonstration

I will then demonstrate the contact management functionality.

Demonstration points:

- View the contacts page
- Search and filter contacts
- Add a new contact
- Show required validation fields
- Edit an existing contact
- Save changes
- Confirm the contact list updates after changes
- Show contact history tracking after contact changes

---

## 6. Delete Contact and Role-Based Access Demonstration

Next, I will demonstrate the delete contact functionality and explain how it is protected.

Demonstration points:

- Show that Admin users can delete contacts
- Explain that the delete contact server action requires an Admin role
- Explain that Standard Users are not allowed to delete contacts
- Reference that this permission rule was also verified with unit tests

---

## 7. Reports Demonstration

Next, I will demonstrate the reports page.

Demonstration points:

- Show total contact count
- Show recently added contacts
- Show contacts grouped by company
- Show contacts grouped by owner/user
- Show the generated timestamp
- Explain that the reports summarize CRM data for business review

---

## 8. Testing Summary

I will summarize how the software was tested.

Testing points:

- Unit tests were created using Vitest
- Contact validation tests confirmed that invalid contact data is rejected
- Contact validation tests confirmed that valid data is cleaned and formatted
- Permission tests confirmed role-based access logic
- Delete contact tests confirmed Admin users can delete contacts and Standard Users cannot
- The final test run showed 3 test files passing and 11 tests passing

---

## 9. Summary of Functionality

The completed software product includes the following major features:

- User authentication
- Admin and Standard User roles
- Protected routes
- Contact create, read, update, and delete functionality
- Admin-only delete protection
- Contact validation
- Contact history tracking
- Search and filtering
- Reports
- Reusable UI components
- Responsive styling
- Unit testing
- Cloud-ready full-stack architecture

---

## 10. Closing

This concludes the demonstration of the Capstone CRM software application. The product meets the main project goals by providing a functioning full-stack CRM system with authentication, role-based security, database-backed contact management, reporting, validation, testing, and deployment-ready architecture.
