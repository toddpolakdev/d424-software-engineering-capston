# Capstone CRM User Guide

## Overview

Capstone CRM is a contact management application that allows users to manage customer and business contact information. Users can add new contacts, update existing contacts, delete contacts, search contact records, filter contacts by type, and view reports.

The application includes role-based access so that different users may have different permissions depending on their assigned role.

## Signing In

1. Open the Capstone CRM application.
2. Select **Sign In**.
3. Enter your email and password.
4. After signing in, you will be redirected to the main dashboard.

If your login is successful, your user information will appear in the application header.

## Home Page

The Home page acts as the main dashboard for the application.

From the Home page, users can navigate to:

- Contacts
- Reports
- Admin or user management areas, if available for the signed-in role

## Contacts Page

The Contacts page is the main area for managing contact records.

### Viewing Contacts

Each contact record displays information such as:

- Contact name
- Email address
- Phone number
- Company
- Contact type
- Notes, when available
- Contact owner or related user information, when available

Contacts are displayed in a responsive layout. On desktop, contacts appear in a grid-style layout. On mobile, contacts appear as cards for easier viewing.

### Searching Contacts

Use the search field on the Contacts page to find contacts by keyword.

Search may match contact information such as:

- First name
- Last name
- Email
- Phone
- Company
- Notes

Matching search text may be highlighted to make results easier to scan.

### Filtering Contacts

Contacts can be filtered by contact type.

When viewing all contact types, the Type column can be sorted. When filtering by a specific type, the Type column remains visible, but sorting for that column is disabled because all visible records share the same type.

### Sorting Contacts

Column headings can be selected to sort contact records.

Sorting is available for supported columns such as:

- Name
- Email
- Company
- Type, when viewing all types

Selecting the same sortable column again changes the sort direction.

### Adding a Contact

1. Go to the Contacts page.
2. Fill out the new contact form.
3. Enter the required contact information.
4. Select **Save** or **Add Contact**.

After the contact is created, the contact list updates and displays the new record.

### Editing a Contact

1. Find the contact in the Contacts list.
2. Select the edit action.
3. Update the contact information.
4. Select **Save**.

After saving, the updated contact information appears in the list.

### Deleting a Contact

1. Find the contact in the Contacts list.
2. Select the delete action.
3. Confirm the delete action when prompted.

Deleted contacts are removed from the contact list.

## Contact History

When a contact is updated, the application records contact history information. This helps track changes made to contact records.

History entries may include details such as:

- The user who made the update
- The previous contact value
- The updated contact value
- The date or time of the change

## Reports Page

The Reports page provides summary information about contacts in the system.

Reports may include:

- Total number of contacts
- Recently added contacts
- Contacts grouped by company
- Contacts grouped by owner or user
- Report generated timestamp

The Reports page is intended to give users a quick overview of contact data.

## Dark and Light Mode

The application supports dark and light display modes.

Users can switch between modes to improve readability based on preference or environment.

## User Roles

Capstone CRM includes role-based access control.

### Admin User

An admin user may have access to additional application features such as:

- Managing users
- Viewing admin-only areas
- Performing restricted actions

### Standard User

A standard user can access the main CRM features needed to manage contact information.

Standard users may have limited access to administrative functionality.

## Logging Out

To end the session, select the sign-out option from the application header or user menu.

After signing out, protected pages will no longer be available until the user signs in again.

## Common Troubleshooting

### I cannot access a page

The page may require you to be signed in, or it may require an admin role.

### My contact is not showing

Check the current search term, filter, and page number. Clear the search and filters to view all contacts.

### I cannot save a contact

Make sure all required fields are completed and that the entered information is valid.

### I do not see admin options

Your account may be assigned a standard user role instead of an admin role.

## Support and Maintenance

For setup, deployment, or maintenance information, refer to the project README and maintenance guide.
