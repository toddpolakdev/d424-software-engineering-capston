"use client";

import { useMemo, useState, type ReactNode } from "react";
import styles from "./DataGrid.module.css";

export type SortDirection = "asc" | "desc";

type DataGridColumn = {
  key: string;
  label: string;
  width?: string;
  sortable?: boolean;
};

type DataGridRow = {
  id: string;
  values: Record<string, ReactNode>;
  expandedContent?: ReactNode;
};

type DataGridProps = {
  columns: DataGridColumn[];
  rows: DataGridRow[];
  pageSize?: number;
  resetPageKey?: string | number;
  sortKey?: string;
  sortDirection?: SortDirection;
  onSort?: (columnKey: string) => void;
};

type PagedDataGridProps = {
  columns: DataGridColumn[];
  rows: DataGridRow[];
  pageSize: number;
  sortKey?: string;
  sortDirection?: SortDirection;
  onSort?: (columnKey: string) => void;
};

function getCellAlignmentClass(columnKey: string) {
  return columnKey === "category" || columnKey === "actions"
    ? styles.centerCell
    : "";
}

function getColumnClass(columnKey: string) {
  if (columnKey === "contact") {
    return styles.contactColumn;
  }

  if (columnKey === "phone") {
    return styles.phoneColumn;
  }

  if (columnKey === "company") {
    return styles.companyColumn;
  }

  if (columnKey === "category") {
    return styles.categoryColumn;
  }

  if (columnKey === "actions") {
    return styles.actionsColumn;
  }

  return "";
}

function getAriaSortValue(
  columnKey: string,
  sortKey?: string,
  sortDirection?: SortDirection,
) {
  if (columnKey !== sortKey) {
    return "none";
  }

  return sortDirection === "desc" ? "descending" : "ascending";
}

function getSortIndicator(
  columnKey: string,
  sortKey?: string,
  sortDirection?: SortDirection,
) {
  if (columnKey !== sortKey) {
    return "↕";
  }

  return sortDirection === "desc" ? "↓" : "↑";
}

export function DataGrid({
  columns,
  rows,
  pageSize = 10,
  resetPageKey = "default",
  sortKey,
  sortDirection,
  onSort,
}: DataGridProps) {
  return (
    <PagedDataGrid
      key={`${resetPageKey}-${pageSize}`}
      columns={columns}
      rows={rows}
      pageSize={pageSize}
      sortKey={sortKey}
      sortDirection={sortDirection}
      onSort={onSort}
    />
  );
}

function PagedDataGrid({
  columns,
  rows,
  pageSize,
  sortKey,
  sortDirection,
  onSort,
}: PagedDataGridProps) {
  const [page, setPage] = useState(1);

  const gridTemplateColumns = columns
    .map((column) => column.width ?? "minmax(0, 1fr)")
    .join(" ");

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const visibleRows = useMemo(
    () => rows.slice(startIndex, endIndex),
    [rows, startIndex, endIndex],
  );

  const firstVisibleRow = rows.length === 0 ? 0 : startIndex + 1;
  const lastVisibleRow = Math.min(endIndex, rows.length);
  const showPagination = rows.length > pageSize;

  function goToPreviousPage() {
    setPage((currentPageNumber) => Math.max(1, currentPageNumber - 1));
  }

  function goToNextPage() {
    setPage((currentPageNumber) => Math.min(totalPages, currentPageNumber + 1));
  }

  return (
    <div>
      <div className={styles.grid} role="table">
        <div
          className={styles.headerRow}
          role="row"
          style={{ gridTemplateColumns }}
        >
          {columns.map((column) => {
            const isSortable = Boolean(column.sortable && onSort);

            return (
              <div
                className={`${styles.headerCell} ${getCellAlignmentClass(
                  column.key,
                )}`}
                role="columnheader"
                aria-sort={
                  isSortable
                    ? getAriaSortValue(column.key, sortKey, sortDirection)
                    : undefined
                }
                key={column.key}
              >
                {isSortable ? (
                  <button
                    type="button"
                    className={styles.sortButton}
                    onClick={() => onSort?.(column.key)}
                  >
                    <span>{column.label}</span>
                    <span className={styles.sortIndicator} aria-hidden="true">
                      {getSortIndicator(column.key, sortKey, sortDirection)}
                    </span>
                  </button>
                ) : (
                  column.label
                )}
              </div>
            );
          })}
        </div>

        <div className={styles.body} role="rowgroup">
          {visibleRows.map((row) => (
            <div className={styles.rowGroup} key={row.id}>
              <div
                className={`${styles.row} ${
                  row.expandedContent ? styles.activeRow : ""
                }`}
                role="row"
                style={{ gridTemplateColumns }}
              >
                {columns.map((column) => (
                  <div
                    className={`${styles.cell} ${getCellAlignmentClass(
                      column.key,
                    )} ${getColumnClass(column.key)}`}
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

      {showPagination && (
        <div className={styles.pagination}>
          <p className={styles.paginationText}>
            Showing {firstVisibleRow}-{lastVisibleRow} of {rows.length}
          </p>

          <div className={styles.paginationControls}>
            <button
              className={styles.paginationButton}
              type="button"
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            <span className={styles.pageIndicator}>
              Page {currentPage} of {totalPages}
            </span>

            <button
              className={styles.paginationButton}
              type="button"
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
