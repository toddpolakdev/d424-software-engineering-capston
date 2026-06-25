import styles from "./PageShell.module.css";

type PageShellProps = {
  eyebrow?: string;
  title: string;
  titleIcon?: React.ReactNode;
  titleIconVariant?: "contacts" | "reports" | "admin";
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
};

export function PageShell({
  eyebrow,
  title,
  titleIcon,
  titleIconVariant,
  description,
  actions,
  children,
}: PageShellProps) {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <header className={styles.header}>
          <div>
            {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
            <div className={styles.titleRow}>
              {titleIcon ? (
                <span
                  className={`${styles.titleIcon} ${
                    titleIconVariant ? styles[titleIconVariant] : ""
                  }`}
                >
                  {titleIcon}
                </span>
              ) : null}

              <h1 className={styles.title}>{title}</h1>
            </div>

            {description && <p className={styles.description}>{description}</p>}
          </div>

          {actions && <div className={styles.actions}>{actions}</div>}
        </header>

        {children}
      </section>
    </main>
  );
}
