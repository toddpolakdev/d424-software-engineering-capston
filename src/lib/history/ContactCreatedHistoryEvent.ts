import {
  BaseHistoryEvent,
  type ContactHistoryChange,
} from "./BaseHistoryEvent";

type CreatedContactValues = {
  firstName: string;
  lastName: string;
  email: string;
};

export class ContactCreatedHistoryEvent extends BaseHistoryEvent {
  constructor(private readonly contactValues: CreatedContactValues) {
    super();
  }

  getChanges(): ContactHistoryChange[] {
    const fullName =
      `${this.contactValues.firstName} ${this.contactValues.lastName}`.trim();

    return [
      this.createChange(
        "contact",
        null,
        `${fullName} (${this.contactValues.email})`,
      ),
    ];
  }
}
