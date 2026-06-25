import { ContactCategory } from "@/components/ContactForm/ContactForm";

const avatarColors = ["#2454c6", "#7e22ce", "#db2777", "#ea580c", "#16a34a"];

type DatabaseContactHistory = {
  id: string;
  action: string;
  fieldName: string;
  oldValue: string | null;
  newValue: string | null;
  createdAt: Date;
  changedBy: {
    name: string | null;
    email: string;
  } | null;
};

type DatabaseContact = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  company: string | null;
  notes: string | null;
  category: string;
  history?: DatabaseContactHistory[];
};

export type ContactHistoryViewModel = {
  id: string;
  action: string;
  fieldName: string;
  oldValue: string;
  newValue: string;
  createdAt: string;
  changedByName: string;
  changedByEmail: string;
};

export type ContactViewModel = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  notes: string;
  category: ContactCategory;
  avatarColor: string;
  history: ContactHistoryViewModel[];
};

function toContactCategory(category: string): ContactCategory {
  const allowedCategories: ContactCategory[] = [
    "Client",
    "Lead",
    "Vendor",
    "Partner",
  ];

  if (allowedCategories.includes(category as ContactCategory)) {
    return category as ContactCategory;
  }

  return "Lead";
}

function formatHistoryValue(value: string | null) {
  return value ?? "Blank";
}

export function mapContactToViewModel(
  contact: DatabaseContact,
  index: number,
): ContactViewModel {
  return {
    id: contact.id,
    firstName: contact.firstName,
    lastName: contact.lastName,
    email: contact.email,
    phone: contact.phone ?? "",
    company: contact.company ?? "",
    notes: contact.notes ?? "",
    category: toContactCategory(contact.category),
    avatarColor: avatarColors[index % avatarColors.length],
    history:
      contact.history?.map((historyItem) => ({
        id: historyItem.id,
        action: historyItem.action,
        fieldName: historyItem.fieldName,
        oldValue: formatHistoryValue(historyItem.oldValue),
        newValue: formatHistoryValue(historyItem.newValue),
        createdAt: historyItem.createdAt.toISOString(),
        changedByName:
          historyItem.changedBy?.name ??
          historyItem.changedBy?.email ??
          "Unknown user",
        changedByEmail: historyItem.changedBy?.email ?? "",
      })) ?? [],
  };
}
