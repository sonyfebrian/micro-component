/**
 * Compile-time contract tests. Checked by `tsc --noEmit`, never executed.
 * Every @ts-expect-error must produce an error, otherwise tsc fails.
 */
import { createRef } from "react";
import type { MouseEvent } from "react";
import { TablePagination } from "@mui/material";
import type { TablePaginationProps } from "@mui/material";
import {
  ButtonContained,
  ButtonOutlined,
  CardDefault,
  SwitchDefault,
  AccordionDefault,
  AlertInfo,
  AlertWarning,
  CheckboxDefault,
  TablePaginationActions,
  ButtonDefault,
  ButtonIcon,
  ButtonLoading,
  ButtonTextBorderless,
  IconButtons,
  CardNotification,
  CardWithBlueHeader,
  CardWithHeader,
  CardWithHeaderFormChild,
  CardWithoutHeader,
  FilterAccordion,
  DetailRow,
  TextLabel,
  FadeIn,
  Line,
  LoaderSkeleton,
  BaseDatatable,
  AccordionDatatable,
} from "../src/index.js";
import type {
  AccordionDefaultProps,
  AlertInfoProps,
  AlertWarningProps,
  ButtonContainedColorType,
  ButtonOutlinedColorType,
  CardDefaultProps,
  CheckboxDefaultProps,
  SwitchDefaultProps,
  TablePaginationActionsProps,
  ButtonDefaultModel,
  ButtonTextColorType,
  DatatableColumn,
  DatatablePagination,
} from "../src/index.js";

// ---- Datatable -------------------------------------------------------------
interface Row {
  id: string;
  nama: string;
  umur: number;
}
const rowColumns: DatatableColumn<Row>[] = [
  { accessorKey: "nama", header: "Nama", meta: { align: "left", sticky: "left", width: 120 } },
  { accessorKey: "umur", header: () => "Umur", cell: ({ getValue }) => String(getValue()), enableSorting: false },
  { id: "aksi", header: "Aksi", meta: { sticky: "right", rightOffset: 8, shadow: true, noPadding: true } },
  { id: "grup", header: "Grup", columns: [{ accessorKey: "id", header: "Kode" }] },
];
const rowData: Row[] = [{ id: "1", nama: "Budi", umur: 30 }];
export const clientPagination: DatatablePagination = { type: "client", pageSize: 10, pageSizeOptions: [10, 20] };
export const serverPagination: DatatablePagination = { type: "server", page: 0, pageSize: 10, totalCount: 40, onPageChange: (page: number) => page };
export const numberedPagination: DatatablePagination = { type: "server", variant: "numbered", page: 0, pageSize: 10, totalCount: 40, onPageChange: () => undefined };
export const noCountPagination: DatatablePagination = { type: "server", page: 0, pageSize: 10, hasNextPage: true, onPageChange: () => undefined, onPageSizeChange: (size: number) => size };
export const datatables = [
  <BaseDatatable<Row> key="dt1" columns={rowColumns} data={rowData} />,
  <BaseDatatable<Row>
    key="dt2"
    columns={rowColumns}
    data={rowData}
    getRowId={(row) => row.id}
    selectable
    sortingMode="server"
    sorting={[{ id: "nama", desc: false }]}
    onSortingChange={() => undefined}
    onRowSelectionChange={() => undefined}
    onRowClick={(row, id) => `${row.nama}${id}`}
    activeRowId="1"
    pagination={clientPagination}
    loading
    stickyHeader
    maxHeight={300}
    emptyState={() => <tr />}
    showFooter
  />,
  <AccordionDatatable<Row> key="dt3" title="Daftar" titleSecondary="1 data" isClose columns={rowColumns} data={rowData} pagination={serverPagination} />,
];
// ---- Valid usage -----------------------------------------------------------

const ref = createRef<HTMLButtonElement>();

