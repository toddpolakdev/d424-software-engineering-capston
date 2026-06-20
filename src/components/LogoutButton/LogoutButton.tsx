import { logoutAction } from "@/app/logout/actions";

import styles from "./LogoutButton.module.css";

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button className={styles.button} type="submit">
        Sign out
      </button>
    </form>
  );
}
