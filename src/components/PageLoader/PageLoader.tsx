import styles from "./PageLoader.module.css";

export function PageLoader() {
  return (
    <div className={styles.overlay} role="status" aria-live="polite">
      <div className={styles.loaderCard}>
        <div className={styles.mark}>
          <span>C</span>
          <span>R</span>
          <span>M</span>
        </div>

        <div className={styles.track}>
          <span className={styles.progress} />
        </div>

        <p>Loading workspace</p>
      </div>
    </div>
  );
}
