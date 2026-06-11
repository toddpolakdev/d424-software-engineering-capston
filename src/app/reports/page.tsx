import { FiBriefcase, FiClock, FiPieChart, FiUsers } from "react-icons/fi";
import { DataGrid } from "@/components/DataGrid/DataGrid";
import { PageShell } from "@/components/PageShell/PageShell";
import { StatCard } from "@/components/StatCard/StatCard";
import styles from "./reports.module.css";

const generatedAt = "2026-06-10 10:00 AM";

const reportColumns = [
  { key: "label", label: "Report Item" },
  { key: "value", label: "Value" },
  { key: "updatedAt", label: "Date-Time Stamp" },
];

const reportRows = [
  {
    id: "1",
    values: {
      label: "Total Contacts",
      value: "3",
      updatedAt: generatedAt,
    },
  },
  {
    id: "2",
    values: {
      label: "Recently Added Contacts",
      value: "3",
      updatedAt: generatedAt,
    },
  },
  {
    id: "3",
    values: {
      label: "Companies Represented",
      value: "3",
      updatedAt: generatedAt,
    },
  },
  {
    id: "4",
    values: {
      label: "Report Generated",
      value: "Complete",
      updatedAt: generatedAt,
    },
  },
];

export default function ReportsPage() {
  return (
    <PageShell
      eyebrow="Application Reports"
      title="Contact Summary Report"
      description="This report displays contact totals, recent activity, company coverage, and generated report timestamps."
    >
      <div className={styles.statsGrid}>
        <StatCard
          title="Total Contacts"
          value="3"
          description="Contacts currently available in the system."
          icon={<FiUsers aria-hidden="true" />}
          variant="blue"
        />

        <StatCard
          title="Recent Activity"
          value="3"
          description="Contacts added during the current report period."
          icon={<FiClock aria-hidden="true" />}
          variant="purple"
        />

        <StatCard
          title="Companies"
          value="3"
          description="Unique companies represented by contact records."
          icon={<FiBriefcase aria-hidden="true" />}
          variant="pink"
        />

        <StatCard
          title="Report Status"
          value="Live"
          description="Generated with a report title and date-time stamp."
          icon={<FiPieChart aria-hidden="true" />}
          variant="green"
        />
      </div>

      <section className={styles.reportSection}>
        <h2 className={styles.sectionTitle}>Report Details</h2>
        <DataGrid columns={reportColumns} rows={reportRows} />
      </section>
    </PageShell>
  );
}
