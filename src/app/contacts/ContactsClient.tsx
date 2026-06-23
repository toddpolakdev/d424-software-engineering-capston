"use client";

import { useEffect, useState, useTransition } from "react";
import {
  FiBriefcase,
  FiChevronDown,
  FiChevronUp,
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
import {
  filterContactsBySearch,
  normalizeSearchTerm,
} from "@/lib/search/contactSearch";
import { HighlightedText } from "@/components/HighlightedText/HighlightedText";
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
  canDeleteContacts: boolean;
};

function getContactInitialValues(contact: Contact): ContactFormValues {
  return {
    firstName: contact.firstName,
    lastName: contact.lastName,
    email: contact.email,
    phone: contact.phone,
    company: contact.company,
    category: contact.category,
    notes: contact.notes,
  };
}

function notesMatchSearch(
  notes: string | null | undefined,
  searchTerm: string,
) {
  const normalizedSearchTerm = normalizeSearchTerm(searchTerm);

  if (!notes || !normalizedSearchTerm) {
    return false;
  }

  return notes.toLowerCase().includes(normalizedSearchTerm);
}

export function ContactsClient({
  initialContacts,
  canDeleteContacts,
}: ContactsClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContactId, setEditingContactId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [contactToDelete, setContactToDelete] = useState<Contact | null>(null);
  const [expandedNoteIds, setExpandedNoteIds] = useState<string[]>([]);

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

  function toggleContactNotes(contactId: string) {
    setExpandedNoteIds((currentIds) =>
      currentIds.includes(contactId)
        ? currentIds.filter((id) => id !== contactId)
        : [...currentIds, contactId],
    );
  }

  const filteredContacts = filterContactsBySearch(contacts, searchTerm);

  const contactRows = filteredContacts.map((contact) => {
    const contactName = `${contact.firstName} ${contact.lastName}`.trim();
    const hasNotes = Boolean(contact.notes?.trim());
    const notesMatch = notesMatchSearch(contact.notes, searchTerm);
    const notesAreExpanded = expandedNoteIds.includes(contact.id) || notesMatch;

    return {
      id: contact.id,
      values: {
        contact: (
          <div className={styles.contactCell}>
            <Avatar name={contactName} color={contact.avatarColor} />

            <div className={styles.contactDetails}>
              <p className={styles.contactName}>
                <HighlightedText text={contactName} searchTerm={searchTerm} />
              </p>

              <p className={styles.iconText}>
                <FiMail aria-hidden="true" />
                <HighlightedText text={contact.email} searchTerm={searchTerm} />
              </p>

              {hasNotes ? (
                <div className={styles.notesWrap}>
                  <button
                    type="button"
                    className={styles.notesToggle}
                    onClick={() => toggleContactNotes(contact.id)}
                    aria-expanded={notesAreExpanded}
                  >
                    {notesAreExpanded ? (
                      <FiChevronUp aria-hidden="true" />
                    ) : (
                      <FiChevronDown aria-hidden="true" />
                    )}

                    {notesAreExpanded ? "Hide notes" : "Show notes"}
                  </button>

                  <div
                    className={`${styles.contactNotes} ${
                      notesAreExpanded ? styles.contactNotesExpanded : ""
                    }`}
                  >
                    <span className={styles.notesLabel}>Notes:</span>{" "}
                    <HighlightedText
                      text={contact.notes ?? ""}
                      searchTerm={searchTerm}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        ),
        phone: (
          <p className={styles.iconText}>
            <FiPhone aria-hidden="true" />
            <HighlightedText text={contact.phone} searchTerm={searchTerm} />
          </p>
        ),
        company: (
          <p className={styles.iconText}>
            <FiBriefcase aria-hidden="true" />
            <HighlightedText text={contact.company} searchTerm={searchTerm} />
          </p>
        ),
        category: (
          <Badge variant={getBadgeVariant(contact.category)}>
            <HighlightedText text={contact.category} searchTerm={searchTerm} />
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
            </Button>

            {canDeleteContacts ? (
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
              initialValues={getContactInitialValues(contact)}
              submitLabel={isPending ? "Updating..." : "Update Contact"}
              onSubmit={handleSaveContact}
              onCancel={closeEditForm}
              isSubmitting={isPending}
              compact
            />
          </div>
        ) : undefined,
    };
  });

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
            ? `This will permanently delete ${contactToDelete.firstName + " " + contactToDelete.lastName}. This action cannot be undone.`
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
