export type SearchableContact = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  notes?: string | null;
};

export function normalizeSearchTerm(value: string) {
  return value.trim().toLowerCase();
}

export function getContactFullName(contact: SearchableContact) {
  return `${contact.firstName} ${contact.lastName}`.trim();
}

export function getContactSearchText(contact: SearchableContact) {
  return [
    contact.firstName,
    contact.lastName,
    getContactFullName(contact),
    contact.email,
    contact.phone,
    contact.company,
    contact.category,
    contact.notes ?? "",
  ]
    .join(" ")
    .toLowerCase();
}

export function contactMatchesSearch(
  contact: SearchableContact,
  searchTerm: string,
) {
  const normalizedSearchTerm = normalizeSearchTerm(searchTerm);

  if (!normalizedSearchTerm) {
    return true;
  }

  return getContactSearchText(contact).includes(normalizedSearchTerm);
}

export function filterContactsBySearch<ContactType extends SearchableContact>(
  contacts: ContactType[],
  searchTerm: string,
) {
  return contacts.filter((contact) =>
    contactMatchesSearch(contact, searchTerm),
  );
}
