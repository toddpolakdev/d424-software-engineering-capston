import {
  BaseHistoryEvent,
  type ContactHistoryChange,
} from "./BaseHistoryEvent";

type TrackableContact = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  company: string | null;
  category: string;
  notes: string | null;
};

type ContactUpdateValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  category: string;
  notes?: string | null;
};

const trackedFields = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "company",
  "category",
  "notes",
] as const;

type TrackedField = (typeof trackedFields)[number];

export class ContactUpdatedHistoryEvent extends BaseHistoryEvent {
  constructor(
    private readonly oldContact: TrackableContact,
    private readonly newContactValues: ContactUpdateValues,
  ) {
    super();
  }

  getChanges(): ContactHistoryChange[] {
    return trackedFields
      .filter((fieldName) => this.fieldChanged(fieldName))
      .map((fieldName) =>
        this.createChange(
          fieldName,
          this.oldContact[fieldName],
          this.newContactValues[fieldName],
        ),
      );
  }

  private fieldChanged(fieldName: TrackedField) {
    return this.valuesAreDifferent(
      this.oldContact[fieldName],
      this.newContactValues[fieldName],
    );
  }
}
