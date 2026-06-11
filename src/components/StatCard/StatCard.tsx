import type { ReactNode } from "react";
import styles from "./StatCard.module.css";

type StatCardVariant = "blue" | "purple" | "pink" | "green";

type StatCardProps = {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
  variant?: StatCardVariant;
};

export function StatCard({
  title,
  value,
  description,
  icon,
  variant = "blue",
}: StatCardProps) {
  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      <div className={styles.icon}>{icon}</div>

      <div>
        <p className={styles.title}>{title}</p>
        <p className={styles.value}>{value}</p>
        <p className={styles.description}>{description}</p>
      </div>
    </article>
  );
}
