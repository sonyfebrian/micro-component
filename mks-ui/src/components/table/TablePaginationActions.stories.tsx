import { Box, Paper, TablePagination, Typography } from "@mui/material";
import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { TablePaginationActions } from "./TablePaginationActions.js";

const meta = {
  title: "Components/Table/Pagination actions",
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Previous and next buttons for MUI `TablePagination`, passed through its `ActionsComponent` prop. " +
          "The arrows are the Material keyboard-arrow icons and the aria labels are Indonesian.",
      },
    },
    mks: {
      heading: "Table pagination actions",
      imports: ["TablePaginationActions"],
      hideProps: true,
      sections: [
        {
          title: "Usage",
          markdown: [
            "```tsx",
            "<TablePagination",
            "  component=\"div\"",
            "  count={48}",
            "  page={page}",
            "  rowsPerPage={8}",
            "  onPageChange={(_event, nextPage) => setPage(nextPage)}",
            "  ActionsComponent={TablePaginationActions}",
            "/>",
            "```",
            "",
            "The page index starts at 0. Pass `count={-1}` when the total is unknown: the next button then",
            "stays enabled. `disabled` on `TablePagination` disables both buttons.",
          ].join("\n"),
        },
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "`molecules/table/table-pagination-actions.jsx` called `onPageChange(page)` with the page only.",
            "This component calls MUI's standard `onPageChange(event, page)`, so a handler written for",
            "the old signature receives the click event as its first argument.",
            "",
            "```tsx",
            "// mks_webapp handler",
            "const handlePageChange = (page) => setPage(page);",
            "",
            "// @mks-ui/core handler",
            "const handlePageChange = (_event, page) => setPage(page);",
            "```",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function PaginationPreview({ count = 48, disabled = false }: { count?: number; disabled?: boolean }) {
  const [page, setPage] = useState(0);
  return (
    <Paper variant="outlined" sx={{ width: 560, maxWidth: "100%", overflow: "hidden", borderRadius: 3 }}>
      <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "divider" }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Recent activity</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {count === -1 ? `Page ${page + 1}` : `Page ${page + 1} of ${Math.max(1, Math.ceil(count / 8))}`}
        </Typography>
      </Box>
      <TablePagination
        component="div"
        count={count}
        page={page}
        rowsPerPage={8}
        rowsPerPageOptions={[8]}
        onPageChange={(_event, nextPage) => setPage(nextPage)}
        ActionsComponent={TablePaginationActions}
        disabled={disabled}
      />
    </Paper>
  );
}

export const Interactive: Story = {
  render: () => <PaginationPreview />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const previous = canvas.getByRole("button", { name: "Halaman Sebelumnya" });
    await expect(previous).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Halaman Berikutnya" }));
    await expect(canvas.getByText("Page 2 of 6")).toBeInTheDocument();
    await userEvent.click(previous);
    await expect(canvas.getByText("Page 1 of 6")).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  render: () => <PaginationPreview disabled />,
};

export const UnknownTotal: Story = {
  render: () => <PaginationPreview count={-1} />,
};
