## Software Product Testing

The software product was tested using unit tests to verify that core business logic worked correctly before deployment. Unit testing was selected because it allows individual functions, validation rules, and authorization rules to be tested separately from the user interface and database. This helped confirm that the application logic behaved as expected before relying on manual browser testing.

The unit tests focused on business logic used by the Capstone CRM application, including contact validation and role-based permission logic. These areas were selected because they directly support the main business requirements of the software product: managing contacts, validating submitted contact data, and protecting administrative features such as contact deletion.

## Unit Test Plan

| Test Plan Item  | Description                                                                                                                            |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Test Name       | Capstone CRM Business Logic Unit Tests                                                                                                 |
| Test Type       | Unit Test                                                                                                                              |
| Testing Tool    | Vitest                                                                                                                                 |
| Test Command    | `npm run test`                                                                                                                         |
| Purpose         | Verify that selected application logic works correctly without requiring the full user interface, database, or deployment environment. |
| Features Tested | Contact validation, role permissions, and delete contact authorization rules.                                                          |
| Test Data       | Sample contact records, invalid contact values, valid contact values, and sample user roles.                                           |
| Expected Result | The test suite should pass with all expected values matching the actual returned values.                                               |
| Actual Result   | The unit tests passed successfully: 3 test files passed and 11 tests passed.                                                           |
| Evidence        | Screenshots were captured showing the unit test scripts and passing terminal results.                                                  |

## Unit Test Cases

| Test Case ID | Unit Test File                                | Test Scenario                                                                                | Expected Result                                                                                          | Actual Result |
| ------------ | --------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------- |
| UT-001       | `src/lib/unitTests/smoke.test.ts`             | Verify that the Vitest unit test environment runs successfully.                              | The test runner completes one passing smoke test.                                                        | Passed        |
| UT-002       | `src/lib/unitTests/contactValidation.test.ts` | Validate a complete contact with first name, last name, email, phone, company, and category. | Validation returns `isValid: true` and no errors.                                                        | Passed        |
| UT-003       | `src/lib/unitTests/contactValidation.test.ts` | Validate a contact with missing first name, missing last name, and invalid email.            | Validation returns `isValid: false` and returns errors for first name, last name, and email.             | Passed        |
| UT-004       | `src/lib/unitTests/contactValidation.test.ts` | Validate a contact with an incomplete phone number.                                          | Validation returns `isValid: false` and returns a phone number error.                                    | Passed        |
| UT-005       | `src/lib/unitTests/contactValidation.test.ts` | Validate that clean contact values are returned after trimming and formatting.               | Email is lowercased, names/company/category are trimmed, and phone number is formatted.                  | Passed        |
| UT-006       | `src/lib/unitTests/permissions.test.ts`       | Verify Admin user permissions.                                                               | Admin users can manage users, manage contacts, view reports, and delete contacts.                        | Passed        |
| UT-007       | `src/lib/unitTests/permissions.test.ts`       | Verify Standard User permissions.                                                            | Standard Users cannot manage users and cannot delete contacts, but can manage contacts and view reports. | Passed        |

## Unit Test Scripts

The unit tests were written using Vitest. The main test scripts are shown below.

### Contact Validation Unit Test Script

