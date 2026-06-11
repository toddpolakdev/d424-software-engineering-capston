import { PageShell } from "@/components/PageShell/PageShell";
import { ContactsClient } from "./ContactsClient";

export default function ContactsPage() {
  return (
    <PageShell eyebrow="Contact Records" title="Contacts">
      <ContactsClient />
    </PageShell>
  );
}
