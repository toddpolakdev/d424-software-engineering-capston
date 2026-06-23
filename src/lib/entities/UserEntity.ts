import { BaseEntity } from "./BaseEntity";

export type UserRole = "ADMIN" | "USER";

export class UserEntity extends BaseEntity {
  private name: string;
  private email: string;
  private role: UserRole;

  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    name: string,
    email: string,
    role: UserRole,
  ) {
    super(id, createdAt, updatedAt);

    this.name = name;
    this.email = email;
    this.role = role;
  }

  getName() {
    return this.name;
  }

  getEmail() {
    return this.email;
  }

  getRole() {
    return this.role;
  }

  isAdmin() {
    return this.role === "ADMIN";
  }

  override getDisplayLabel() {
    return `${this.name} (${this.role})`;
  }
}
