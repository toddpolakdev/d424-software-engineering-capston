"use client";

import { useEffect, useMemo, useState } from "react";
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
import styles from "./contacts.module.css";

type Contact = ContactViewModel;

const contactColumns = [
  { key: "contact", label: "Contact", width: "minmax(20rem, 2fr)" },
  { key: "phone", label: "Phone", width: "minmax(10rem, 0.8fr)" },
  { key: "company", label: "Company", width: "minmax(13rem, 1.2fr)" },
  { key: "category", label: "Type", width: "6rem" },
  { key: "actions", label: "Actions", width: "7rem" },
];

const avatarColors = ["#2454c6", "#7e22ce", "#db2777", "#ea580c", "#16a34a"];

function createContactId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return Date.now().toString();
}

function getNextAvatarColor(contactCount: number) {
  return avatarColors[contactCount % avatarColors.length];
}

function getBadgeVariant(category: ContactCategory) {
  return category.toLowerCase() as "client" | "lead" | "vendor" | "partner";
}

type ContactsClientProps = {
  initialContacts: Contact[];
};

export function ContactsClient({ initialContacts }: ContactsClientProps) {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContactId, setEditingContactId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    if (!toastMessage) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setToastMessage("");
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  const editingContact = useMemo(() => {
    return contacts.find((contact) => contact.id === editingContactId) ?? null;
  }, [contacts, editingContactId]);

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
      setContacts((currentContacts) =>
        currentContacts.map((contact) =>
          contact.id === editingContactId
            ? {
                ...contact,
                ...values,
              }
            : contact,
        ),
      );

      setEditingContactId(null);
      setToastMessage("Contact updated successfully.");
      return;
    }

    const newContact: Contact = {
      id: createContactId(),
      ...values,
      avatarColor: getNextAvatarColor(contacts.length),
    };

    setContacts((currentContacts) => [newContact, ...currentContacts]);
    setSearchTerm("");
    setIsFormOpen(false);
    setToastMessage("Contact added successfully.");
  }

  function handleEditContact(contactId: string) {
    setIsFormOpen(false);
    setToastMessage("");
    setEditingContactId((currentEditingId) =>
      currentEditingId === contactId ? null : contactId,
    );
  }

  function handleDeleteContact(contact: Contact) {
    const shouldDelete = window.confirm(`Delete ${contact.name}?`);

    if (!shouldDelete) {
      return;
    }

    setContacts((currentContacts) =>
      currentContacts.filter(
        (currentContact) => currentContact.id !== contact.id,
      ),
    );

    if (editingContactId === contact.id) {
      closeForm();
    }

    setToastMessage("Contact deleted successfully.");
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
          >
            <FiEdit2 aria-hidden="true" />

            {/* {editingContactId === contact.id ? "Close" : "Edit"} */}
          </Button>

          <Button variant="danger" onClick={() => handleDeleteContact(contact)}>
            <FiTrash2 aria-hidden="true" />
          </Button>
        </div>
      ),
    },
    expandedContent:
      editingContactId === contact.id ? (
        <div className={styles.inlineEditForm}>
          <ContactForm
            key={contact.id}
            initialValues={contact}
            submitLabel="Update Contact"
            onSubmit={handleSaveContact}
            onCancel={closeEditForm}
          />
        </div>
      ) : undefined,
  }));

  return (
    <>
      <div className={styles.toolbar}>
        <Button onClick={isFormOpen ? closeForm : openAddForm}>
          {isFormOpen ? "Close Form" : "Add Contact"}
        </Button>
      </div>

      {toastMessage && (
        <div className={styles.toast} role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}

      {isFormOpen && (
        <ContactForm
          key="new-contact"
          submitLabel="Save Contact"
          onSubmit={handleSaveContact}
          onCancel={closeForm}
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
        Showing {filteredContacts.length} of {contacts.length} contacts
      </p>

      {contactRows.length > 0 ? (
        <DataGrid columns={contactColumns} rows={contactRows} />
      ) : (
        <EmptyState
          title="No contacts found"
          message="Try searching by a different name, email, phone number, company, or contact type."
        />
      )}
    </>
  );
}
