"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/ascendra-ui/shadcn";
import { usePathname } from "next/navigation";
import { useSideBar } from "./side-bar";

type SideBarMenuContextValue = {
  /** The header's title — the flyout repeats it above the menu's items. */
  title: React.ReactNode;
  setTitle: (title: React.ReactNode) => void;
  /** The header button — the flyout opens beside it. */
  anchor: HTMLElement | null;
  setAnchor: (el: HTMLElement | null) => void;
  /** In the rail: whether the flyout is open, and how it opens and closes. */
  flyoutOpen: boolean;
  openFlyout: () => void;
  closeFlyout: (delay?: number) => void;
};

const SideBarMenuContext = createContext<SideBarMenuContextValue | null>(null);

export function useSideBarMenu() {
  return useContext(SideBarMenuContext);
}

export const FLYOUT_CLOSE_DELAY = 160;

export function SideBarMenu({
  basePath,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { basePath: string }) {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const { persistent, railed } = useSideBar();
  const [title, setTitle] = useState<React.ReactNode>(null);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  // Open on the page it was opened on: following one of its links closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const flyoutOpen = railed === true && openOn === pathname;
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openFlyout = useCallback(() => {
    clearTimeout(closeTimer.current);
    setOpenOn(pathname);
  }, [pathname]);
  const closeFlyout = useCallback((delay = 0) => {
    clearTimeout(closeTimer.current);
    if (delay) closeTimer.current = setTimeout(() => setOpenOn(null), delay);
    else setOpenOn(null);
  }, []);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const context = useMemo(
    () => ({ title, setTitle, anchor, setAnchor, flyoutOpen, openFlyout, closeFlyout }),
    [title, anchor, flyoutOpen, openFlyout, closeFlyout],
  );

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const hasActive = pathname.startsWith(basePath);

    if (hasActive) {
      menu.setAttribute("data-open", "true");
      menu.setAttribute("data-locked", "true");
    } else {
      menu.removeAttribute("data-locked");
      if (!persistent) {
        menu.setAttribute("data-open", "false");
      }
    }

    const syncInert = () => {
      const isOpen = menu.getAttribute("data-open") === "true";
      const items = menu.querySelectorAll<HTMLElement>("[data-active]");

      items.forEach((item) => {
        if (isOpen) {
          item.removeAttribute("inert");
        } else {
          item.setAttribute("inert", "");
        }
      });
    };

    syncInert();

    const observer = new MutationObserver(syncInert);
    observer.observe(menu, {
      attributes: true,
      attributeFilter: ["data-open"],
    });

    return () => observer.disconnect();
  }, [pathname, basePath, persistent]);

  return (
    <SideBarMenuContext.Provider value={context}>
      <div
        data-slot="side-bar-menu"
        ref={menuRef}
        data-open="false"
        data-flyout={flyoutOpen ? "open" : undefined}
        className={cn("group flex flex-col p-0.5", className)}
        onMouseEnter={railed ? openFlyout : undefined}
        onMouseLeave={railed ? () => closeFlyout(FLYOUT_CLOSE_DELAY) : undefined}
        {...props}
      >
        {children}
      </div>
    </SideBarMenuContext.Provider>
  );
}
