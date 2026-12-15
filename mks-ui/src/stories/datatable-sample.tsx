import { Chip } from "@mui/material";
import type { DatatableColumn } from "../index.js";

export interface SampleRow {
  id: string;
  nama: string;
  kota: string;
  status: "Aktif" | "Menunggu" | "Selesai";
  jumlah: number;
  tanggal: string;
}

const NAMES = ["Adi Pratama", "Budi Santoso", "Citra Lestari", "Dewi Anggraini", "Eko Wijaya", "Fitri Handayani", "Gilang Ramadhan", "Hana Putri", "Indra Kusuma", "Joko Susilo"];
const CITIES = ["Bandung", "Jakarta", "Surabaya", "Medan", "Semarang", "Makassar"];
const STATUSES: SampleRow["status"][] = ["Aktif", "Menunggu", "Selesai"];

/** Deterministic sample rows, so stories and tests do not depend on a random seed. */
export function sampleRows(count: number): SampleRow[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `row-${index + 1}`,
    nama: `${NAMES[index % NAMES.length]} ${Math.floor(index / NAMES.length) + 1}`,
    kota: CITIES[(index * 7) % CITIES.length] as string,
    status: STATUSES[(index * 5) % STATUSES.length] as SampleRow["status"],
    jumlah: 1_000_000 + ((index * 7_919) % 9) * 250_000,
    tanggal: `2026-${String((index % 12) + 1).padStart(2, "0")}-${String((index % 27) + 1).padStart(2, "0")}`,
  }));
}

export const formatRupiah = (value: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);

export const getSampleRowId = (row: SampleRow) => row.id;

export const basicColumns: DatatableColumn<SampleRow>[] = [
  { accessorKey: "nama", header: "Nama" },
  { accessorKey: "kota", header: "Kota" },
  { accessorKey: "status", header: "Status" },
  { accessorKey: "tanggal", header: "Tanggal" },
];

const STATUS_COLORS: Record<SampleRow["status"], "success" | "warning" | "default"> = {
  Aktif: "success",
  Menunggu: "warning",
  Selesai: "default",
};

export const customColumns: DatatableColumn<SampleRow>[] = [
  { accessorKey: "nama", header: "Nama", cell: ({ getValue }) => <strong>{String(getValue())}</strong> },
  { accessorKey: "kota", header: "Kota" },
  {
    accessorKey: "status",
    header: "Status",
    meta: { align: "center" },
    cell: ({ row }) => <Chip size="small" label={row.original.status} color={STATUS_COLORS[row.original.status]} variant="outlined" />,
  },
  {
    accessorKey: "jumlah",
    header: "Jumlah",
    meta: { align: "right", minWidth: 140 },
    cell: ({ getValue }) => formatRupiah(Number(getValue())),
  },
];
