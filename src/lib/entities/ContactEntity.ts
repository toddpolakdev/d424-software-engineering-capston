import { BaseEntity } from "./BaseEntity";

export class ContactEntity extends BaseEntity {
  private firstName: string;
  private lastName: string;
  private email: string;
  private phone: string;
  private company: string;
  private category: string;
  private notes: string;

  constructor(
    id: string,
    createdAt: Date,
    updatedAt: Date,
    firstName: string,
    lastName: string,
    email: string,
    phone: string,
    company: string,
    category: string,
    notes: string,
  ) {
    super(id, createdAt, updatedAt);

    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.phone = phone;
    this.company = company;
    this.category = category;
    this.notes = notes;
  }

  getFullName() {
    return `${this.firstName} ${this.lastName}`.trim();
  }

  getEmail() {
    return this.email;
  }

  getPhone() {
    return this.phone;
  }

  getCompany() {
    return this.company;
  }

  getCategory() {
    return this.category;
  }

  getNotes() {
    return this.notes;
  }

  override getDisplayLabel() {
    return this.getFullName();
  }
}