export const valid = [
  <ButtonContained key="a" colorType="primary">Simpan</ButtonContained>,
  <ButtonContained key="b" colorType="secondary" disabled type="submit" />,
  <ButtonContained key="c" ref={ref} className="x" startIcon={<span />} />,
  <ButtonContained key="d" sx={{ minWidth: 164 }} />,
  <ButtonContained key="e" sx={(theme) => ({ color: theme.palette.error.main })} />,
  <ButtonContained key="f" sx={[{ px: 2 }, (theme) => ({ py: theme.spacing(1) })]} />,
  <ButtonContained key="g" onClick={(event: MouseEvent<HTMLButtonElement>) => event.preventDefault()} />,
  <ButtonOutlined key="h" colorType="danger" size="small" aria-label="Hapus" />,
  <ButtonOutlined key="i" colorType="default" ref={ref} fullWidth />,
  <CardDefault key="card" sx={{ p: 2 }}>Ringkasan</CardDefault>,
  <SwitchDefault key="switch" defaultChecked label="Aktif" />,
  <SwitchDefault key="switch-controlled" checked onChange={(_event, checked) => checked} />,
  <AccordionDefault key="accordion" title="Informasi" defaultExpanded>Isi</AccordionDefault>,
  <AlertInfo key="alert-info" title="Informasi">Isi</AlertInfo>,
  <AlertWarning key="alert-warning" color="#fff">Isi</AlertWarning>,
  <CheckboxDefault key="checkbox" defaultChecked slotProps={{ input: { "aria-label": "Pilih" } }} />,
  <ButtonDefault key="bd1" model="fill" color="#00529C">Simpan</ButtonDefault>,
  <ButtonDefault key="bd2" model="outline" ref={ref} popover popoverContent={({ close }) => <button onClick={close} />} />,
  <ButtonDefault key="bd3" model="text" sx={{ width: "auto" }} disabled />,
  <ButtonTextBorderless key="bt" colorType="danger" startIcon={<span />} />,
  <ButtonLoading key="bl" loading ref={ref}>Kirim</ButtonLoading>,
  <ButtonIcon key="bi" variant="contained" aria-label="Cari" />,
  <IconButtons key="ib" aria-label="Hapus" edge="start" />,
  <CardWithHeader key="ch" label="Data" icon={<span />} endComponent={<span />} colorHeader="#EAF5FF" />,
  <CardWithoutHeader key="cwo" bgColor="#fff" variant="outlined" />,
  <CardWithHeaderFormChild key="cfc" label="Bagian" endComponent={<span />} />,
  <CardWithBlueHeader key="cbh" label="Judul" icon={<span />} />,
  <CardNotification key="cn" sx={{ p: 1 }} />,
  <FilterAccordion key="fa1" title="Filter" titleSecondary="3" icon={null} align="right" boxShadow={false} />,
  <FilterAccordion key="fa2" expandable={false} isClose customHeader="#fff" colorText="#000" colorIcon="#111" />,
  <DetailRow key="dr" label="Nama" value="Budi" isCapitalize />,
  <TextLabel key="tl" className="x" sx={{ mb: 1 }}>Nama</TextLabel>,
  <FadeIn key="fi" className="x" style={{ margin: 0 }} />,
  <Line key="ln" dashed color="#000" />,
  <LoaderSkeleton key="ls" sx={{ width: 120 }} />,
  <TablePagination
    key="j"
    component="div"
    count={50}
    page={0}
    rowsPerPage={10}
    onPageChange={(_event, page: number) => page}
    ActionsComponent={TablePaginationActions}
  />,
];

// Union members stay exactly as in mks_webapp.
export const containedColors: ButtonContainedColorType[] = ["primary", "secondary"];
export const outlinedColors: ButtonOutlinedColorType[] = ["primary", "secondary", "default", "danger"];

// The package component must be assignable to MUI's ActionsComponent slot.
export const actionsSlot: TablePaginationProps["ActionsComponent"] = TablePaginationActions;
export const cardProps: CardDefaultProps = { variant: "outlined" };
export const switchProps: SwitchDefaultProps = { status: true, isDisabled: false };
export const accordionProps: AccordionDefaultProps = { title: "Informasi" };
export const alertInfoProps: AlertInfoProps = { color: "#EAF5FF" };
export const alertWarningProps: AlertWarningProps = { title: "Perhatian" };
export const checkboxProps: CheckboxDefaultProps = { checked: true };
export const defaultModels: ButtonDefaultModel[] = ["fill", "outline", "text"];
export const textColors: ButtonTextColorType[] = ["primary", "secondary", "default", "danger"];

