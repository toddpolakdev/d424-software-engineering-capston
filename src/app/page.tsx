import {
  BarChart3,
  ClipboardCheck,
  ContactRound,
  FileText,
  LayoutDashboard,
  LockKeyhole,
  MoonStar,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell/DashboardShell";
import { getCurrentUser } from "@/lib/auth-guards";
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

const featureCards = [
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
  {
    title: "Search Contacts",
    description:
      "Filter records by name, company, email, phone, type, or notes.",
    icon: Search,
  },
  {
    title: "Smart Validation",
    description:
      "Contact forms validate required fields and format phone numbers.",
    icon: ClipboardCheck,
  },
  {
    title: "Light & Dark Mode",
    description:
      "Theme support updates the dashboard, forms, tables, and cards.",
    icon: MoonStar,
  },
];

export default async function Home() {
  const user = await getCurrentUser();
  const isAdmin = user?.role === "ADMIN";
  const pageLoaderLinkProps = user
    ? {
        "data-page-loader-link": true,
      }
    : {};

  const visibleQuickStarts = isAdmin
    ? [...quickStarts, adminQuickStart]
    : quickStarts;

  return (
    <DashboardShell activePage="home" user={user}>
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
            <a
              className={styles.primaryButton}
              href="/contacts"
              {...pageLoaderLinkProps}
            >
              Open Contacts
            </a>
            <a
              className={styles.secondaryButton}
              href="/reports"
              {...pageLoaderLinkProps}
            >
              View Reports
            </a>
          </div>
        </div>
      </div>

      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>Quick start</h2>
          <span>Core actions</span>
        </div>

        <div className={styles.quickGrid}>
          {visibleQuickStarts.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                className={styles.quickCard}
                href={item.href}
                {...pageLoaderLinkProps}
              >
                <Icon size={22} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>Features</h2>
          <span>Project capabilities</span>
        </div>

        <div className={styles.suggestedGrid}>
          {featureCards.map((card) => {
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
        </div>
      </section>
    </DashboardShell>
  );
}
