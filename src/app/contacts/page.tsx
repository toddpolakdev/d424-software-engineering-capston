import { ContactsClient } from "./ContactsClient";
import { getContacts } from "@/lib/contacts";
import { DashboardShell } from "@/components/DashboardShell/DashboardShell";
import { PageShell } from "@/components/PageShell/PageShell";
import { requireUser } from "@/lib/auth-guards";
import { LogoutButton } from "@/components/LogoutButton/LogoutButton";

export default async function ContactsPage() {
  const user = await requireUser();
  const isAdmin = user.role === "ADMIN";
  const contacts = await getContacts();

  return (
    <DashboardShell activePage="contacts" user={user}>
      <PageShell
        title="Contacts"
        description="Manage contact records, search existing contacts, and maintain customer information."
      >
        <LogoutButton />
        <ContactsClient initialContacts={contacts} isAdmin={isAdmin} />
      </PageShell>
    </DashboardShell>
  );
}
