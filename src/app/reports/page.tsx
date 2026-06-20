import { FiBriefcase, FiClock, FiPieChart, FiUsers } from "react-icons/fi";
import { prisma } from "@/lib/prisma";
import { DataGrid } from "@/components/DataGrid/DataGrid";
import { PageShell } from "@/components/PageShell/PageShell";
import { StatCard } from "@/components/StatCard/StatCard";
import { DashboardShell } from "@/components/DashboardShell/DashboardShell";
import { requireUser } from "@/lib/auth-guards";
import styles from "./Reports.module.css";

const reportTitle = "Contact Summary Report";

const reportColumns = [
  { key: "label", label: "Report Item" },
  { key: "value", label: "Value" },
  { key: "updatedAt", label: "Date-Time Stamp" },
];

function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default async function ReportsPage() {
  const user = await requireUser();
  const generatedAt = new Date();
  const formattedGeneratedAt = formatDateTime(generatedAt);

  const contacts = await prisma.contact.findMany({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      company: true,
      createdAt: true,
      owner: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  const totalContacts = contacts.length;
  const recentlyAddedContacts = contacts.slice(0, 5);

  const companyGroups = contacts.reduce<Record<string, number>>(
    (groups, contact) => {
      const companyName = contact.company || "No company listed";

      groups[companyName] = (groups[companyName] || 0) + 1;

      return groups;
    },
    {},
  );

  const ownerGroups = contacts.reduce<Record<string, number>>(
    (groups, contact) => {
      const ownerName =
        contact.owner?.name || contact.owner?.email || "No owner assigned";

      groups[ownerName] = (groups[ownerName] || 0) + 1;

      return groups;
    },
    {},
  );

  const companyCount = Object.keys(companyGroups).length;
  const ownerCount = Object.keys(ownerGroups).length;

  const reportRows = [
    {
      id: "total-contacts",
      values: {
        label: "Total Contacts",
        value: String(totalContacts),
        updatedAt: formattedGeneratedAt,
      },
    },
    {
      id: "recently-added",
      values: {
        label: "Recently Added Contacts",
        value: String(recentlyAddedContacts.length),
        updatedAt: formattedGeneratedAt,
      },
    },
    {
      id: "companies-represented",
      values: {
        label: "Companies Represented",
        value: String(companyCount),
        updatedAt: formattedGeneratedAt,
      },
    },
    {
      id: "owners-represented",
      values: {
        label: "Owners Represented",
        value: String(ownerCount),
        updatedAt: formattedGeneratedAt,
      },
    },
    {
      id: "report-generated",
      values: {
        label: "Report Generated",
        value: reportTitle,
        updatedAt: formattedGeneratedAt,
      },
    },
  ];

  const recentRows = recentlyAddedContacts.map((contact) => ({
    id: contact.id,
    values: {
      label: `${contact.firstName} ${contact.lastName}`.trim(),
      value: contact.company || "No company listed",
      updatedAt: formatDateTime(contact.createdAt),
    },
  }));

  const companyRows = Object.entries(companyGroups)
    .sort(([companyA], [companyB]) => companyA.localeCompare(companyB))
    .map(([company, count]) => ({
      id: company,
      values: {
        label: company,
        value: `${count} contact${count === 1 ? "" : "s"}`,
        updatedAt: formattedGeneratedAt,
      },
    }));

  const ownerRows = Object.entries(ownerGroups)
    .sort(([ownerA], [ownerB]) => ownerA.localeCompare(ownerB))
    .map(([owner, count]) => ({
      id: owner,
      values: {
        label: owner,
        value: `${count} contact${count === 1 ? "" : "s"}`,
        updatedAt: formattedGeneratedAt,
      },
    }));

  return (
    <DashboardShell activePage="reports" user={user}>
      <PageShell
        eyebrow="Application Reports"
        title={reportTitle}
        description="This report displays contact totals, recent activity, company coverage, owner coverage, and generated report timestamps."
      >
        <p className={styles.generatedAt}>
          Generated: <span>{formattedGeneratedAt}</span>
        </p>

        <div className={styles.statsGrid}>
          <StatCard
            title="Total Contacts"
            value={String(totalContacts)}
            description="Contacts currently available in the system."
            icon={<FiUsers aria-hidden="true" />}
            variant="blue"
          />

          <StatCard
            title="Recent Activity"
            value={String(recentlyAddedContacts.length)}
            description="Most recently added contact records."
            icon={<FiClock aria-hidden="true" />}
            variant="purple"
          />

          <StatCard
            title="Companies"
            value={String(companyCount)}
            description="Unique companies represented by contact records."
            icon={<FiBriefcase aria-hidden="true" />}
            variant="pink"
          />

          <StatCard
            title="Owners"
            value={String(ownerCount)}
            description="Users assigned as contact owners."
            icon={<FiPieChart aria-hidden="true" />}
            variant="green"
          />
        </div>

        <div className={styles.reportSections}>
          <section className={styles.reportSection}>
            <h2 className={styles.sectionTitle}>Report Details</h2>
            <DataGrid columns={reportColumns} rows={reportRows} />
          </section>

          <section className={styles.reportSection}>
            <h2 className={styles.sectionTitle}>Recently Added Contacts</h2>
            <DataGrid columns={reportColumns} rows={recentRows} />
          </section>

          <section className={styles.reportSection}>
            <h2 className={styles.sectionTitle}>Contacts Grouped by Company</h2>
            <DataGrid columns={reportColumns} rows={companyRows} />
          </section>

          <section className={styles.reportSection}>
            <h2 className={styles.sectionTitle}>Contacts Grouped by Owner</h2>
            <DataGrid columns={reportColumns} rows={ownerRows} />
          </section>
        </div>
      </PageShell>
    </DashboardShell>
  );
}