// The derived props type must not collapse to `never` and must use MUI's callback contract.
type OnPageChange = TablePaginationActionsProps["onPageChange"];
export const onPageChange: OnPageChange = (_event: MouseEvent<HTMLButtonElement> | null, page: number) => {
  void page;
};

// ---- Invalid usage: each line below must be a type error -------------------

export const invalid = [
  // @ts-expect-error colorType "purple" is not a valid ButtonContained color
  <ButtonContained key="1" colorType="purple" />,
  // @ts-expect-error ButtonContained does not support the "danger" color
  <ButtonContained key="2" colorType="danger" />,
  // @ts-expect-error colorType "purple" is not a valid ButtonOutlined color
  <ButtonOutlined key="3" colorType="purple" />,
  // @ts-expect-error variant is fixed by the component
  <ButtonContained key="4" variant="outlined" />,
  // @ts-expect-error variant is fixed by the component
  <ButtonOutlined key="5" variant="text" />,
  // @ts-expect-error disabled must be a boolean
  <ButtonContained key="6" disabled="yes" />,
  // @ts-expect-error ref must point to a button element
  <ButtonContained key="7" ref={createRef<HTMLDivElement>()} />,
  // @ts-expect-error ButtonDefault needs a model
  <ButtonDefault key="8" />,
  // @ts-expect-error "ellipse" is not a ButtonDefault model
  <ButtonDefault key="9" model="ellipse" />,
  // @ts-expect-error ButtonDefault takes a CSS color string, not an MUI color name
  <ButtonDefault key="10" model="fill" color={1} />,
  // @ts-expect-error popover is a boolean flag
  <ButtonDefault key="11" model="fill" popover="yes" />,
  // @ts-expect-error variant is fixed by the component
  <ButtonLoading key="12" variant="outlined" />,
  // @ts-expect-error "purple" is not a ButtonTextBorderless color
  <ButtonTextBorderless key="13" colorType="purple" />,
  // @ts-expect-error align is left or right
  <FilterAccordion key="14" align="center" />,
  // @ts-expect-error DetailRow needs a label
  <DetailRow key="15" value="Budi" />,
];
export const invalidDatatables = [
  // @ts-expect-error data must match the column row type
  <BaseDatatable<Row> key="d1" columns={rowColumns} data={[{ id: "1" }]} />,
  // @ts-expect-error columns are required
  <BaseDatatable<Row> key="d2" data={rowData} />,
  // @ts-expect-error sortingMode is client or server
  <BaseDatatable<Row> key="d3" columns={rowColumns} data={rowData} sortingMode="remote" />,
  // @ts-expect-error selectable is a boolean
  <BaseDatatable<Row> key="d4" columns={rowColumns} data={rowData} selectable="yes" />,
  // @ts-expect-error server pagination needs onPageChange
  <BaseDatatable<Row> key="d5" columns={rowColumns} data={rowData} pagination={{ type: "server", page: 0, pageSize: 10 }} />,
  // @ts-expect-error numbered pagination needs totalCount
  <BaseDatatable<Row> key="d6" columns={rowColumns} data={rowData} pagination={{ type: "server", variant: "numbered", page: 0, pageSize: 10, onPageChange: () => undefined }} />,
  // @ts-expect-error pagination type is client or server
  <BaseDatatable<Row> key="d7" columns={rowColumns} data={rowData} pagination={{ type: "infinite" }} />,
  // @ts-expect-error sticky is left or right
  <BaseDatatable<Row> key="d8" columns={[{ accessorKey: "nama", header: "Nama", meta: { sticky: "top" } }]} data={rowData} />,
  // @ts-expect-error AccordionDatatable shares the FilterAccordion align values
  <AccordionDatatable<Row> key="d9" align="center" columns={rowColumns} data={rowData} />,
];

// @ts-expect-error the legacy one-argument callback is not the package contract
export const legacyCallback: OnPageChange = (page: number) => page;
