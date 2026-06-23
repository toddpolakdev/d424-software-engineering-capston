import { ContactCategory } from "@/components/ContactForm/ContactForm";

const avatarColors = ["#2454c6", "#7e22ce", "#db2777", "#ea580c", "#16a34a"];

type DatabaseContact = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  company: string | null;
  notes: string | null;
  category: string;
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
  };
}
