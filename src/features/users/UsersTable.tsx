"use client";

import { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import { useUsersList } from "@/hooks/useUsers";
import { User } from "@/types/user";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const columnHelper = createColumnHelper<User>();

const columns = [
  columnHelper.accessor("nome", { header: "Nome" }),
  columnHelper.accessor("documento", { header: "Documento" }),
  columnHelper.accessor("data_nascimento", { header: "Data de nascimento" }),
  columnHelper.accessor("endereco", { header: "Endereço" }),
];

export function UsersTable() {
  const { data, isLoading } = useUsersList();
  const users = data?.data ?? [];

  const table = useReactTable({
    data: users,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const rows = useMemo(() => table.getRowModel().rows, [table]);

  if (isLoading) return <p>Carregando usuários...</p>;

  return (
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id}>
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext(),
                )}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
