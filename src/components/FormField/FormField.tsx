import styles from "./FormField.module.css";

type FormFieldProps = {
  id: string;
  label: string;
  value: string;
  type?: "text" | "email" | "tel";
  placeholder?: string;
  required?: boolean;
  error?: string;
  onChange: (value: string) => void;
};

export function FormField({
  id,
  label,
  value,
  type = "text",
  placeholder,
  required = false,
  error,
  onChange,
}: FormFieldProps) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
        {required && <span className={styles.required}> *</span>}
      </label>

      <input
        className={`${styles.input} ${error ? styles.inputError : ""}`}
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
      />

      {error && (
        <p className={styles.error} id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
