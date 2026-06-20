"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import {
  FiBriefcase,
  FiEdit2,
  FiMail,
  FiPhone,
  FiTrash2,
} from "react-icons/fi";
import { Avatar } from "@/components/Avatar/Avatar";
import { Badge } from "@/components/Badge/Badge";
import { Button } from "@/components/Button/Button";
import {
  ContactCategory,
  ContactForm,
  ContactFormValues,
} from "@/components/ContactForm/ContactForm";
import { DataGrid } from "@/components/DataGrid/DataGrid";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { SearchField } from "@/components/SearchField/SearchField";
import { ContactViewModel } from "@/lib/contact-mappers";
import { useRouter } from "next/navigation";
import { createContact, updateContact, deleteContact } from "./actions";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import styles from "./Contacts.module.css";

type Contact = ContactViewModel;

const contactColumns = [
  { key: "contact", label: "Contact", width: "minmax(20rem, 2fr)" },
  { key: "phone", label: "Phone", width: "minmax(10rem, 0.8fr)" },
  { key: "company", label: "Company", width: "minmax(13rem, 1.2fr)" },
  { key: "category", label: "Type", width: "6rem" },
  { key: "actions", label: "Actions", width: "7rem" },
];

function getBadgeVariant(category: ContactCategory) {
  return category.toLowerCase() as "client" | "lead" | "vendor" | "partner";
}

type ContactsClientProps = {
  initialContacts: Contact[];
  isAdmin: boolean;
};

export function ContactsClient({
  initialContacts,
  isAdmin,
}: ContactsClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContactId, setEditingContactId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [contactToDelete, setContactToDelete] = useState<Contact | null>(null);

  useEffect(() => {
    if (!toastMessage) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setToastMessage("");
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  function openAddForm() {
    setEditingContactId(null);
    setToastMessage("");
    setIsFormOpen(true);
  }
  function closeForm() {
    setEditingContactId(null);
    setIsFormOpen(false);
  }

  function closeEditForm() {
    setEditingContactId(null);
  }

  function handleSaveContact(values: ContactFormValues) {
    if (editingContactId) {
      startTransition(async () => {
        const updatedContact = await updateContact(editingContactId, values);

        setContacts((currentContacts) =>
          currentContacts.map((contact) =>
            contact.id === editingContactId
              ? {
                  ...updatedContact,
                  avatarColor: contact.avatarColor,
                }
              : contact,
          ),
        );

        setEditingContactId(null);
        setToastMessage("Contact updated successfully.");
        router.refresh();
      });

      return;
    }

    startTransition(async () => {
      const newContact = await createContact(values);

      setContacts((currentContacts) => [newContact, ...currentContacts]);
      setSearchTerm("");
      setIsFormOpen(false);
      setToastMessage("Contact added successfully.");
      router.refresh();
    });
  }

  function handleEditContact(contactId: string) {
    setIsFormOpen(false);
    setToastMessage("");
    setEditingContactId((currentEditingId) =>
      currentEditingId === contactId ? null : contactId,
    );
  }

  function handleDeleteContact(contact: Contact) {
    setContactToDelete(contact);
  }

  function confirmDeleteContact() {
    if (!contactToDelete) {
      return;
    }

    startTransition(async () => {
      await deleteContact(contactToDelete.id);

      setContacts((currentContacts) =>
        currentContacts.filter(
          (currentContact) => currentContact.id !== contactToDelete.id,
        ),
      );

      if (editingContactId === contactToDelete.id) {
        closeForm();
      }

      setContactToDelete(null);
      setToastMessage("Contact deleted successfully.");
      router.refresh();
    });
  }

  const filteredContacts = useMemo(() => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    if (!normalizedSearchTerm) {
      return contacts;
    }

    return contacts.filter((contact) => {
      const searchableText = [
        contact.name,
        contact.email,
        contact.phone,
        contact.company,
        contact.notes,
        contact.category,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedSearchTerm);
    });
  }, [contacts, searchTerm]);

  const contactRows = filteredContacts.map((contact) => ({
    id: contact.id,
    values: {
      contact: (
        <div className={styles.contactCell}>
          <Avatar name={contact.name} color={contact.avatarColor} />

          <div>
            <p className={styles.contactName}>{contact.name}</p>

            <p className={styles.iconText}>
              <FiMail aria-hidden="true" />
              {contact.email}
            </p>
          </div>
        </div>
      ),
      phone: (
        <p className={styles.iconText}>
          <FiPhone aria-hidden="true" />
          {contact.phone}
        </p>
      ),
      company: (
        <p className={styles.iconText}>
          <FiBriefcase aria-hidden="true" />
          {contact.company}
        </p>
      ),
      category: (
        <Badge variant={getBadgeVariant(contact.category)}>
          {contact.category}
        </Badge>
      ),
      actions: (
        <div className={styles.actionsCell}>
          <Button
            variant="secondary"
            onClick={() => handleEditContact(contact.id)}
            disabled={isPending}
          >
            <FiEdit2 aria-hidden="true" />

            {/* {editingContactId === contact.id ? "Close" : "Edit"} */}
          </Button>
          {isAdmin ? (
            <Button
              variant="danger"
              onClick={() => handleDeleteContact(contact)}
              disabled={isPending}
            >
              <FiTrash2 aria-hidden="true" />
            </Button>
          ) : null}
        </div>
      ),
    },
    expandedContent:
      editingContactId === contact.id ? (
        <div className={styles.inlineEditForm}>
          <ContactForm
            key={contact.id}
            initialValues={contact}
            submitLabel={isPending ? "Updating..." : "Update Contact"}
            onSubmit={handleSaveContact}
            onCancel={closeEditForm}
            isSubmitting={isPending}
            compact
          />
        </div>
      ) : undefined,
  }));

  return (
    <>
      <div className={styles.toolbar}>
        <Button
          onClick={isFormOpen ? closeForm : openAddForm}
          disabled={isPending}
        >
          {isFormOpen ? "Close Form" : "Add Contact"}
        </Button>
      </div>

      {toastMessage && (
        <div className={styles.toast} role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}

      <ConfirmDialog
        isOpen={contactToDelete !== null}
        title="Delete contact?"
        message={
          contactToDelete
            ? `This will permanently delete ${contactToDelete.name}. This action cannot be undone.`
            : ""
        }
        confirmLabel={isPending ? "Deleting..." : "Delete"}
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={confirmDeleteContact}
        onCancel={() => {
          if (!isPending) {
            setContactToDelete(null);
          }
        }}
      />

      {isFormOpen && (
        <ContactForm
          key="new-contact"
          submitLabel={isPending ? "Saving..." : "Save Contact"}
          onSubmit={handleSaveContact}
          onCancel={closeForm}
          isSubmitting={isPending}
        />
      )}

      <SearchField
        id="contact-search"
        label="Search contacts"
        placeholder="Search by name, email, phone, company, or type"
        value={searchTerm}
        onChange={setSearchTerm}
      />

      <p className={styles.resultCount}>
        {searchTerm.trim()
          ? `${filteredContacts.length} matching contact${
              filteredContacts.length === 1 ? "" : "s"
            } out of ${contacts.length} total`
          : `${contacts.length} total contact${contacts.length === 1 ? "" : "s"}`}
      </p>

      {contactRows.length > 0 ? (
        <DataGrid
          columns={contactColumns}
          rows={contactRows}
          resetPageKey={searchTerm}
        />
      ) : (
        <EmptyState
          title="No contacts found"
          message="Try searching by a different name, email, phone number, company, or contact type."
        />
      )}
    </>
  );
}
