"use client";
import { Box, Pagination, TablePagination } from "@mui/material";
import type { ChangeEvent, MouseEvent } from "react";
import { TablePaginationActions } from "./TablePaginationActions.js";
import type { TablePaginationActionsProps } from "./TablePaginationActions.js";

const DEFAULT_PAGE_SIZES = [10, 20, 50];

export interface DatatableFooterProps {
  /** Rows shown on this page. */
  shown: number;
  /** Total rows, or `undefined` when unknown. */
  total?: number;
  /** Zero-based page. */
  page: number;
  pageSize: number;
  pageSizeOptions?: number[];
  variant?: "arrows" | "numbered";
  /** Whether a next page exists. Only used when `total` is unknown. */
  hasNextPage?: boolean;
  onPageChange: (page: number) => void;
  /** Without it, the page size selector is hidden. */
  onPageSizeChange?: (pageSize: number) => void;
}

/** Numbered pages in the slot of TablePagination's arrow buttons. */
function NumberedPaginationActions({ count, page, rowsPerPage, onPageChange }: TablePaginationActionsProps) {
  return (
    <Pagination
      shape="rounded"
      color="primary"
      count={Math.max(1, Math.ceil(count / rowsPerPage))}
      page={page + 1}
      onChange={(event, nextPage) => onPageChange(event as MouseEvent<HTMLButtonElement>, nextPage - 1)}
      sx={{ ml: 2, "& .MuiPagination-ul": { flexWrap: "nowrap" } }}
    />
  );
}

/** Bar under a table: "Menampilkan x dari y data" on the left, page controls on the right. */
export function DatatableFooter({
  shown,
  total,
  page,
  pageSize,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
  variant = "arrows",
  hasNextPage,
  onPageChange,
  onPageSizeChange,
}: DatatableFooterProps) {
  // Without a known total, MUI's -1 keeps "next" enabled; once the last page is reached the count
  // is what has been seen so far, which disables it.
  const nextExists = hasNextPage ?? shown >= pageSize;
  let count = total ?? -1;
  if (total === undefined && !nextExists) count = page * pageSize + shown;

  const options = onPageSizeChange ? pageSizeOptions : [pageSize];
  const info = total === undefined ? `Menampilkan ${shown} data` : `Menampilkan ${shown} dari ${total} data`;

  return (
    <Box
      sx={{
        border: "1px solid #E0E0E0",
        borderTop: 0,
        borderRadius: "0px 0px 8px 8px",
        background: "#ffffff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
      }}
    >
      <Box sx={{ pl: 3, fontSize: "13px" }}>{info}</Box>
      <Box sx={{ pr: 2 }}>
        <TablePagination
          component="div"
          rowsPerPageOptions={options}
          count={count}
          rowsPerPage={pageSize}
          page={page}
          onPageChange={(_event, nextPage) => onPageChange(nextPage)}
          onRowsPerPageChange={(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            onPageSizeChange?.(Number(event.target.value))
          }
          slotProps={{ select: { inputProps: { "aria-label": "records per page" } } }}
          labelRowsPerPage="Data per Halaman"
          labelDisplayedRows={() => null}
          ActionsComponent={variant === "numbered" ? NumberedPaginationActions : TablePaginationActions}
        />
      </Box>
    </Box>
  );
}
DatatableFooter.displayName = "DatatableFooter";
