"use client";

import { useActionState } from "react";

import { loginAction, type LoginFormState } from "./actions";
import styles from "./LoginPage.module.css";

const initialState: LoginFormState = {
  message: "",
};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <form action={formAction} className={styles.form}>
      <label className={styles.field}>
        <span>Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          defaultValue="admin@capstonecrm.com"
          required
        />
      </label>

      <label className={styles.field}>
        <span>Password</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          defaultValue="Admin123!"
          required
        />
      </label>

      {state.message ? (
        <p className={styles.error} role="alert">
          {state.message}
        </p>
      ) : null}

      <button className={styles.button} type="submit" disabled={isPending}>
        {isPending ? "Signing in..." : "Sign in"}
      </button>

      <div className={styles.demoBox}>
        <p>
          <strong>Admin:</strong> admin@capstonecrm.com / Admin123!
        </p>
        <p>
          <strong>User:</strong> user@capstonecrm.com / User123!
        </p>
      </div>
    </form>
  );
}
