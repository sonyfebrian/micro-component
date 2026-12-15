"use client";
import { useMemo, useState } from "react";
import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import {
  Box,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableRow,
} from "@mui/material";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import type {
  ColumnDef,
  Header,
  HeaderGroup,
  PaginationState,
  RowSelectionState,
  SortingState,
  Updater,
} from "@tanstack/react-table";
import { CheckboxDefault } from "../checkbox/CheckboxDefault.js";
import { composeSx } from "../button/buttonStyles.js";
import { DatatableFooter } from "./DatatableFooter.js";
import { EmptyStateIllustration } from "./EmptyStateIllustration.js";
import { CaretDownIcon, CaretUpDownIcon, CaretUpIcon } from "./sortIcons.js";
import type { BaseDatatableProps, DatatableColumn, DatatableColumnMeta } from "./datatableTypes.js";

const BORDER = "1px solid #E0E0E0";
const SELECT_COLUMN_ID = "__select__";
const DEFAULT_PAGE_SIZE = 10;
/** Clicks that start on one of these inside a row do not count as a row click. */
const INTERACTIVE = "a, button, input, select, textarea, label, [role='button'], [role='checkbox']";

function resolveUpdater<T>(updater: Updater<T>, previous: T): T {
  return typeof updater === "function" ? (updater as (old: T) => T)(previous) : updater;
}

function metaOf(column: { columnDef: { meta?: unknown } }): DatatableColumnMeta {
  return column.columnDef.meta ?? {};
}

/** Sticky-column styles. The cell needs its own background so scrolled content does not show through. */
function stickySx(meta: DatatableColumnMeta, zIndex: number, background?: string) {
  if (!meta.sticky) return {};
  const base = { position: "sticky", zIndex, ...(background ? { backgroundColor: background } : {}) } as const;
  if (meta.sticky === "left") {
    return {
      ...base,
      left: meta.leftOffset ?? 0,
      "&::after": { content: '""', position: "absolute", top: 0, right: 0, width: "1px", height: "100%", backgroundColor: "#E0E0E0" },
    };
  }
  return {
    ...base,
    right: meta.rightOffset ?? 0,
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: -1,
      width: "1px",
      height: "100%",
      backgroundColor: "#E0E0E0",
      boxShadow: meta.shadow ? "-2px 0 5px 1px rgba(0,0,0,0.15)" : "none",
    },
  };
}

interface RenderedHeader<TData> {
  header: Header<TData, unknown>;
  rowSpan: number;
  /** Header whose content and sort state this cell uses. */
  source: Header<TData, unknown>;
}

/**
 * A placeholder header is TanStack's way of padding a column that sits above a deeper group. The
 * first placeholder of such a column becomes the column's real header, spanning every row down to
 * where the real header is. The other placeholders and the real header are dropped.
 */
function headerRows<TData>(groups: HeaderGroup<TData>[]): RenderedHeader<TData>[][] {
  const lastRow = groups.length - 1;
  const leafByColumn = new Map<string, Header<TData, unknown>>();
  for (const header of groups[lastRow]?.headers ?? []) {
    if (!header.isPlaceholder) leafByColumn.set(header.column.id, header);
  }
  const merged = new Set<string>();
  return groups.map((group, rowIndex) => {
    const cells: RenderedHeader<TData>[] = [];
    for (const header of group.headers) {
      const leaf = leafByColumn.get(header.column.id);
      if (header.isPlaceholder && leaf) {
        if (merged.has(header.column.id)) continue;
        merged.add(header.column.id);
        cells.push({ header, rowSpan: lastRow - rowIndex + 1, source: leaf });
      } else if (!header.isPlaceholder && leaf === header && merged.has(header.column.id)) {
        continue;
      } else if (!header.isPlaceholder) {
        cells.push({ header, rowSpan: 1, source: header });
      }
    }
    return cells;
  });
}

