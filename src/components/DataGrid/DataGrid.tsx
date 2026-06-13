import type { ReactNode } from "react";
import styles from "./DataGrid.module.css";

type DataGridColumn = {
  key: string;
  label: string;
  width?: string;
};

type DataGridRow = {
  id: string;
  values: Record<string, ReactNode>;
  expandedContent?: ReactNode;
};

type DataGridProps = {
  columns: DataGridColumn[];
  rows: DataGridRow[];
};

export function DataGrid({ columns, rows }: DataGridProps) {
  const gridTemplateColumns = columns
    .map((column) => column.width ?? "minmax(0, 1fr)")
    .join(" ");

  return (
    <div className={styles.grid} role="table">
      <div
        className={styles.headerRow}
        role="row"
        style={{ gridTemplateColumns }}
      >
        {columns.map((column) => (
          <div
            className={styles.headerCell}
            role="columnheader"
            key={column.key}
          >
            {column.label}
          </div>
        ))}
      </div>

      <div className={styles.body} role="rowgroup">
        {rows.map((row) => (
          <div className={styles.rowGroup} key={row.id}>
            <div
              className={`${styles.row} ${row.expandedContent ? styles.activeRow : ""}`}
              role="row"
              style={{ gridTemplateColumns }}
            >
              {columns.map((column) => (
                <div
                  className={styles.cell}
                  role="cell"
                  key={`${row.id}-${column.key}`}
                  data-label={column.label}
                >
                  {row.values[column.key]}
                </div>
              ))}
            </div>

            {row.expandedContent && (
              <div className={styles.expandedRow}>{row.expandedContent}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
