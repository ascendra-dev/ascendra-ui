import type * as React from "react";

/**
 * Pinned columns. A column pinned to an edge stays in view while the rest scroll sideways between the pins.
 *
 * Pins grow inward from the edges. The left pins are a run of columns starting from the first, the right pins
 * a run ending at the last; a pin anywhere else is ignored, with a warning in development.
 * A pinned column is also frozen (always visible) and locked (can't be moved), so the runs stay at the edges.
 * The selection checkbox joins the left pins when there are any; the row-action column (`isLastColumn`) is always
 * pinned right. Below the mobile breakpoint nothing is pinned: the table simply scrolls sideways.
 */
export type ColumnPin = "left" | "right";

/** The pins a table uses now: the column keys in column order, `enabled` false below the mobile breakpoint. */
export interface PinLayout {
  enabled: boolean;
  left: string[];
  right: string[];
}

export const NO_PINS: PinLayout = { enabled: false, left: [], right: [] };

/** The CSS custom property holding a pinned cell's offset from its edge (set by DataTable's measuring). */
export const SELECT_PIN = "__select";
export const ACTION_PIN = "__action";

interface Pinnable {
  key: PropertyKey;
  pin?: ColumnPin;
}

/** Splits configured pins into the left run, the right run, and the pins rule 2 refuses. */
export function resolvePins(columns: Pinnable[]): { left: string[]; right: string[]; refused: string[] } {
  let start = 0;
  while (start < columns.length && columns[start]!.pin === "left") start++;
  let end = columns.length;
  while (end > start && columns[end - 1]!.pin === "right") end--;
  const refused = columns
    .slice(start, end)
    .filter((c) => c.pin !== undefined)
    .map((c) => String(c.key));
  return {
    left: columns.slice(0, start).map((c) => String(c.key)),
    right: columns.slice(end).map((c) => String(c.key)),
    refused,
  };
}

/** The columns as the table starts with them: refused pins dropped, and every pinned column frozen and locked. */
export function applyPinRules<T extends Pinnable & { freeze?: boolean; locked?: boolean }>(columns: T[]): T[] {
  const { refused } = resolvePins(columns);
  if (refused.length > 0 && process.env.NODE_ENV !== "production") {
    console.warn(
      `DataTable: pins must run inward from an edge with no gap; ignoring the pin on ${refused.join(", ")}.`,
    );
  }
  return columns.map((c) => {
    if (c.pin === undefined) return c;
    if (refused.includes(String(c.key))) return { ...c, pin: undefined };
    return { ...c, freeze: true, locked: true };
  });
}

/** Keeps the left pins first and the right pins last, whatever order saved preferences hold. */
export function pinnedToEdges<T extends { key: PropertyKey }>(columns: T[], left: string[], right: string[]): T[] {
  if (left.length === 0 && right.length === 0) return columns;
  const byKey = new Map(columns.map((c) => [String(c.key), c]));
  const edge = new Set([...left, ...right]);
  const pick = (keys: string[]) => keys.map((k) => byKey.get(k)).filter((c): c is T => c !== undefined);
  return [...pick(left), ...columns.filter((c) => !edge.has(String(c.key))), ...pick(right)];
}

export interface CellPin {
  side: ColumnPin;
  /** The custom property's name part: the column key, SELECT_PIN or ACTION_PIN. */
  name: string;
}

/** A data column's pin, or null when it isn't pinned (or pins are off). */
export function columnPin(pins: PinLayout, key: string): CellPin | null {
  if (!pins.enabled) return null;
  if (pins.left.includes(key)) return { side: "left", name: key };
  if (pins.right.includes(key)) return { side: "right", name: key };
  return null;
}

/** The selection checkbox goes with the left pins, when there are any. */
export function selectPin(pins: PinLayout): CellPin | null {
  return pins.enabled && pins.left.length > 0 ? { side: "left", name: SELECT_PIN } : null;
}

/** The row-action column is always pinned right, outermost. */
export function actionPin(pins: PinLayout): CellPin | null {
  return pins.enabled ? { side: "right", name: ACTION_PIN } : null;
}

export const pinVar = (name: string) => `--pin-${name.replace(/[^a-zA-Z0-9_-]/g, "_")}`;

/**
 * A pinned cell's props: sticky at its measured offset, above the scrolling cells, on a solid background (the body's,
 * under the row's tint, `--row-tint` from DataTableRow; the header's muted), so what scrolls under it never shows.
 */
export function pinnedCellProps(
  pin: CellPin | null,
  head: boolean,
  style?: React.CSSProperties,
): { className?: string; style?: React.CSSProperties; "data-pin"?: ColumnPin; "data-pin-name"?: string } {
  if (!pin) return { style };
  return {
    "data-pin": pin.side,
    "data-pin-name": pin.name,
    className: head ? "sticky z-3 bg-muted" : "sticky z-3 bg-background",
    style: {
      ...style,
      [pin.side]: `var(${pinVar(pin.name)}, 0px)`,
      ...(head
        ? {}
        : { backgroundImage: "linear-gradient(var(--row-tint, transparent), var(--row-tint, transparent))" }),
    },
  };
}
