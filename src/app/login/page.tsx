import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/auth-guards";
import { LoginForm } from "./LoginForm";
import styles from "./LoginPage.module.css";

type LoginPageProps = {
  searchParams: Promise<{
    callbackUrl?: string;
    force?: string;
  }>;
};

function getSafeCallbackUrl(callbackUrl?: string) {
  if (!callbackUrl) {
    return "/";
  }

  if (!callbackUrl.startsWith("/") || callbackUrl.startsWith("//")) {
    return "/";
  }

  return callbackUrl;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const user = await getCurrentUser();
  const { callbackUrl, force } = await searchParams;
  const safeCallbackUrl = getSafeCallbackUrl(callbackUrl);
  const shouldForceLogin = force === "1" || force === "true";

  if (user && !shouldForceLogin) {
    redirect(safeCallbackUrl);
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <p className={styles.eyebrow}>Capstone CRM</p>
        <h1>Sign in</h1>
        <p className={styles.description}>
          Use one of the demo accounts to access the CRM dashboard.
        </p>

        <LoginForm callbackUrl={safeCallbackUrl} />
      </section>
    </main>
  );
}
