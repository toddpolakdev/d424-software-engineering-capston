import Link from "next/link";
import { BarChart3, ContactRound, HomeIcon, Users } from "lucide-react";
import { LogoutButton } from "@/components/LogoutButton/LogoutButton";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import styles from "./DashboardShell.module.css";

type DashboardShellUser = {
  name?: string | null;
  email?: string | null;
  role?: string | null;
};

type DashboardShellProps = {
  activePage: "home" | "contacts" | "reports" | "admin";
  user?: DashboardShellUser | null;
  children: React.ReactNode;
};

export function DashboardShell({
  activePage,
  user,
  children,
}: DashboardShellProps) {
  const isAdmin = user?.role === "ADMIN";
  const userInitial =
    user?.name?.charAt(0).toUpperCase() ??
    user?.email?.charAt(0).toUpperCase() ??
    "U";

  return (
    <main className={styles.page}>
      <aside className={styles.sidebar}>
        {user ? (
          <div className={styles.userBadge}>
            <span className={styles.avatar}>{userInitial}</span>

            <div className={styles.userText}>
              <strong>{user.name ?? user.email}</strong>
              <span>{user.role === "ADMIN" ? "Admin" : "Standard User"}</span>
            </div>
          </div>
        ) : null}

        <nav className={styles.sideNav} aria-label="Main navigation">
          <Link
            className={`${styles.sideLink} ${
              activePage === "home" ? styles.activeSideLink : ""
            }`}
            href="/"
          >
            <HomeIcon size={20} />
            <span>Home</span>
          </Link>

          <Link
            className={`${styles.sideLink} ${
              activePage === "contacts" ? styles.activeSideLink : ""
            }`}
            href="/contacts"
          >
            <ContactRound size={20} />
            <span>Contacts</span>
          </Link>

          <Link
            className={`${styles.sideLink} ${
              activePage === "reports" ? styles.activeSideLink : ""
            }`}
            href="/reports"
          >
            <BarChart3 size={20} />
            <span>Reports</span>
          </Link>

          {isAdmin ? (
            <Link
              className={`${styles.sideLink} ${
                activePage === "admin" ? styles.activeSideLink : ""
              }`}
              href="/admin/users"
            >
              <Users size={20} />
              <span>Admin</span>
            </Link>
          ) : null}
        </nav>
      </aside>

      <section className={styles.workspace}>
        <header className={styles.topbar}>
          {/*           
          <div className={styles.appStrip} aria-label="Application shortcuts">
            <span className={`${styles.appIcon} ${styles.crmIcon}`}>CRM</span>
            <span className={`${styles.appIcon} ${styles.contactsIcon}`}>
              Co
            </span>
            <span className={`${styles.appIcon} ${styles.reportsIcon}`}>
              Rp
            </span>
            <span className={`${styles.appIcon} ${styles.adminIcon}`}>Ad</span>
          </div> */}

          {user ? (
            <div className={styles.userMenu}>
              <ThemeToggle />
              <LogoutButton />
            </div>
          ) : (
            <Link className={styles.loginLink} href="/login">
              Sign in
            </Link>
          )}
        </header>

        <div className={styles.content}>{children}</div>
      </section>
    </main>
  );
}
