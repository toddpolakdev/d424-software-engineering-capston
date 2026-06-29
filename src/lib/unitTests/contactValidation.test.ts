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
