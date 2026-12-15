import type { ColumnDef, OnChangeFn, RowSelectionState, SortingState } from "@tanstack/react-table";
import type { ReactNode } from "react";
import type { SxProps, Theme } from "@mui/material";

/** Layout options for a column, set through `meta` in its TanStack column definition. */
export interface DatatableColumnMeta {
  /** Horizontal alignment of the cells. Headers are always centered. */
  align?: "left" | "center" | "right";
  width?: number | string;
  minWidth?: number | string;
  maxWidth?: number | string;
  /** Freezes the column to the left or right edge while the table scrolls sideways. */
  sticky?: "left" | "right";
  /** Distance in px from the left edge, for a column frozen on the left. Defaults to 0. */
  leftOffset?: number;
  /** Distance in px from the right edge, for a column frozen on the right. Defaults to 0. */
  rightOffset?: number;
  /** Adds a shadow along the inner edge of a column frozen on the right. */
  shadow?: boolean;
  /** Removes the 8px / 12px cell padding. */
  noPadding?: boolean;
}

/**
 * A TanStack Table column definition with typed `meta`. Use `accessorKey` or `accessorFn` for data
 * columns, `header` and `cell` for content, and `columns` to group columns under one header.
 */
// The value type varies per column, so it cannot be fixed here.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type DatatableColumn<TData> = ColumnDef<TData, any> & { meta?: DatatableColumnMeta };

/** The table slices and pages `data` itself. */
export interface ClientPagination {
  type: "client";
  /** Rows per page at the start. Defaults to the first of `pageSizeOptions`, or 10. */
  pageSize?: number;
  pageSizeOptions?: number[];
}

interface ServerPaginationBase {
  type: "server";
  /** Current page, starting at 0. */
  page: number;
  pageSize: number;
  /** Called with the new zero-based page. */
  onPageChange: (page: number) => void;
  /** Called with the new page size. Without it, the page size selector is hidden. */
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeOptions?: number[];
}

/** The parent supplies one page of `data`. Arrow buttons, with or without a known total. */
export interface ServerArrowsPagination extends ServerPaginationBase {
  variant?: "arrows";
  /** Total number of rows. Leave it out when the server does not know it. */
  totalCount?: number;
  /** Whether a next page exists. Only used without `totalCount`; defaults to "this page is full". */
  hasNextPage?: boolean;
}

/** The parent supplies one page of `data`. Page numbers, which need the total. */
export interface ServerNumberedPagination extends ServerPaginationBase {
  variant: "numbered";
  totalCount: number;
}

export type DatatablePagination = ClientPagination | ServerArrowsPagination | ServerNumberedPagination;

export interface BaseDatatableProps<TData> {
  columns: DatatableColumn<TData>[];
  data: TData[];
  /** Stable id of a row. Needed for selection and active row when rows can reorder or reload. */
  getRowId?: (row: TData, index: number) => string;
  /** Accessible name of the table. */
  "aria-label"?: string;
  sx?: SxProps<Theme>;

  /** Keeps the header visible while the body scrolls. Set `maxHeight` too. */
  stickyHeader?: boolean;
  /** Height at which the table starts scrolling. */
  maxHeight?: number | string;
  headerBgColor?: string;
  headerTextColor?: string;
  /** Color of the lines between header cells. `"none"` or `"transparent"` removes them. */
  headerBorderColor?: string;

  /** Shows a spinner instead of the rows. */
  loading?: boolean;
  /** Shown when there are no rows. Defaults to an illustration with "Data Tidak Ditemukan". */
  emptyState?: ReactNode | (() => ReactNode);

  /** `client` sorts `data` in the table. `server` leaves the order to the parent. */
  sortingMode?: "client" | "server";
  /** Controlled sort state. Needed with `sortingMode="server"`. */
  sorting?: SortingState;
  onSortingChange?: OnChangeFn<SortingState>;

  /** Adds a checkbox column. */
  selectable?: boolean;
  /** Controlled selection, a map of row id to `true`. */
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: OnChangeFn<RowSelectionState>;

  /** Makes rows clickable. Not called when the click comes from a button, link or checkbox inside the row. */
  onRowClick?: (row: TData, rowId: string) => void;
  /** Id of the row to highlight. */
  activeRowId?: string;

  /** Adds the footer bar with the row count and the page controls. */
  pagination?: DatatablePagination;

  /** Shows a footer row built from the columns' `footer` definitions. */
  showFooter?: boolean;
  footerBgColor?: string;
}
