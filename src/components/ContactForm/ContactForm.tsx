import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button/Button";
import { FormField } from "@/components/FormField/FormField";
import { SelectField } from "@/components/SelectField/SelectField";
import styles from "./ContactForm.module.css";

export type ContactCategory = "Client" | "Lead" | "Vendor" | "Partner";

export type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  category: ContactCategory;
  notes: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

type ContactFormProps = {
  initialValues?: ContactFormValues;
  submitLabel?: string;
  onSubmit: (values: ContactFormValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
  compact?: boolean;
};

const categoryOptions = [
  { label: "Client", value: "Client" },
  { label: "Lead", value: "Lead" },
  { label: "Vendor", value: "Vendor" },
  { label: "Partner", value: "Partner" },
];

const defaultValues: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  category: "Client",
  notes: "",
};

function validateContact(values: ContactFormValues) {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!values.email.includes("@")) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  }

  if (!values.company.trim()) {
    errors.company = "Company is required.";
  }

  if (!values.category) {
    errors.category = "Contact type is required.";
  }

  return errors;
}

export function ContactForm({
  initialValues,
  submitLabel = "Save Contact",
  onSubmit,
  onCancel,
  isSubmitting = false,
  compact = false,
}: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(
    initialValues ?? defaultValues,
  );
  const [errors, setErrors] = useState<ContactFormErrors>({});

  function updateField(field: keyof ContactFormValues, value: string) {
    setValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [field]: undefined,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateContact(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      company: values.company.trim(),
      category: values.category,
      notes: values.notes.trim(),
    });

    setValues(defaultValues);
  }

  return (
    <form
      className={`${styles.form} ${compact ? styles.compact : ""}`}
      onSubmit={handleSubmit}
    >
      <div className={styles.grid}>
        <FormField
          id="name"
          label="Name"
          value={values.name}
          placeholder="Jordan Smith"
          required
          error={errors.name}
          onChange={(value) => updateField("name", value)}
        />

        <FormField
          id="email"
          label="Email"
          type="email"
          value={values.email}
          placeholder="jordan@example.com"
          required
          error={errors.email}
          onChange={(value) => updateField("email", value)}
        />

        <FormField
          id="phone"
          label="Phone"
          type="tel"
          value={values.phone}
          placeholder="(614) 555-0142"
          required
          error={errors.phone}
          onChange={(value) => updateField("phone", value)}
        />

        <FormField
          id="company"
          label="Company"
          value={values.company}
          placeholder="Brightside Consulting"
          required
          error={errors.company}
          onChange={(value) => updateField("company", value)}
        />

        <div className={styles.categoryField}>
          <SelectField
            id="category"
            label="Contact Type"
            value={values.category}
            options={categoryOptions}
            required
            error={errors.category}
            onChange={(value) =>
              updateField("category", value as ContactCategory)
            }
          />
        </div>

        <div className={styles.fullWidth}>
          <FormField
            id="notes"
            label="Notes"
            value={values.notes}
            placeholder="Optional contact notes"
            onChange={(value) => updateField("notes", value)}
          />
        </div>
      </div>

      <div className={styles.actions}>
        <Button type="submit" disabled={isSubmitting}>
          {submitLabel}
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
