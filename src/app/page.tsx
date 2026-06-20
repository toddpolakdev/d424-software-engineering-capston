import Link from "next/link";
import {
  BarChart3,
  ContactRound,
  FileText,
  HomeIcon,
  LayoutDashboard,
  LockKeyhole,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { auth } from "@/auth";
import { LogoutButton } from "@/components/LogoutButton/LogoutButton";

import styles from "./page.module.css";

const quickStarts = [
  {
    title: "Add or update contacts",
    description:
      "Manage customer records, phone numbers, companies, and notes.",
    href: "/contacts",
    icon: ContactRound,
  },
  {
    title: "View CRM reports",
    description: "Review contact totals, company groups, and recent activity.",
    href: "/reports",
    icon: BarChart3,
  },
];

const adminQuickStart = {
  title: "Admin user management",
  description: "Review seeded users and verify admin-only access controls.",
  href: "/admin/users",
  icon: ShieldCheck,
};

const suggestedCards = [
  {
    title: "Protected Routes",
    description: "Contacts, reports, and admin pages require authentication.",
    icon: LockKeyhole,
  },
  {
    title: "Role-Based Access",
    description: "Admins can delete records and access user management.",
    icon: Users,
  },
  {
    title: "Database-Backed CRM",
    description: "Contacts and users are stored with Prisma and PostgreSQL.",
    icon: LayoutDashboard,
  },
  {
    title: "Capstone Reports",
    description: "Reports summarize contact data for business review.",
    icon: FileText,
  },
];

export default async function Home() {
  const session = await auth();
  const user = session?.user;
  const userInitial = user?.name?.charAt(0).toUpperCase() ?? "U";
  const isAdmin = user?.role === "ADMIN";

  const visibleQuickStarts = isAdmin
    ? [...quickStarts, adminQuickStart]
    : quickStarts;

  return (
    <main className={styles.page}>
      <aside className={styles.sidebar} aria-label="Main navigation">
        <Link
          className={`${styles.sideLink} ${styles.activeSideLink}`}
          href="/"
        >
          <HomeIcon size={20} />
          <span>Home</span>
        </Link>

        <Link className={styles.sideLink} href="/contacts">
          <ContactRound size={20} />
          <span>Contacts</span>
        </Link>

        <Link className={styles.sideLink} href="/reports">
          <BarChart3 size={20} />
          <span>Reports</span>
        </Link>

        {isAdmin ? (
          <Link className={styles.sideLink} href="/admin/users">
            <Users size={20} />
            <span>Admin</span>
          </Link>
        ) : null}
      </aside>

      <section className={styles.workspace}>
        <header className={styles.topbar}>
          <div className={styles.appStrip} aria-label="Application shortcuts">
            <span className={`${styles.appIcon} ${styles.crmIcon}`}>CRM</span>
            <span className={`${styles.appIcon} ${styles.contactsIcon}`}>
              Co
            </span>
            <span className={`${styles.appIcon} ${styles.reportsIcon}`}>
              Rp
            </span>
            <span className={`${styles.appIcon} ${styles.adminIcon}`}>Ad</span>
          </div>

          {user ? (
            <div className={styles.userMenu}>
              <div className={styles.userBadge}>
                <span className={styles.avatar}>{userInitial}</span>

                <div className={styles.userText}>
                  <strong>{user.name}</strong>
                  <span>
                    {user.role === "ADMIN" ? "Admin" : "Standard User"}
                  </span>
                </div>
              </div>

              <LogoutButton />
            </div>
          ) : (
            <Link className={styles.loginLink} href="/login">
              Sign in
            </Link>
          )}
        </header>

        <div className={styles.hero}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Software Engineering Capstone</p>
            <h1>Contact Management System</h1>
            <p>
              A secure full-stack CRM dashboard for managing contacts, reviewing
              reports, and demonstrating authentication with admin and standard
              user roles.
            </p>

            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/contacts">
                Open Contacts
              </Link>
              <Link className={styles.secondaryButton} href="/reports">
                View Reports
              </Link>
            </div>
          </div>
        </div>

        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2>Quick start</h2>
            <span>Phase 4 ready</span>
          </div>

          <div className={styles.quickGrid}>
            {visibleQuickStarts.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  className={styles.quickCard}
                  href={item.href}
                  key={item.title}
                >
                  <Icon size={22} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2>Suggested</h2>
            <span>Project features</span>
          </div>

          <div className={styles.suggestedGrid}>
            {suggestedCards.map((card) => {
              const Icon = card.icon;

              return (
                <article className={styles.suggestedCard} key={card.title}>
                  <span className={styles.suggestedIcon}>
                    <Icon size={20} />
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              );
            })}

            <article className={styles.suggestedCard}>
              <span className={styles.suggestedIcon}>
                <Search size={20} />
              </span>
              <h3>Search Contacts</h3>
              <p>
                Filter contact records by customer, company, email, or type.
              </p>
            </article>

            <article className={styles.suggestedCard}>
              <span className={styles.suggestedIcon}>
                <Sparkles size={20} />
              </span>
              <h3>Next Phase</h3>
              <p>Continue with OOP service classes and validation helpers.</p>
            </article>
          </div>
        </section>
      </section>
    </main>
  );
}
