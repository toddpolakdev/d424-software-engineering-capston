import { BaseReport, type ReportRow } from "./BaseReport";

type CompanyReportContact = {
  company: string | null;
};

export class CompanyReport extends BaseReport {
  private readonly contacts: CompanyReportContact[];

  constructor(contacts: CompanyReportContact[], generatedAt = new Date()) {
    super("Contacts Grouped by Company", generatedAt);

    this.contacts = contacts;
  }

  getCompanyGroups() {
    return this.contacts.reduce<Record<string, number>>((groups, contact) => {
      const companyName = contact.company || "No company listed";

      groups[companyName] = (groups[companyName] || 0) + 1;

      return groups;
    }, {});
  }

  generateRows(): ReportRow[] {
    const formattedGeneratedAt = this.getFormattedGeneratedAt();

    return Object.entries(this.getCompanyGroups())
      .sort(([companyA], [companyB]) => companyA.localeCompare(companyB))
      .map(([company, count]) => ({
        id: company,
        values: {
          label: company,
          value: `${count} contact${count === 1 ? "" : "s"}`,
          updatedAt: formattedGeneratedAt,
        },
      }));
  }
}
