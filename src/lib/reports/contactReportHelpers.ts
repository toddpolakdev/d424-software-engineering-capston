export type ContactReportInput = {
  id: string;
  firstName: string;
  lastName: string;
  company: string | null;
  category: string;
  createdAt: Date | string;
  owner?: {
    name: string | null;
    email: string;
  } | null;
};

export type ReportGroupRow = {
  label: string;
  count: number;
};

export type ContactReportSummary = {
  totalContacts: number;
  recentlyAddedContacts: number;
  contactsByCompany: ReportGroupRow[];
  contactsByCategory: ReportGroupRow[];
  contactsByOwner: ReportGroupRow[];
  generatedAt: Date;
};

function getDateValue(value: Date | string) {
  return value instanceof Date ? value : new Date(value);
}

function isRecentlyAdded(createdAt: Date | string) {
  const createdDate = getDateValue(createdAt);
  const now = new Date();
  const sevenDaysAgo = new Date(now);

  sevenDaysAgo.setDate(now.getDate() - 7);

  return createdDate >= sevenDaysAgo;
}

function sortGroupRows(rows: ReportGroupRow[]) {
  return rows.sort((firstRow, secondRow) => {
    if (secondRow.count !== firstRow.count) {
      return secondRow.count - firstRow.count;
    }

    return firstRow.label.localeCompare(secondRow.label);
  });
}

export function groupContactsByValue(
  contacts: ContactReportInput[],
  getValue: (contact: ContactReportInput) => string | null | undefined,
): ReportGroupRow[] {
  const groups = new Map<string, number>();

  contacts.forEach((contact) => {
    const label = getValue(contact)?.trim() || "Unassigned";
    const currentCount = groups.get(label) ?? 0;

    groups.set(label, currentCount + 1);
  });

  return sortGroupRows(
    Array.from(groups.entries()).map(([label, count]) => ({
      label,
      count,
    })),
  );
}

export function generateContactReportSummary(
  contacts: ContactReportInput[],
): ContactReportSummary {
  return {
    totalContacts: contacts.length,
    recentlyAddedContacts: contacts.filter((contact) =>
      isRecentlyAdded(contact.createdAt),
    ).length,
    contactsByCompany: groupContactsByValue(
      contacts,
      (contact) => contact.company,
    ),
    contactsByCategory: groupContactsByValue(
      contacts,
      (contact) => contact.category,
    ),
    contactsByOwner: groupContactsByValue(
      contacts,
      (contact) => contact.owner?.name ?? contact.owner?.email,
    ),
    generatedAt: new Date(),
  };
}
