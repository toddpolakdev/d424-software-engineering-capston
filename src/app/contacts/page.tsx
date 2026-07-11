import { ContactsClient } from "./ContactsClient";
import { getContacts } from "@/lib/contacts";
import { DashboardShell } from "@/components/DashboardShell/DashboardShell";
import { PageShell } from "@/components/PageShell/PageShell";
import { requireUser } from "@/lib/auth-guards";
import { canDeleteContacts } from "@/lib/permissions/rolePermissions";
import { FiUsers } from "react-icons/fi";

export default async function ContactsPage() {
  const user = await requireUser("/contacts");
  const userCanDeleteContacts = canDeleteContacts(user);
  const contacts = await getContacts();

  return (
    <DashboardShell activePage="contacts" user={user}>
      <PageShell
        eyebrow="Contacts"
        title="Contact Management"
        description="Create, search, edit, and manage customer contact records."
        titleIcon={<FiUsers aria-hidden="true" />}
        titleIconVariant="contacts"
      >
        <ContactsClient
          initialContacts={contacts}
          canDeleteContacts={userCanDeleteContacts}
        />
      </PageShell>
    </DashboardShell>
  );
}
