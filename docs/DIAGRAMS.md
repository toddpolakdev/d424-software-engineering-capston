# Capstone CRM Diagrams

This document contains project diagrams for the Capstone CRM application, including the application architecture, database relationship overview, user workflow, and object-oriented programming structure.

## 1. Application Architecture Diagram

```mermaid
flowchart TD
    User[User] --> Browser[Web Browser]

    Browser --> Vercel[Vercel Hosted Next.js App]

    Vercel --> Pages[Next.js Pages and Components]
    Vercel --> ServerActions[Server Actions]
    Vercel --> Auth[NextAuth Authentication]

    ServerActions --> Prisma[Prisma ORM]
    Auth --> Prisma

    Prisma --> Neon[(Neon PostgreSQL Database)]

    Pages --> Contacts[Contacts Page]
    Pages --> Reports[Reports Page]
    Pages --> Home[Home Dashboard]

    Contacts --> CRUD[Create, Read, Update, Delete Contacts]
    Reports --> ReportClasses[Report Classes]
```

## 2. Database Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ CONTACT : owns
    USER ||--o{ CONTACT_HISTORY : records
    CONTACT ||--o{ CONTACT_HISTORY : has

    USER {
        string id
        string name
        string email
        string password
        string role
        datetime createdAt
        datetime updatedAt
    }

    CONTACT {
        string id
        string firstName
        string lastName
        string email
        string phone
        string company
        string type
        string notes
        string ownerId
        datetime createdAt
        datetime updatedAt
    }

    CONTACT_HISTORY {
        string id
        string contactId
        string userId
        string previousValue
        string newValue
        datetime createdAt
    }
```

## 3. User Workflow Diagram

```mermaid
flowchart TD
    Start[Open Application] --> SignedIn{Signed In?}

    SignedIn -- No --> Login[Sign In Page]
    Login --> Authenticate[Authenticate User]
    Authenticate --> RoleCheck{Valid User?}

    RoleCheck -- No --> LoginError[Show Login Error]
    RoleCheck -- Yes --> Home[Home Dashboard]

    SignedIn -- Yes --> Home

    Home --> Contacts[Contacts Page]
    Home --> Reports[Reports Page]
    Home --> AdminCheck{Admin User?}

    Contacts --> Search[Search Contacts]
    Contacts --> Filter[Filter Contacts]
    Contacts --> Add[Add Contact]
    Contacts --> Edit[Edit Contact]
    Contacts --> Delete[Delete Contact]

    Add --> UpdateList[Refresh Contact List]
    Edit --> History[Record Contact History]
    History --> UpdateList
    Delete --> UpdateList

    Reports --> GenerateReports[Generate Contact Reports]

    AdminCheck -- Yes --> AdminTools[Admin Features]
    AdminCheck -- No --> StandardAccess[Standard User Access]
```

## 4. Object-Oriented Programming Diagram

```mermaid
classDiagram
    class BaseEntity {
        +string id
        +Date createdAt
        +Date updatedAt
        +getDisplayName()
    }

    class User {
        +string name
        +string email
        +string role
        +isAdmin()
    }

    class Contact {
        +string firstName
        +string lastName
        +string email
        +string phone
        +string company
        +string type
        +getFullName()
    }

    class BaseReport {
        +string title
        +Date generatedAt
        +generate()
    }

    class ContactSummaryReport {
        +number totalContacts
        +generate()
    }

    class CompanyReport {
        +number companyCount
        +generate()
    }

    class BaseHistoryEvent {
        +normalizeValue()
        +hasChanged()
        +getChanges()
    }

    class ContactUpdatedHistoryEvent {
        +getChanges()
    }

    class ContactCreatedHistoryEvent {
        +getChanges()
    }

    BaseEntity <|-- User
    BaseEntity <|-- Contact
    BaseReport <|-- ContactSummaryReport
    BaseReport <|-- CompanyReport
    BaseHistoryEvent <|-- ContactUpdatedHistoryEvent
    BaseHistoryEvent <|-- ContactCreatedHistoryEvent
```

## Diagram Summary

The diagrams show that Capstone CRM uses a full-stack architecture with a Next.js front end, server-side actions, Prisma ORM, authentication, and a Neon PostgreSQL database. The database diagram shows the relationship between users, contacts, and contact history. The workflow diagram explains how users sign in, access protected pages, manage contacts, and view reports. The object-oriented diagram shows how inheritance, polymorphism, and encapsulation are represented through entity classes, report classes, and contact history event classes.
