import type { ReactNode } from "react";
import styles from "./DataGrid.module.css";

type DataGridColumn = {
  key: string;
  label: string;
};

type DataGridRow = {
  id: string;
  values: Record<string, ReactNode>;
};

type DataGridProps = {
  columns: DataGridColumn[];
  rows: DataGridRow[];
};

export function DataGrid({ columns, rows }: DataGridProps) {
  return (
    <div className={styles.grid} role="table">
      <div className={styles.headerRow} role="row">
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

      <div className={styles.body}>
        {rows.map((row) => (
          <div className={styles.row} role="row" key={row.id}>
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
        ))}
      </div>
    </div>
  );
}
