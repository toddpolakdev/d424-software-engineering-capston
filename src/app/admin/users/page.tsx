import { FiShield, FiUsers } from "react-icons/fi";
import { withPrismaRetry } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guards";
import { DashboardShell } from "@/components/DashboardShell/DashboardShell";
import { PageShell } from "@/components/PageShell/PageShell";
import { DataGrid } from "@/components/DataGrid/DataGrid";
import { StatCard } from "@/components/StatCard/StatCard";
import { formatAppDate } from "@/lib/date-format";
import styles from "./Users.module.css";

const userColumns = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "role", label: "Role" },
  { key: "createdAt", label: "Created" },
];

function formatDate(date: Date) {
  return formatAppDate(date);
}

export default async function AdminUsersPage() {
  const user = await requireAdmin("/admin/users");

  const users = await withPrismaRetry((client) =>
    client.user.findMany({
      orderBy: {
        createdAt: "asc",
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    }),
  );

  const adminCount = users.filter((appUser) => appUser.role === "ADMIN").length;
  const standardUserCount = users.filter(
    (appUser) => appUser.role === "USER",
  ).length;

  const userRows = users.map((appUser) => ({
    id: appUser.id,
    values: {
      name: appUser.name || "No name listed",
      email: appUser.email,
      role: (
        <span
          className={`${styles.roleBadge} ${
            appUser.role === "ADMIN" ? styles.adminRole : styles.userRole
          }`}
        >
          {appUser.role}
        </span>
      ),
      createdAt: formatDate(appUser.createdAt),
    },
  }));

  return (
    <DashboardShell activePage="admin" user={user}>
      <PageShell
        eyebrow="Admin"
        title="User Management"
        description="Review application users and verify role-based access for admin and standard user accounts."
        titleIcon={<FiShield aria-hidden="true" />}
        titleIconVariant="admin"
      >
        <div className={styles.statsGrid}>
          <StatCard
            title="Total Users"
            value={String(users.length)}
            description="User accounts currently stored in the system."
            icon={<FiUsers aria-hidden="true" />}
            variant="blue"
          />

          <StatCard
            title="Admins"
            value={String(adminCount)}
            description="Users with administrative permissions."
            icon={<FiShield aria-hidden="true" />}
            variant="purple"
          />

          <StatCard
            title="Standard Users"
            value={String(standardUserCount)}
            description="Users with standard CRM access."
            icon={<FiUsers aria-hidden="true" />}
            variant="green"
          />
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Application Users</h2>
          <DataGrid columns={userColumns} rows={userRows} />
        </section>
      </PageShell>
    </DashboardShell>
  );
}