function EmptyRow({ colSpan, emptyState }: { colSpan: number; emptyState: BaseDatatableProps<never>["emptyState"] }) {
  let custom: ReactNode;
  if (typeof emptyState === "function") custom = emptyState();
  else custom = emptyState;
  if (custom !== undefined && custom !== null) return <>{custom}</>;
  return (
    <TableRow>
      <TableCell colSpan={colSpan} sx={{ textAlign: "center", borderLeft: BORDER, borderRight: BORDER }}>
        <Box sx={{ py: 1 }}>
          <EmptyStateIllustration />
        </Box>
        <Box sx={{ fontSize: "14px", pb: "14px", fontWeight: "bold" }}>Data Tidak Ditemukan</Box>
        <Box sx={{ color: "#4B5565" }}>Data yang anda cari tidak ditemukan, silakan cek kembali</Box>
      </TableCell>
    </TableRow>
  );
}

/**
 * Data table with sorting, selection, sticky header and columns, grouped headers, row click,
 * loading and empty states, and a pagination bar. Built on TanStack Table v8.
 */
export function BaseDatatable<TData>({
  columns,
  data,
  getRowId,
  "aria-label": ariaLabel,
  sx,
  stickyHeader = false,
  maxHeight,
  headerBgColor = "#00529C",
  headerTextColor = "#FFFFFF",
  headerBorderColor,
  loading = false,
  emptyState,
  sortingMode = "client",
  sorting: sortingProp,
  onSortingChange,
  selectable = false,
  rowSelection: rowSelectionProp,
  onRowSelectionChange,
  onRowClick,
  activeRowId,
  pagination,
  showFooter = false,
  footerBgColor = "#FFFFFF",
}: BaseDatatableProps<TData>) {
  const [sortingState, setSortingState] = useState<SortingState>([]);
  const [selectionState, setSelectionState] = useState<RowSelectionState>({});
  const clientPagination = pagination?.type === "client" ? pagination : undefined;
  const [paginationState, setPaginationState] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: clientPagination?.pageSize ?? clientPagination?.pageSizeOptions?.[0] ?? DEFAULT_PAGE_SIZE,
  });

  const sorting = sortingProp ?? sortingState;
  const rowSelection = rowSelectionProp ?? selectionState;

  const allColumns = useMemo<ColumnDef<TData, unknown>[]>(() => {
    if (!selectable) return columns as ColumnDef<TData, unknown>[];
    const selectColumn: DatatableColumn<TData> = {
      id: SELECT_COLUMN_ID,
      enableSorting: false,
      meta: { width: 48, align: "center", noPadding: true },
      header: ({ table }) => (
        <CheckboxDefault
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={table.getIsSomePageRowsSelected()}
          onChange={table.getToggleAllPageRowsSelectedHandler()}
          slotProps={{ input: { "aria-label": "Pilih semua baris" } }}
        />
      ),
      cell: ({ row, table }) => (
        <CheckboxDefault
          checked={row.getIsSelected()}
          disabled={!row.getCanSelect()}
          onChange={row.getToggleSelectedHandler()}
          // Numbered by position on screen, not by the row's place in `data`, so it stays right after sorting.
          slotProps={{ input: { "aria-label": `Pilih baris ${table.getRowModel().rows.findIndex((item) => item.id === row.id) + 1}` } }}
        />
      ),
    };
    return [selectColumn as ColumnDef<TData, unknown>, ...(columns as ColumnDef<TData, unknown>[])];
  }, [columns, selectable]);

  const table = useReactTable<TData>({
    data,
    columns: allColumns,
    getRowId,
    state: {
      sorting,
      rowSelection,
      pagination: clientPagination ? paginationState : { pageIndex: 0, pageSize: Math.max(data.length, 1) },
    },
    onSortingChange: (updater) => {
      const next = resolveUpdater(updater, sorting);
      if (sortingProp === undefined) setSortingState(next);
      onSortingChange?.(next);
    },
    onRowSelectionChange: (updater) => {
      const next = resolveUpdater(updater, rowSelection);
      if (rowSelectionProp === undefined) setSelectionState(next);
      onRowSelectionChange?.(next);
    },
    onPaginationChange: (updater) => setPaginationState((previous) => resolveUpdater(updater, previous)),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: sortingMode === "client" ? getSortedRowModel() : undefined,
    getPaginationRowModel: clientPagination ? getPaginationRowModel() : undefined,
    manualSorting: sortingMode === "server",
    manualPagination: !clientPagination,
    enableRowSelection: selectable,
    enableMultiSort: false,
    sortDescFirst: false,
  });

  const headerBorder = (() => {
    if (!headerBorderColor) return BORDER;
    return headerBorderColor === "none" || headerBorderColor === "transparent" ? "none" : `1px solid ${headerBorderColor}`;
  })();

  const leafColumnCount = table.getVisibleLeafColumns().length;
  const rows = table.getRowModel().rows;
  const clickable = Boolean(onRowClick);
  const rowRows = headerRows(table.getHeaderGroups());

  const handleRowClick = (event: MouseEvent<HTMLElement>, rowId: string, original: TData) => {
    if (!onRowClick) return;
    if ((event.target as HTMLElement).closest(INTERACTIVE) && event.target !== event.currentTarget) return;
    onRowClick(original, rowId);
  };
  const handleRowKeyDown = (event: KeyboardEvent<HTMLElement>, rowId: string, original: TData) => {
    if (!onRowClick || event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onRowClick(original, rowId);
    }
  };

  let footer: ReactNode = null;
  if (pagination) {
    const shown = rows.length;
    if (pagination.type === "client") {
      footer = (
        <DatatableFooter
          shown={shown}
          total={table.getPrePaginationRowModel().rows.length}
          page={paginationState.pageIndex}
          pageSize={paginationState.pageSize}
          pageSizeOptions={pagination.pageSizeOptions}
          onPageChange={(page) => table.setPageIndex(page)}
          onPageSizeChange={(size) => table.setPagination({ pageIndex: 0, pageSize: size })}
        />
      );
    } else {
      footer = (
        <DatatableFooter
          shown={shown}
          total={pagination.totalCount}
          page={pagination.page}
          pageSize={pagination.pageSize}
          pageSizeOptions={pagination.pageSizeOptions}
          variant={pagination.variant}
          hasNextPage={pagination.variant === "numbered" ? undefined : pagination.hasNextPage}
          onPageChange={pagination.onPageChange}
          onPageSizeChange={pagination.onPageSizeChange}
        />
      );
    }
  }

  return (
    <Box sx={composeSx({ width: "100%" }, sx)}>
      <TableContainer sx={{ maxHeight }}>
        <Table aria-label={ariaLabel} aria-busy={loading || undefined}>
          <TableHead
            sx={{
              // Only the first header row is rounded; lower rows of a grouped header are not.
              "& tr:first-of-type th:first-of-type": { borderTopLeftRadius: "10px" },
              "& tr:first-of-type th:last-child": { borderTopRightRadius: "10px" },
            }}
          >
            {rowRows.map((cells, rowIndex) => (
              <TableRow key={table.getHeaderGroups()[rowIndex]?.id ?? rowIndex} sx={{ backgroundColor: headerBgColor }}>
                {cells.map(({ header, rowSpan, source }, index) => {
                  const column = source.column;
                  const meta = metaOf(column);
                  const isLeaf = source.subHeaders.length === 0;
                  const canSort = isLeaf && column.getCanSort();
                  const sorted = column.getIsSorted();
                  let ariaSort: "ascending" | "descending" | "none" | undefined;
                  if (canSort) {
                    if (sorted === "asc") ariaSort = "ascending";
                    else if (sorted === "desc") ariaSort = "descending";
                    else ariaSort = "none";
                  }
                  const toggle = column.getToggleSortingHandler();
                  return (
                    <TableCell
                      key={header.id}
                      component="th"
                      scope={isLeaf ? "col" : "colgroup"}
                      colSpan={header.colSpan}
                      rowSpan={rowSpan}
                      aria-sort={ariaSort}
                      tabIndex={canSort ? 0 : undefined}
                      onClick={canSort ? toggle : undefined}
                      onKeyDown={
                        canSort
                          ? (event: KeyboardEvent<HTMLElement>) => {
                              if (event.key === "Enter" || event.key === " ") {
                                event.preventDefault();
                                toggle?.(event);
                              }
                            }
                          : undefined
                      }
                      sx={{
                        color: headerTextColor,
                        textAlign: "center",
                        fontSize: "13px",
                        fontWeight: 400,
                        minWidth: meta.minWidth,
                        maxWidth: meta.maxWidth,
                        width: meta.width,
                        cursor: canSort ? "pointer" : undefined,
                        borderLeft: index === 0 ? "none" : headerBorder,
                        borderRight: index === cells.length - 1 ? "none" : headerBorder,
                        borderBottom: headerBorder,
                        position: "relative",
                        ...(stickyHeader && { position: "sticky", top: 0, zIndex: 2, background: headerBgColor }),
                        ...stickySx(meta, 3, headerBgColor),
                        ...(canSort && { pr: 4 }),
                      }}
                    >
                      <strong>{flexRender(source.column.columnDef.header, source.getContext())}</strong>
                      {canSort ? (
                        <Box component="span" sx={{ position: "absolute", right: "8px", top: "50%", transform: "translateY(-50%)", display: "flex" }}>
                          {sorted === "asc" ? <CaretUpIcon fontSize="small" /> : null}
                          {sorted === "desc" ? <CaretDownIcon fontSize="small" /> : null}
                          {sorted === false ? <CaretUpDownIcon fontSize="small" sx={{ opacity: 0.6 }} /> : null}
                        </Box>
                      ) : null}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableHead>
          <TableBody sx={{ position: "relative" }}>
            {loading ? (
              <TableRow>
                <TableCell colSpan={leafColumnCount} sx={{ position: "relative", height: "200px", border: BORDER }}>
                  <Box
                    role="status"
                    aria-label="Memuat data"
                    sx={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "rgba(255, 255, 255, 0.7)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 10,
                    }}
                  >
                    <CircularProgress />
                  </Box>
                </TableCell>
              </TableRow>
            ) : null}
            {!loading && rows.length === 0 ? <EmptyRow colSpan={leafColumnCount} emptyState={emptyState} /> : null}
            {!loading
              ? rows.map((row) => {
                  const active = activeRowId !== undefined && row.id === activeRowId;
                  const selected = row.getIsSelected();
                  return (
                    <TableRow
                      key={row.id}
                      selected={selected}
                      aria-current={active ? "true" : undefined}
                      tabIndex={clickable ? 0 : undefined}
                      onClick={clickable ? (event) => handleRowClick(event, row.id, row.original) : undefined}
                      onKeyDown={clickable ? (event) => handleRowKeyDown(event, row.id, row.original) : undefined}
                      sx={{
                        cursor: clickable ? "pointer" : undefined,
                        ...(clickable && { "&:hover > td": { backgroundColor: "#F7F7F7" } }),
                        ...(selected && { "& > td": { backgroundColor: "#F2F8FD" } }),
                        ...(active && { "& > td": { backgroundColor: "#EAF3FA" } }),
                        "&.Mui-selected, &.Mui-selected:hover": { backgroundColor: "transparent" },
                        // The MKS theme removes the bottom border of the last row; keep it so the table is closed.
                        "&:last-child td": { borderBottom: BORDER },
                        "&:focus-visible": { outline: "2px solid #00529C", outlineOffset: "-2px" },
                      }}
                    >
                      {row.getVisibleCells().map((cell) => {
                        const meta = metaOf(cell.column);
                        return (
                          <TableCell
                            key={cell.id}
                            sx={{
                              border: BORDER,
                              backgroundColor: "white",
                              color: "black",
                              position: "relative",
                              minWidth: meta.minWidth,
                              maxWidth: meta.maxWidth,
                              textAlign: meta.align,
                              padding: meta.noPadding === true ? "0px 0px" : "8px 12px",
                              ...stickySx(meta, 2),
                            }}
                          >
                            <span>{flexRender(cell.column.columnDef.cell, cell.getContext())}</span>
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })
              : null}
          </TableBody>
          {showFooter ? (
            <TableFooter sx={{ backgroundColor: footerBgColor }}>
              {table.getFooterGroups().slice(0, 1).map((group) => (
                <TableRow key={group.id}>
                  {group.headers.map((header) => {
                    const meta = metaOf(header.column);
                    return (
                      <TableCell
                        key={header.id}
                        sx={{
                          color: "#000000",
                          textAlign: "center",
                          fontSize: "13px",
                          fontWeight: 700,
                          padding: "8px 12px",
                          minWidth: meta.minWidth,
                          maxWidth: meta.maxWidth,
                          width: meta.width,
                          borderLeft: BORDER,
                          borderRight: BORDER,
                          borderBottom: BORDER,
                        }}
                      >
                        {header.isPlaceholder ? null : <strong>{flexRender(header.column.columnDef.footer, header.getContext())}</strong>}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableFooter>
          ) : null}
        </Table>
      </TableContainer>
      {footer}
    </Box>
  );
}
BaseDatatable.displayName = "BaseDatatable";
