import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Software Engineering Capstone</p>

        <h1 className={styles.title}>Contact Management System</h1>

        <p className={styles.description}>
          A secure full-stack web application for managing customer contacts,
          viewing reports, and supporting small business customer relationship
          workflows.
        </p>
      </section>
    </main>
  );
}
