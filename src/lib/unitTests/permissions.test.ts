import { describe, expect, it } from "vitest";
import {
  canManageContacts,
  canManageUsers,
  canViewReports,
  canDeleteContact,
} from "./permissions";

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
