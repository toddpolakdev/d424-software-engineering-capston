/* eslint-disable @next/next/no-html-link-for-pages */
import { BarChart3, ContactRound, HomeIcon, Users } from "lucide-react";
import { LogoutButton } from "@/components/LogoutButton/LogoutButton";
import { PageTransitionLoader } from "@/components/PageLoader/PageTransitionLoader";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { getServerThemeOrDefault } from "@/lib/server-theme";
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

export async function DashboardShell({
  activePage,
  user,
  children,
}: DashboardShellProps) {
  const initialTheme = await getServerThemeOrDefault();
  const isAdmin = user?.role === "ADMIN";
  const userInitial =
    user?.name?.charAt(0).toUpperCase() ??
    user?.email?.charAt(0).toUpperCase() ??
    "U";

  return (
    <main className={styles.page}>
      {user ? <PageTransitionLoader /> : null}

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
          <a
            className={`${styles.sideLink} ${
              activePage === "home" ? styles.activeSideLink : ""
            }`}
            href="/"
            data-page-loader-link
          >
            <HomeIcon size={20} />
            <span>Home</span>
          </a>

          <a
            className={`${styles.sideLink} ${
              activePage === "contacts" ? styles.activeSideLink : ""
            }`}
            href="/contacts"
            data-page-loader-link
          >
            <ContactRound size={20} />
            <span>Contacts</span>
          </a>

          <a
            className={`${styles.sideLink} ${
              activePage === "reports" ? styles.activeSideLink : ""
            }`}
            href="/reports"
            data-page-loader-link
          >
            <BarChart3 size={20} />
            <span>Reports</span>
          </a>

          {isAdmin ? (
            <a
              className={`${styles.sideLink} ${
                activePage === "admin" ? styles.activeSideLink : ""
              }`}
              href="/admin/users"
              data-page-loader-link
            >
              <Users size={20} />
              <span>Admin</span>
            </a>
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
              <ThemeToggle initialTheme={initialTheme} />
              <LogoutButton />
            </div>
          ) : (
            <a className={styles.loginLink} href="/login?force=1">
              Sign in
            </a>
          )}
        </header>

        <div className={styles.content}>{children}</div>
      </section>
    </main>
  );
}
