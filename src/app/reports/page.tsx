import { FiBriefcase, FiClock, FiPieChart, FiUsers } from "react-icons/fi";
import { withPrismaRetry } from "@/lib/prisma";
import { DataGrid } from "@/components/DataGrid/DataGrid";
import { PageShell } from "@/components/PageShell/PageShell";
import { StatCard } from "@/components/StatCard/StatCard";
import { DashboardShell } from "@/components/DashboardShell/DashboardShell";
import { requireUser } from "@/lib/auth-guards";
import { ContactSummaryReport } from "@/lib/reports/ContactSummaryReport";
import { CompanyReport } from "@/lib/reports/CompanyReport";
import { generateContactReportSummary } from "@/lib/reports/contactReportHelpers";
import { formatAppDateTime } from "@/lib/date-format";
import styles from "./reports.module.css";

const reportColumns = [
  { key: "label", label: "Report Item" },
  { key: "value", label: "Value" },
  { key: "updatedAt", label: "Date-Time Stamp" },
];

function formatDateTime(date: Date) {
  return formatAppDateTime(date);
}

export default async function ReportsPage() {
  const user = await requireUser("/reports");

  const generatedAt = new Date();

  const contacts = await withPrismaRetry((client) =>
    client.contact.findMany({
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        company: true,
        category: true,
        createdAt: true,
        owner: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    }),
  );

  const report = generateContactReportSummary(contacts);
  const recentlyAddedContacts = contacts.slice(0, 5);

  const summaryReport = new ContactSummaryReport(
    contacts,
    report.recentlyAddedContacts,
    generatedAt,
  );

  const companyReport = new CompanyReport(contacts, generatedAt);

  const reportTitle = summaryReport.getTitle();
  const formattedGeneratedAt = summaryReport.getFormattedGeneratedAt();

  const reportRows = summaryReport.generateRows();
  const companyRows = companyReport.generateRows();

  const recentRows = recentlyAddedContacts.map((contact) => ({
    id: contact.id,
    values: {
      label: `${contact.firstName} ${contact.lastName}`.trim(),
      value: contact.company || "No company listed",
      updatedAt: formatDateTime(contact.createdAt),
    },
  }));

  const categoryRows = report.contactsByCategory.map((row) => ({
    id: row.label,
    values: {
      label: row.label,
      value: `${row.count} contact${row.count === 1 ? "" : "s"}`,
      updatedAt: formattedGeneratedAt,
    },
  }));

  const ownerRows = report.contactsByOwner.map((row) => ({
    id: row.label,
    values: {
      label: row.label,
      value: `${row.count} contact${row.count === 1 ? "" : "s"}`,
      updatedAt: formattedGeneratedAt,
    },
  }));

  return (
    <DashboardShell activePage="reports" user={user}>
      <PageShell
        eyebrow="Application Reports"
        title={reportTitle}
        titleIcon={<FiPieChart aria-hidden="true" />}
        titleIconVariant="reports"
        description="This report displays contact totals, recent activity, company coverage, owner coverage, and generated report timestamps."
      >
        <p className={styles.generatedAt}>
          Generated: <span>{formattedGeneratedAt}</span>
        </p>

        <div className={styles.statsGrid}>
          <StatCard
            title="Total Contacts"
            value={String(report.totalContacts)}
            description="Contacts currently available in the system."
            icon={<FiUsers aria-hidden="true" />}
            variant="blue"
          />

          <StatCard
            title="Recent Activity"
            value={String(report.recentlyAddedContacts)}
            description="Contacts added within the last seven days."
            icon={<FiClock aria-hidden="true" />}
            variant="purple"
          />

          <StatCard
            title="Companies"
            value={String(summaryReport.getCompanyCount())}
            description="Unique companies represented by contact records."
            icon={<FiBriefcase aria-hidden="true" />}
            variant="pink"
          />

          <StatCard
            title="Owners"
            value={String(summaryReport.getOwnerCount())}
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
            <h2 className={styles.sectionTitle}>Contacts Grouped by Type</h2>
            <DataGrid columns={reportColumns} rows={categoryRows} />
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
