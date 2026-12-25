"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/ascendra-ui/shadcn";
import {
  readLayoutMode,
  readSideBarSize,
  setLayoutMode,
  setSideBarSize,
  subscribeLayoutMode,
} from "../layout/layout-mode";
import { useSideBar } from "./side-bar";

const handleClass = cn(
  "absolute inset-y-0 z-10 hidden w-3 outline-none lg:block",
  "after:absolute after:inset-y-3 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:transition-colors after:content-['']",
  "focus-visible:after:bg-primary",
);

/**
 * Put first inside SideBar. On a large screen it turns the sidebar's two edges into switches, remembered per device
 * (see layout-mode.ts). Only the cursor shows, pointing the way a click moves things — no visible button, line or tooltip.
 * - Left edge: page margins — centered ⇄ full width.
 * - Right edge: sidebar size — icons and titles ⇄ icons only (the rail).
 * Hidden below `lg`, where the sidebar is the slide-in menu. Both edges are keyboard-focusable buttons.
 */
export function SideBarLayoutToggle({ className }: { className?: string }) {
  const { edges } = useSideBar();
  const mode = useSyncExternalStore(subscribeLayoutMode, readLayoutMode, () => "centered" as const);
  const size = useSyncExternalStore(subscribeLayoutMode, readSideBarSize, () => "expanded" as const);
  if (!edges) return null;

  const full = mode === "full-width";
  const rail = size === "rail";

  return createPortal(
    <div data-slot="side-bar-layout-toggle" className={cn("contents", className)}>
      <button
        type="button"
        data-slot="side-bar-edge"
        data-edge="left"
        aria-label={full ? "Restore page margins" : "Use full width"}
        onClick={() => setLayoutMode(full ? "centered" : "full-width")}
        className={cn(handleClass, "-left-2.5", full ? "cursor-e-resize" : "cursor-w-resize")}
      />
      <button
        type="button"
        data-slot="side-bar-edge"
        data-edge="right"
        aria-label={rail ? "Expand sidebar" : "Collapse sidebar to icons"}
        aria-expanded={!rail}
        aria-controls="sidebar-root"
        onClick={() => setSideBarSize(rail ? "expanded" : "rail")}
        className={cn(handleClass, "-right-2.5", rail ? "cursor-e-resize" : "cursor-w-resize")}
      />
    </div>,
    edges,
  );
}
