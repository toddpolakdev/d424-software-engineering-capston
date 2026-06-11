import styles from "./Badge.module.css";

type BadgeVariant = "client" | "lead" | "vendor" | "partner" | "admin" | "user";

type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
};

export function Badge({ children, variant = "client" }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>{children}</span>
  );
}
