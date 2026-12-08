'use client';

import { Checkbox } from '@/ascendra-ui/components/ui/checkbox';
import { useDataTableColumns, useDataTableSelection } from '@/ascendra-ui/providers/data-table/data-table.provider';
import { cn } from '@/ascendra-ui/shadcn';
import { pinnedCellProps, selectPin } from '@/ascendra-ui/providers/data-table/data-table.pins';

interface DataTableCheckboxCellProps {
  rowId: string;
}

export function DataTableCheckboxCell({ rowId }: DataTableCheckboxCellProps) {
  const { isRowSelected, toggleRow, selectionEnabled } = useDataTableSelection();

  const { pins } = useDataTableColumns();
  if (!selectionEnabled) return null;
  const pinned = pinnedCellProps(selectPin(pins), false);

  return (
    <td
      data-slot="table-checkbox-cell"
      {...pinned}
      className={cn('py-4 pl-5 first:pl-6 w-10', pinned.className)}
    >
      <Checkbox
        checked={isRowSelected(rowId)}
        onCheckedChange={() => toggleRow(rowId)}
      />
    </td>
  );
}
