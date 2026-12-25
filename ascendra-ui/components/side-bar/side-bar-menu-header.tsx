"use client";

import React, { useLayoutEffect } from "react";
import { LuChevronDown } from "react-icons/lu";
import { cn } from "@/ascendra-ui/shadcn";
import { useSideBar } from "./side-bar";
import { useSideBarMenu } from "./side-bar-menu";

type IconType = React.ComponentType<{ className?: string }>;

type Props = React.ComponentProps<"button"> & {
  icon: IconType;
  children: React.ReactNode;
};

export function SideBarMenuHeader({ className, children, icon: Icon, onClick, onKeyDown, ...props }: Props) {
  const { railed } = useSideBar();
  const menu = useSideBarMenu();
  const setTitle = menu?.setTitle;
  useLayoutEffect(() => setTitle?.(children), [setTitle, children]);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (railed && menu) {
      menu.openFlyout();
      return;
    }

    const el = e.currentTarget.closest("[data-open]");
    if (!el) return;

    if (el.querySelector('[data-active="true"]')) {
      el.setAttribute("data-open", "true");
      el.setAttribute("data-locked", "true");
      return;
    }

    el.removeAttribute("data-locked");
    el.setAttribute("data-open", el.getAttribute("data-open") === "true" ? "false" : "true");
  };

  return (
    <button
      data-slot="side-bar-menu-header"
      ref={menu?.setAnchor}
      type="button"
      aria-expanded={railed ? menu?.flyoutOpen === true : undefined}
      onClick={handleToggle}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.key === "Escape" && menu?.flyoutOpen) menu.closeFlyout();
      }}
      className={cn(
        "group/btn hover:bg-foreground/4 focus-visible:outline-primary flex h-8 w-full cursor-pointer items-center justify-between rounded-md px-3 transition-colors group-data-[locked=true]:cursor-default group-data-[locked=true]:hover:bg-transparent focus-visible:outline-2",
        "rail:cursor-pointer rail:justify-center rail:px-0 rail:group-data-[flyout=open]:bg-foreground/4",
        "rail:group-data-[locked=true]:bg-(--menu-active-bg) rail:group-data-[locked=true]:hover:bg-(--menu-active-bg) rail:group-data-[locked=true]:text-(--menu-active-fg)",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-3">
        <Icon className="text-muted-foreground group-hover/btn:text-foreground group-data-[locked=true]:text-foreground rail:group-data-[locked=true]:text-(--menu-active-fg) rail:group-data-[flyout=open]:text-foreground h-3.5 w-3.5 transition-colors" />
        <span className="text-muted-foreground group-hover/btn:text-foreground group-data-[locked=true]:text-foreground rail:sr-only transition-colors">
          {children}
        </span>
      </div>
      <LuChevronDown className="text-muted-foreground group-hover/btn:text-foreground rail:hidden h-3.5 w-3.5 transition-transform duration-300 group-data-[locked=true]:opacity-0 group-data-[open=true]:rotate-180" />
    </button>
  );
}
