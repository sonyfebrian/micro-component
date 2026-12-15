import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TablePagination, ThemeProvider, createTheme } from "@mui/material";
import {
  AccordionDefault,
  AlertInfo,
  AlertWarning,
  ButtonContained,
  ButtonOutlined,
  CardDefault,
  CheckboxDefault,
  SwitchDefault,
  TablePaginationActions,
  createMksTheme,
  BaseDatatable,
  ButtonDefault,
  CardWithHeader,
  DetailRow,
  FadeIn,
  FilterAccordion,
  TextLabel,
} from "@mks-ui/core";

describe("@mks-ui/core in a CommonJS Jest environment", () => {
  it("resolves the package to its CommonJS build", () => {
    expect(require.resolve("@mks-ui/core")).toMatch(/dist[\\/]index\.cjs$/);
    const cjs = require("@mks-ui/core");
    expect(Object.keys(cjs).sort()).toEqual([
      "AccordionDatatable",
      "AccordionDefault",
      "AlertInfo",
      "AlertWarning",
      "BaseDatatable",
      "ButtonContained",
      "ButtonDefault",
      "ButtonIcon",
      "ButtonLoading",
      "ButtonOutlined",
      "ButtonTextBorderless",
      "CardDefault",
      "CardNotification",
      "CardWithBlueHeader",
      "CardWithHeader",
      "CardWithHeaderFormChild",
      "CardWithoutHeader",
      "CheckboxDefault",
      "DatatableFooter",
      "DetailRow",
      "FadeIn",
      "FilterAccordion",
      "IconButtons",
      "Line",
      "LoaderSkeleton",
      "SwitchDefault",
      "TablePaginationActions",
      "TextLabel",
      "createMksTheme",
      "mksBrandColors",
      "mksThemeOptions",
    ]);
  });

  it("renders the buttons and handles clicks", async () => {
    const onClick = jest.fn();
    render(
      <>
        <ButtonContained colorType="primary" onClick={onClick}>Simpan</ButtonContained>
        <ButtonOutlined colorType="danger">Hapus</ButtonOutlined>
      </>,
    );
    const save = screen.getByRole("button", { name: "Simpan" });
    expect(save).toHaveStyle({ backgroundColor: "#00529C", textTransform: "none", boxShadow: "none" });
    expect(screen.getByRole("button", { name: "Hapus" })).toHaveStyle({ color: "#D64748" });
    await userEvent.click(save);
    expect(onClick).toHaveBeenCalledTimes(1);
    // jsdom treats the clicked button as :hover/:active, so the darkened color applies.
    expect(save).toHaveStyle({ backgroundColor: "rgb(0, 73, 140)" });
  });

  it("uses the app theme when colorType is omitted", () => {
    render(
      <ThemeProvider theme={createTheme({ palette: { primary: { main: "#7B1FA2" } } })}>
        <ButtonContained>Tema</ButtonContained>
      </ThemeProvider>,
    );
    // MUI 9 paints contained buttons through --variant-containedBg, which jsdom cannot
    // resolve. Check the theme value is defined and the package does not override it.
    const css = Array.from(document.styleSheets)
      .flatMap((sheet) => Array.from(sheet.cssRules))
      .map((rule) => rule.cssText)
      .join("\n");
    expect(css.toLowerCase()).toMatch(/--variant-containedbg:\s*#7b1fa2/);
    expect(screen.getByRole("button", { name: "Tema" })).toHaveStyle({ color: "#FFFFFF" });
  });

  it("builds the MKS theme from the CommonJS build", () => {
    const theme = createMksTheme();
    expect(theme.palette.primary.main).toBe("#00529C");
    expect(theme.typography.fontFamily).toBe("BRIDigitalText, sans-serif");
    expect(theme.components.MuiButton.styleOverrides.root).toMatchObject({ textTransform: "none" });
  });

  it("renders the second wave of components from the CommonJS build", async () => {
    const onClick = jest.fn();
    render(
      <>
        <ButtonDefault model="outline" color="#00529C" onClick={onClick}>Batal</ButtonDefault>
        <CardWithHeader label="Data">Isi kartu</CardWithHeader>
        <FilterAccordion title="Filter">Isi filter</FilterAccordion>
        <TextLabel>Nama</TextLabel>
        <DetailRow label="Kota" value="Bandung" />
        <FadeIn data-testid="fade">Isi</FadeIn>
      </>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Batal" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Data")).toBeInTheDocument();
    expect(screen.getByText("Isi kartu")).toBeInTheDocument();
    expect(screen.getByText("Isi filter")).toBeVisible();
    expect(screen.getByText("Nama").tagName).toBe("P");
    expect(screen.getByText("Bandung")).toBeInTheDocument();
    expect(screen.getByTestId("fade")).toBeInTheDocument();
  });

  it("renders a sortable, selectable datatable from the CommonJS build", async () => {
    const columns = [{ accessorKey: "nama", header: "Nama" }];
    const data = [{ id: "1", nama: "Budi" }, { id: "2", nama: "Adi" }];
    render(<BaseDatatable columns={columns} data={data} getRowId={(row) => row.id} selectable pagination={{ type: "client" }} />);
    await userEvent.click(screen.getByRole("columnheader", { name: "Nama" }));
    const rows = screen.getAllByRole("row").slice(1).map((row) => row.textContent);
    expect(rows[0]).toContain("Adi");
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih baris 1" }));
    expect(screen.getByRole("checkbox", { name: "Pilih baris 1" })).toBeChecked();
    expect(screen.getByText("Menampilkan 2 dari 2 data")).toBeInTheDocument();
  });

  it("renders the other components from the CommonJS build", async () => {
    const onChange = jest.fn();
    render(
      <>
        <AccordionDefault title="Informasi" defaultExpanded>Isi</AccordionDefault>
        <AlertInfo title="Info">Pesan</AlertInfo>
        <AlertWarning>Peringatan</AlertWarning>
        <CardDefault>Kartu</CardDefault>
        <CheckboxDefault slotProps={{ input: { "aria-label": "Pilih" } }} onChange={onChange} />
        <SwitchDefault slotProps={{ input: { "aria-label": "Aktif" } }} />
      </>,
    );
    expect(screen.getByText("Isi")).toBeVisible();
    expect(screen.getByText("Pesan")).toBeInTheDocument();
    expect(screen.getByText("Kartu")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih" }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("switch", { name: "Aktif" })).not.toBeChecked();
  });

  it("drives MUI TablePagination with the standard (event, page) callback", async () => {
    const calls = [];
    function Pager() {
      const [page, setPage] = useState(0);
      return (
        <TablePagination
          component="div"
          count={30}
          page={page}
          rowsPerPage={10}
          rowsPerPageOptions={[10]}
          onPageChange={(event, next) => {
            calls.push([event && event.type, next]);
            setPage(next);
          }}
          ActionsComponent={TablePaginationActions}
        />
      );
    }
    render(<Pager />);
    const next = screen.getByRole("button", { name: "Halaman Berikutnya" });
    await userEvent.click(next);
    await userEvent.click(next);
    expect(next).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Halaman Sebelumnya" }));
    expect(calls).toEqual([["click", 1], ["click", 2], ["click", 1]]);
  });
});
