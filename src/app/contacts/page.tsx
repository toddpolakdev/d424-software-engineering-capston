import { ContactsClient } from "./ContactsClient";
import { getContacts } from "@/lib/contacts";
import { DashboardShell } from "@/components/DashboardShell/DashboardShell";
import { PageShell } from "@/components/PageShell/PageShell";
import { requireUser } from "@/lib/auth-guards";
import { canDeleteContacts } from "@/lib/permissions/rolePermissions";

export default async function ContactsPage() {
  const user = await requireUser();
  const userCanDeleteContacts = canDeleteContacts(user);
  const contacts = await getContacts();

  return (
    <DashboardShell activePage="contacts" user={user}>
      <PageShell
        title="Contacts"
        description="Manage contact records, search existing contacts, and maintain customer information."
      >
        <ContactsClient
          initialContacts={contacts}
          canDeleteContacts={userCanDeleteContacts}
        />
      </PageShell>
    </DashboardShell>
  );
}
