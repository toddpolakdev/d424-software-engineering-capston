import { ContactsClient } from "./ContactsClient";
import { getContacts } from "@/lib/contacts";
import { PageShell } from "@/components/PageShell/PageShell";

export default async function ContactsPage() {
  const contacts = await getContacts();

  return (
    <PageShell
      title="Contacts"
      description="Manage contact records, search existing contacts, and maintain customer information."
    >
      <ContactsClient initialContacts={contacts} />
    </PageShell>
  );
}
