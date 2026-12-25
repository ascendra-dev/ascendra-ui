"use client";

import * as React from "react";
import { useDataTableColumns } from "@/ascendra-ui/providers/data-table/data-table.provider";
import { cn } from "@/ascendra-ui/shadcn";
import { columnPin, pinnedCellProps } from "@/ascendra-ui/providers/data-table/data-table.pins";

interface DataTableCellProps extends Omit<React.ComponentProps<"td">, "column"> {
  column: string;
}

export function DataTableCell({ column, className, style, children, ...props }: DataTableCellProps) {
  const { columns, pins } = useDataTableColumns();
  const col = columns.find((c) => String(c.key) === column);
  if (col?.active === false) return null;
  const pinned = pinnedCellProps(columnPin(pins, column), false, style);

  return (
    <td
      data-slot="table-cell"
      {...props}
      {...pinned}
      className={cn(
        "px-5 py-4 first:pl-6 last:pr-6",
        col?.align === "right" && "text-right",
        pinned.className,
        className,
      )}
    >
      {children}
    </td>
  );
}
