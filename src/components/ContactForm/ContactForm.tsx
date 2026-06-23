import { useState, type SubmitEvent } from "react";
import { Button } from "@/components/Button/Button";
import { FormField } from "@/components/FormField/FormField";
import { SelectField } from "@/components/SelectField/SelectField";
import {
  validateContact,
  formatPhoneNumber,
} from "@/lib/validation/contactValidation";
import styles from "./ContactForm.module.css";

export type ContactCategory = "Client" | "Lead" | "Vendor" | "Partner";

export type ContactFormValues = {
  firstName: string;
  lastName: string;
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
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  category: "Client",
  notes: "",
};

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

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationResult = validateContact(values);
    setErrors(validationResult.errors);

    if (!validationResult.isValid) {
      return;
    }

    onSubmit({
      firstName: validationResult.values.firstName,
      lastName: validationResult.values.lastName,
      email: validationResult.values.email,
      phone: validationResult.values.phone,
      company: validationResult.values.company,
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
          id="firstName"
          label="First Name"
          value={values.firstName}
          placeholder="Jordan"
          required
          error={errors.firstName}
          onChange={(value) => updateField("firstName", value)}
        />

        <FormField
          id="lastName"
          label="Last Name"
          value={values.lastName}
          placeholder="Smith"
          required
          error={errors.lastName}
          onChange={(value) => updateField("lastName", value)}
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
        <div className={styles.phoneField}>
          <FormField
            id="phone"
            label="Phone"
            type="tel"
            value={values.phone}
            placeholder="(614) 555-0142"
            required
            error={errors.phone}
            onChange={(value) => updateField("phone", formatPhoneNumber(value))}
          />
        </div>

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
