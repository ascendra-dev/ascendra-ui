'use client';

import { createContext, useCallback, useContext, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/ascendra-ui/shadcn';
import { useOverlayScrollbars } from '@/ascendra-ui/hooks/use-overlay-scrollbars';
import { readSideBarStyle, subscribeThemeSettings } from '../theme/theme-settings';
import { readSideBarSize, subscribeLayoutMode } from '../layout/layout-mode';

type SideBarContextValue = {
  persistent: boolean;
  /** Every SideBarMenuItem's path — so an item knows whether a more specific one also matches the page. */
  paths?: string[];
  /** A SideBarMenuItem registers its path while mounted; returns the unregister. */
  registerPath?: (path: string) => () => void;
  /** Docked and collapsed to icons — titles move to tooltips, menus to flyouts. */
  railed?: boolean;
  /** Where SideBarLayoutToggle puts its edge handles: the aside itself, outside the scrolling viewport. */
  edges?: HTMLElement | null;
};

const SideBarContext = createContext<SideBarContextValue>({ persistent: false });

/**
 * Whether `pathname` is `path` or a page inside it (`/access/people/ann` is inside `/access/people`). A path with a
 * `#fragment` is an anchor on a page, never a route of its own — it doesn't match.
 */
export function pathMatches(pathname: string, path: string) {
  if (path.includes('#')) return false;
  const base = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return base === '/' ? pathname === '/' : pathname === base || pathname.startsWith(`${base}/`);
}

const LARGE_SCREEN = '(min-width: 64rem)';

function subscribeRailed(onChange: () => void) {
  const unsubscribe = subscribeLayoutMode(onChange);
  const media = window.matchMedia(LARGE_SCREEN);
  media.addEventListener('change', onChange);
  return () => {
    unsubscribe();
    media.removeEventListener('change', onChange);
  };
}

const readRailed = () => readSideBarSize() === 'rail' && window.matchMedia(LARGE_SCREEN).matches;

const sideBarVariants = cva(
  [
    'group/side-bar bg-background fixed top-0 left-0 z-150 h-screen w-80 shrink-0 -translate-x-full transform transition-transform duration-300 group-data-[sidebar=open]:translate-x-0',
    // Docked on a large screen; collapsed to an icon rail when <html data-sidebar-size="rail">.
    'lg:relative lg:z-90 lg:block lg:h-auto lg:w-62 lg:translate-x-0 lg:transition-[width] lg:duration-200',
    'lg:in-data-[sidebar-size=rail]:w-14',
  ],
  {
    variants: {
      variant: {
        plain: '',
        // Colour and texture come from theme.css; docked, the sidebar floats as a card at least a screen tall.
        branded: '',
        texture: '',
      },
    },
    compoundVariants: [
      {
        variant: ['branded', 'texture'],
        className: [
          'dark',
          'lg:self-start lg:rounded-2xl lg:min-h-(--side-bar-min-height) lg:in-data-[sidebar-size=rail]:w-16',
          'lg:shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_var(--umbra-12),0_12px_28px_-14px_var(--sidebar-glow)]',
        ],
      },
    ],
    defaultVariants: { variant: 'plain' },
  }
);

export function useSideBar() {
  return useContext(SideBarContext);
}

export function SideBar({
  persistent = false,
  variant,
  className,
  children,
  ...props
}: React.ComponentProps<'aside'> & { persistent?: boolean } & VariantProps<typeof sideBarVariants>) {
  const themed = useSyncExternalStore(subscribeThemeSettings, readSideBarStyle, () => null);
  const look = variant ?? themed ?? 'plain';
  const hostRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  // Only the slide-in menu ever overflows; docked, the viewport grows with its content.
  useOverlayScrollbars(hostRef, viewportRef, { y: 'scroll' });

  const [paths, setPaths] = useState<string[]>([]);
  const registerPath = useCallback((path: string) => {
    setPaths((prev) => [...prev, path]);
    return () =>
      setPaths((prev) => {
        const i = prev.indexOf(path);
        return i < 0 ? prev : [...prev.slice(0, i), ...prev.slice(i + 1)];
      });
  }, []);
  const railed = useSyncExternalStore(subscribeRailed, readRailed, () => false);
  const [edges, setEdges] = useState<HTMLDivElement | null>(null);
  const value = useMemo(
    () => ({ persistent, paths, registerPath, railed, edges }),
    [persistent, paths, registerPath, railed, edges]
  );

  return (
    <SideBarContext.Provider value={value}>
      <aside
        data-slot="side-bar"
        id="sidebar-root"
        data-variant={look}
        className={cn(sideBarVariants({ variant: look }), className)}
        {...props}
      >
        <div ref={setEdges} data-slot="side-bar-edges" className="contents" />
        {/* The aside keeps its own positioning; the scrollbars attach to this wrapper. */}
        <div ref={hostRef} className="h-full">
          <div
            ref={viewportRef}
            data-slot="side-bar-viewport"
            // hides the native scrollbar until useOverlayScrollbars takes over
            data-overlayscrollbars-initialize=""
            className="h-full overflow-x-hidden overflow-y-auto lg:overflow-y-hidden"
          >
            {/* Padding lives here: the library resets the viewport's own. */}
            <div
              className={cn(
                'p-6',
                look !== 'plain' ? 'lg:p-3 rail:p-2' : 'lg:p-0'
              )}
            >
              {children}
            </div>
          </div>
        </div>
      </aside>
    </SideBarContext.Provider>
  );
}
