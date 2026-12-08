'use client';

import { Checkbox } from '@/ascendra-ui/components/ui/checkbox';
import { useDataTableColumns, useDataTableSelection } from '@/ascendra-ui/providers/data-table/data-table.provider';
import { cn } from '@/ascendra-ui/shadcn';
import { pinnedCellProps, selectPin } from '@/ascendra-ui/providers/data-table/data-table.pins';

export function DataTableCheckboxHead() {
  const { isAllSelected, isIndeterminate, selectAll, clearPage, selectionEnabled } =
    useDataTableSelection();

  const { pins } = useDataTableColumns();
  if (!selectionEnabled) return null;
  const pinned = pinnedCellProps(selectPin(pins), true);

  const checked = isAllSelected ? true : isIndeterminate ? 'indeterminate' : false;

  return (
    <th
      data-slot="table-head"
      {...pinned}
      className={cn('py-3 pl-5 first:pl-6 w-10', pinned.className)}
    >
      <Checkbox
        checked={checked}
        onCheckedChange={() => (isAllSelected || isIndeterminate ? clearPage() : selectAll())}
      />
    </th>
  );
}