```ts
import { describe, expect, it } from "vitest";
import { validateContact } from "../validation/contactValidation";

describe("contact validation", () => {
  it("returns no errors for a valid contact", () => {
    const result = validateContact({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      phone: "555-123-4567",
      company: "Acme Corp",
      category: "Customer",
    });

    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("requires first name, last name, and valid email", () => {
    const result = validateContact({
      firstName: "",
      lastName: "",
      email: "not-an-email",
      phone: "555-123-4567",
      company: "Acme Corp",
      category: "Customer",
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.firstName).toBe("First name is required.");
    expect(result.errors.lastName).toBe("Last name is required.");
    expect(result.errors.email).toBe("Enter a valid email address.");
  });

  it("requires phone numbers to include a 10-digit number with area code", () => {
    const result = validateContact({
      firstName: "Jane",
      lastName: "Smith",
      email: "jane@example.com",
      phone: "555-1234",
      company: "Globex",
      category: "Lead",
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.phone).toBe(
      "Phone number must include a 10-digit number with area code.",
    );
  });

  it("formats and cleans valid contact values", () => {
    const result = validateContact({
      firstName: " Jane ",
      lastName: " Smith ",
      email: "JANE@EXAMPLE.COM",
      phone: "5551234567",
      company: " Globex ",
      category: " Lead ",
    });

    expect(result.isValid).toBe(true);
    expect(result.values.firstName).toBe("Jane");
    expect(result.values.lastName).toBe("Smith");
    expect(result.values.email).toBe("jane@example.com");
    expect(result.values.phone).toBe("(555) 123-4567");
    expect(result.values.company).toBe("Globex");
    expect(result.values.category).toBe("Lead");
  });
});
```

### Role Permission Unit Test Script

```ts
import { describe, expect, it } from "vitest";
import {
  canManageContacts,
  canManageUsers,
  canViewReports,
  canDeleteContact,
} from "../permissions";

describe("role permission helpers", () => {
  it("allows admin users to manage users", () => {
    expect(canManageUsers("ADMIN")).toBe(true);
  });

  it("prevents standard users from managing users", () => {
    expect(canManageUsers("USER")).toBe(false);
  });

  it("allows admin and standard users to manage contacts", () => {
    expect(canManageContacts("ADMIN")).toBe(true);
    expect(canManageContacts("USER")).toBe(true);
  });

  it("allows admin and standard users to view reports", () => {
    expect(canViewReports("ADMIN")).toBe(true);
    expect(canViewReports("USER")).toBe(true);
  });

  it("allows admin users to delete contacts", () => {
    expect(canDeleteContact("ADMIN")).toBe(true);
  });

  it("prevents standard users from deleting contacts", () => {
    expect(canDeleteContact("USER")).toBe(false);
  });
});
```

## Unit Test Results

The unit tests were executed using the npm test script.

```bash
npm run test
```

The tests passed successfully and confirmed that the tested business logic returned the expected results. The final test run showed 3 passing test files and 11 passing tests.

```txt
Test Files  3 passed (3)
Tests       11 passed (11)
```

The role permission tests confirmed that administrative actions are limited to users with the ADMIN role. The delete contact permission tests confirmed that Admin users can delete contacts and Standard Users cannot delete contacts. The contact validation tests confirmed that invalid contact data is rejected before submission and that valid contact data is cleaned and formatted consistently.

## Unit Test Evidence Screenshots

The following screenshots document the unit test scripts and passing unit test results for the Capstone CRM application.

## Contact Validation Unit Test Script

![Contact validation unit test script](/docs/screenshots/unit-test-contact-validation-script.jpg)

## Role Permission Unit Test Script

![Role permission unit test script](/docs/screenshots/unit-test-permissions-script.jpg)

## Passing Unit Test Results

![Passing unit test results](/docs/screenshots/unit-test-results-passed.jpg)

## Summary of Changes Resulting from Completed Tests

The completed unit tests verified that the selected business logic worked as expected. During testing, the contact validation unit test was updated to match the actual `ContactValidationInput` type used by the application. The test data was changed to use `category` instead of `type`, and unsupported fields such as `notes` were removed. The assertions were also updated to check `result.errors` and `result.values`, which match the actual structure returned by the `validateContact` function.

The unit test import path was updated to use a relative import so Vitest could correctly resolve the validation file during the test run. This corrected the test environment without requiring changes to the application code.

The delete contact authorization test confirmed that only Admin users should be able to delete contacts. No change was required to the delete contact server action because the application already calls `requireAdmin()` before deleting a contact. The unit test results confirmed that this authorization rule was represented correctly in the permission logic.

Based on the completed unit tests, no major application code changes were required. The main changes were test script corrections and documentation updates so the unit tests accurately reflected the application's current validation and permission behavior.
