import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { LoginForm } from "./LoginForm";
import styles from "./LoginPage.module.css";

export default async function LoginPage() {
  const session = await auth();

  if (session?.user) {
    redirect("/");
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <p className={styles.eyebrow}>Capstone CRM</p>
        <h1>Sign in</h1>
        <p className={styles.description}>
          Use one of the demo accounts to access the CRM dashboard.
        </p>

        <LoginForm />
      </section>
    </main>
  );
}
