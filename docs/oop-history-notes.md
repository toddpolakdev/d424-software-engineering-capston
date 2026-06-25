# OOP Usage in Contact History Tracking

The contact history feature uses object-oriented programming to separate history-tracking logic from the contact server actions. This improves maintainability because the server action is responsible for saving data, while the history classes are responsible for determining what changed.

## Inheritance

The history feature uses inheritance through a shared abstract base class named `BaseHistoryEvent`.

`BaseHistoryEvent` defines common behavior for history events, including value normalization, change detection, and creation of standardized history change objects.

The following classes extend `BaseHistoryEvent`:

- `ContactUpdatedHistoryEvent`
- `ContactCreatedHistoryEvent`

This allows each contact history event type to reuse shared logic while still defining its own event-specific behavior.

## Encapsulation

The comparison logic for contact changes is encapsulated inside the history event classes instead of being written directly inside the contact server actions.

For example, `ContactUpdatedHistoryEvent` receives the original contact data and the updated contact values. It determines which fields changed and returns a list of history changes. This keeps the `updateContact()` server action focused on validation, database updates, and saving history records.

The class hides the internal details of how values are normalized and compared. Other parts of the application only need to call `getChanges()`.

## Polymorphism

The history classes demonstrate polymorphism because multiple event classes share the same method name, `getChanges()`, but each class implements the method differently.

`ContactUpdatedHistoryEvent` compares old and new contact values and returns one history record for each changed field.

`ContactCreatedHistoryEvent` returns a single history record describing the newly created contact.

Because both classes expose the same `getChanges()` method, the application can work with different history event types in a consistent way while allowing each class to provide its own behavior.

## Benefit to the Application

This design keeps the contact history feature easier to expand. Future event types, such as contact deletion or ownership changes, can be added by creating new classes that extend `BaseHistoryEvent` and implement their own `getChanges()` logic.

This supports a cleaner architecture and demonstrates practical use of inheritance, encapsulation, and polymorphism in the Capstone CRM application.
