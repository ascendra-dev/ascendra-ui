"use client";

import React, { createContext, useContext, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/ascendra-ui/shadcn";
import { useSideBar } from "./side-bar";
import { FLYOUT_CLOSE_DELAY, useSideBarMenu } from "./side-bar-menu";

const FlyoutContext = createContext(false);

/** Whether this is inside a rail flyout — its items show their titles, with no tooltip. */
export function useInSideBarFlyout() {
  return useContext(FlyoutContext);
}

function Items({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mt-0 p-0.5">
      <div className="bg-border pointer-events-none absolute top-0 bottom-0 left-5 w-px" />
      <div className="flex flex-col gap-0.5">{children}</div>
    </div>
  );
}

function Flyout({ className, children }: { className?: string; children: React.ReactNode }) {
  const menu = useSideBarMenu();
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);
  const open = menu?.flyoutOpen === true;
  const anchor = menu?.anchor;
  const closeFlyout = menu?.closeFlyout;

  useLayoutEffect(() => {
    if (!open || !anchor || !ref.current) return;
    const place = () => {
      const header = anchor.getBoundingClientRect();
      const bar = anchor.closest('[data-slot="side-bar"]')?.getBoundingClientRect() ?? header;
      const height = ref.current?.offsetHeight ?? 0;
      setPosition({
        top: Math.max(8, Math.min(header.top - 6, window.innerHeight - height - 8)),
        left: bar.right + 8,
      });
    };
    const frame = requestAnimationFrame(place);
    if (anchor === document.activeElement && anchor.matches(":focus-visible")) {
      ref.current.querySelector<HTMLElement>("a[href]")?.focus();
    }
    const closeOutside = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!ref.current?.contains(target) && !anchor.contains(target)) closeFlyout?.();
    };
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open, anchor, closeFlyout]);

  if (!menu) return null;

  return createPortal(
    <FlyoutContext.Provider value={true}>
      <div
        ref={ref}
        data-slot="side-bar-menu-flyout"
        data-state={open ? "open" : "closed"}
        hidden={!open}
        style={position ? { top: position.top, left: position.left } : { visibility: "hidden" }}
        onMouseEnter={menu.openFlyout}
        onMouseLeave={() => menu.closeFlyout(FLYOUT_CLOSE_DELAY)}
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          menu.closeFlyout();
          anchor?.focus();
        }}
        className={cn(
          "bg-popover text-popover-foreground fixed z-200 max-h-[calc(100svh-1rem)] w-56 overflow-y-auto rounded-xl p-1.5 text-sm",
          "shadow-[0_0_0_1px_var(--umbra-8),0_4px_6px_-2px_var(--umbra-8),0_12px_24px_-6px_var(--umbra-12)]",
          "dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_12px_24px_-6px_rgba(0,0,0,0.5)]",
          "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-left-1",
          className,
        )}
      >
        <div data-slot="side-bar-menu-flyout-title" className="text-foreground px-3 pt-1.5 pb-1 font-medium">
          {menu.title}
        </div>
        <Items>{children}</Items>
      </div>
    </FlyoutContext.Provider>,
    document.body,
  );
}

export function SideBarMenuContent({ className, children, ...props }: React.ComponentProps<"div">) {
  const { railed } = useSideBar();
  if (railed) return <Flyout className={className}>{children}</Flyout>;

  return (
    <div
      data-slot="side-bar-menu-content"
      className={cn(
        "max-h-0 overflow-hidden p-[0.5px] opacity-0 transition-all duration-500 ease-in-out group-data-[open=true]:max-h-200 group-data-[open=true]:opacity-100",
        "rail:hidden",
        className,
      )}
      {...props}
    >
      <Items>{children}</Items>
    </div>
  );
}
