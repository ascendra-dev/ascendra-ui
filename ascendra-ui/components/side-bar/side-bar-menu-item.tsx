'use client';

import React, { useLayoutEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/ascendra-ui/shadcn';
import { usePathname } from 'next/navigation';
import { pathMatches, useSideBar } from './side-bar';
import { useInSideBarFlyout } from './side-bar-menu-content';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

type IconType = React.ComponentType<{ className?: string }>;

type Props = Omit<React.ComponentProps<typeof Link>, 'href'> & {
  path: string;
  icon?: IconType;
  alternate?: 'default' | 'stand-alone';
  children: React.ReactNode;
};

export function SideBarMenuItem({
  path,
  alternate = 'default',
  className,
  children,
  icon: Icon,
  ...props
}: Props) {
  const pathname = usePathname();
  const { paths, registerPath, railed } = useSideBar();
  const inFlyout = useInSideBarFlyout();
  useLayoutEffect(() => registerPath?.(path), [registerPath, path]);
  // Active on its own page and every page inside it — unless a more specific item in the same sidebar matches too
  // (Overview at /access stays unlit on /access/people/ann; People lights up).
  const isActive =
    pathMatches(pathname, path) && !(paths ?? []).some((p) => p.length > path.length && pathMatches(pathname, p));

  // A link in the slide-in menu (a small screen) closes it, so the page it opens isn't left
  // under the menu and its overlay. Docked, the attribute changes nothing.
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    document.getElementById('app-layout')?.setAttribute('data-sidebar', 'closed');
    props.onClick?.(e);
  };

  const link = (
    <Link
      data-slot="side-bar-menu-item"
      href={path}
      data-active={isActive ? 'true' : 'false'}
      className={cn(
        'group relative flex h-8 w-full items-center rounded-md px-3 text-sm transition-colors',
        'text-muted-foreground data-[active=false]:hover:bg-foreground/4 data-[active=false]:hover:text-foreground',
        'data-[active=true]:bg-(--menu-active-bg) data-[active=true]:text-(--menu-active-fg)',
        'focus-visible:outline-primary focus-visible:outline-2',
        'rail:justify-center rail:px-0',
        className
      )}
      onClick={handleClick}
      {...props}
    >
      {/* Active Left Indicator */}
      {alternate === 'default' && (
        <span className="bg-(--menu-active-line) rail:hidden absolute top-2 bottom-2 left-4.5 w-px opacity-0 transition-opacity duration-200 group-data-[active=true]:opacity-100" />
      )}

      <div className={cn('rail:w-auto flex w-full items-center gap-3', !Icon && 'rail:pl-0 pl-6')}>
        {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
        {!Icon && typeof children === 'string' && (
          <span aria-hidden className="rail:inline hidden text-xs font-semibold uppercase">
            {children.trim().charAt(0)}
          </span>
        )}
        <span className="rail:sr-only capitalize">{children}</span>
      </div>
    </Link>
  );

  if (!railed || inFlyout) return link;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={10}>
        {children}
      </TooltipContent>
    </Tooltip>
  );
}
