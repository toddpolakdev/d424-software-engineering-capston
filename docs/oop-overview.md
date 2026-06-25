## Object-Oriented Programming Concepts

This project includes object-oriented programming principles through inheritance, polymorphism, and encapsulation.

### Inheritance

Inheritance is used in the entity and report model classes.

The `BaseEntity` class contains shared properties that are common to multiple application models, such as `id`, `createdAt`, and `updatedAt`. The `User` and `Contact` classes extend `BaseEntity`, allowing them to reuse the shared base properties while also defining their own specific fields.

Inheritance is also used in the reporting structure. The `BaseReport` class defines shared report behavior and report metadata, such as the report title and generated timestamp. Report-specific classes such as `ContactSummaryReport` and `CompanyReport` extend `BaseReport` to create specialized reports while reusing the shared report structure.

### Polymorphism

Polymorphism is used through the report classes. Each report class follows the same general report structure from `BaseReport`, but each subclass provides its own report-specific behavior and output.

For example, `ContactSummaryReport` generates summary information about contacts, while `CompanyReport` groups or organizes contact information by company. Both reports can be treated as report objects, but each one produces different results based on its own implementation.

This allows the application to use a consistent reporting pattern while supporting multiple types of reports.

### Encapsulation

Encapsulation is used by organizing business logic inside dedicated classes instead of scattering that logic directly throughout the UI components.

The entity classes encapsulate contact and user-related data structures. The report classes encapsulate report generation logic, keeping reporting behavior separate from the page components. This makes the code easier to maintain because the UI can display report results without needing to know all of the internal logic used to generate them.

By separating data models, report logic, and UI rendering, the project keeps related behavior grouped together and reduces unnecessary dependencies between different parts of the application.
