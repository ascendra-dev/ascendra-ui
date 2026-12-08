'use client';

import * as React from 'react';
import { cn } from '@/ascendra-ui/shadcn';
import { useOverlayScrollbars } from '@/ascendra-ui/hooks/use-overlay-scrollbars';
import { useVisibleRowsHeight } from '@/ascendra-ui/hooks/use-visible-rows-height';
import {
  tableCardFillFrameClasses,
  tableCardFillViewportClasses,
  tableCardFrameClasses,
  tableCardViewportClasses,
  tableClasses,
} from '@/ascendra-ui/components/ui/table';
import { usePageFillTable } from '@/ascendra-ui/components/layout/page-focus';
import { pinVar } from '@/ascendra-ui/providers/data-table/data-table.pins';

/**
 * Pinned columns (data-table.pins.ts): writes each pinned cell's offset from its edge onto the table as a custom
 * property: the widths of the pinned cells outside it, measured in the header row and the first body row.
 */
function usePinnedColumns(viewport: React.RefObject<HTMLDivElement | null>, enabled: boolean) {
  React.useEffect(() => {
    const el = viewport.current;
    const table = el?.querySelector<HTMLTableElement>(':scope > table');
    if (!el || !table || !enabled) return;
    const measure = () => {
      const rows = [table.tHead?.rows[0], table.tBodies[0]?.rows[0]].filter((r): r is HTMLTableRowElement => !!r);
      const set = new Set<string>();
      for (const row of rows) {
        for (const side of ['left', 'right'] as const) {
          const cells = [...row.querySelectorAll<HTMLElement>(`:scope > [data-pin="${side}"]`)];
          if (side === 'right') cells.reverse();
          let offset = 0;
          for (const cell of cells) {
            const name = pinVar(cell.dataset.pinName ?? '');
            if (!set.has(name)) table.style.setProperty(name, `${offset}px`);
            set.add(name);
            offset += cell.getBoundingClientRect().width;
          }
        }
      }
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    resize.observe(table);
    // Rows and pins come and go (a page, a filter, the mobile breakpoint): measure again.
    const mutation = new MutationObserver(measure);
    mutation.observe(table, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-pin'] });
    return () => {
      resize.disconnect();
      mutation.disconnect();
    };
  }, [viewport, enabled]);
}

export const DataTableScrollContext = React.createContext({
  scrolled: false,
  vscroll: false,
});

export function DataTable({
  scrollable = false,
  vertical = false,
  horizontal = true,
  height,
  visibleRows,
  className,
  ...props
}: React.ComponentProps<'table'> & {
  /** With `vertical` and `height`: the rows scroll in that height. */
  scrollable?: boolean;
  vertical?: boolean;
  /** Columns wider than the card scroll sideways — on by default, so a table never cuts its columns off on a narrow
   *  screen (it needs no `scrollable`); false clips them. */
  horizontal?: boolean;
  height?: number;
  /** Shows this many body rows whole, then scrolls vertically — measured, so rows of any height fit. Needs no
   *  scrollable/vertical, and takes over from height. No cap while the table has this many rows or fewer. */
  visibleRows?: number;
}) {
  const [scrolled, setScrolled] = React.useState(false);
  const hostRef = React.useRef<HTMLDivElement>(null);
  const ref = React.useRef<HTMLDivElement>(null);
  const rowsHeight = useVisibleRowsHeight(ref, visibleRows);
  // In a focused page it takes the rest of the height and its rows scroll (header sticky, footer below) — see PageFocus.
  const fill = usePageFillTable();
  const maxHeight = fill ? undefined : visibleRows ? rowsHeight : scrollable && vertical ? height : undefined;
  const scrollX = horizontal;
  const scrollY = !!maxHeight || fill;
  usePinnedColumns(ref, scrollX);
  useOverlayScrollbars(hostRef, ref, {
    x: scrollX ? 'scroll' : 'hidden',
    y: scrollY ? 'scroll' : 'hidden',
    enabled: scrollX || scrollY,
  });

  React.useEffect(() => {
    const el = ref.current;
    if (!el || !scrollY) return;
    const handler = () => setScrolled(el.scrollTop > 0);
    handler();
    el.addEventListener('scroll', handler, { passive: true });
    return () => el.removeEventListener('scroll', handler);
  }, [scrollY]);

  return (
    <DataTableScrollContext.Provider
      value={{ scrolled, vscroll: scrollY }}
    >
      <div ref={hostRef} data-slot="data-table-frame" className={cn(tableCardFrameClasses, fill && tableCardFillFrameClasses)}>
        <div
          ref={ref}
          data-slot="table-wrapper"
          // hides the native scrollbar until useOverlayScrollbars takes over
          data-overlayscrollbars-initialize={scrollX || scrollY ? '' : undefined}
          className={cn(
            tableCardViewportClasses,
            fill && tableCardFillViewportClasses,
            scrollX && 'overflow-x-auto',
            scrollY && 'overflow-y-auto'
          )}
          style={maxHeight ? { maxHeight: `${maxHeight}px` } : undefined}
        >
          <table
            data-slot="table"
            className={cn(tableClasses, className)}
            {...props}
          />
        </div>
      </div>
    </DataTableScrollContext.Provider>
  );
}
