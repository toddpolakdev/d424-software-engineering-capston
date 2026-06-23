import { BaseReport, type ReportRow } from "./BaseReport";

type ContactSummaryReportContact = {
  company: string | null;
  owner: {
    name: string | null;
    email: string;
  } | null;
};

export class ContactSummaryReport extends BaseReport {
  private readonly contacts: ContactSummaryReportContact[];
  private readonly recentlyAddedCount: number;

  constructor(
    contacts: ContactSummaryReportContact[],
    recentlyAddedCount: number,
    generatedAt = new Date(),
  ) {
    super("Contact Summary Report", generatedAt);

    this.contacts = contacts;
    this.recentlyAddedCount = recentlyAddedCount;
  }

  getTotalContacts() {
    return this.contacts.length;
  }

  getCompanyCount() {
    const companies = new Set(
      this.contacts.map((contact) => contact.company || "No company listed"),
    );

    return companies.size;
  }

  getOwnerCount() {
    const owners = new Set(
      this.contacts.map(
        (contact) =>
          contact.owner?.name || contact.owner?.email || "No owner assigned",
      ),
    );

    return owners.size;
  }

  generateRows(): ReportRow[] {
    const formattedGeneratedAt = this.getFormattedGeneratedAt();

    return [
      {
        id: "total-contacts",
        values: {
          label: "Total Contacts",
          value: String(this.getTotalContacts()),
          updatedAt: formattedGeneratedAt,
        },
      },
      {
        id: "recently-added",
        values: {
          label: "Recently Added Contacts",
          value: String(this.recentlyAddedCount),
          updatedAt: formattedGeneratedAt,
        },
      },
      {
        id: "companies-represented",
        values: {
          label: "Companies Represented",
          value: String(this.getCompanyCount()),
          updatedAt: formattedGeneratedAt,
        },
      },
      {
        id: "owners-represented",
        values: {
          label: "Owners Represented",
          value: String(this.getOwnerCount()),
          updatedAt: formattedGeneratedAt,
        },
      },
      {
        id: "report-generated",
        values: {
          label: "Report Generated",
          value: this.getTitle(),
          updatedAt: formattedGeneratedAt,
        },
      },
    ];
  }
}
