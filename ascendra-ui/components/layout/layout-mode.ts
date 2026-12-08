/**
 * How the page lays out on a large screen, chosen per device (localStorage — not per user). Two settings, each
 * switched from an edge of the sidebar (SideBarLayoutToggle):
 *
 * Layout mode — the page's margins (the sidebar's left edge):
 * - 'centered'   — the default: content capped at the app container's max width, margins either side.
 * - 'full-width' — the content uses the whole width.
 * Applied as `data-layout` on <html> ('centered' = no attribute), read through Tailwind's `in-data-[layout=…]`.
 *
 * Sidebar size — the sidebar's width (its right edge):
 * - 'expanded' — the default: icons and titles.
 * - 'rail'     — icons only; titles show in tooltips and menus open as flyouts.
 * Applied as `data-sidebar-size` on <html> ('expanded' = no attribute), read through the `rail:` variant
 * (theme.css).
 *
 * Below `lg` neither applies — the small-screen layout is full width with the slide-in menu.
 */
export type LayoutMode = 'centered' | 'full-width';
export type SideBarSize = 'expanded' | 'rail';

export const LAYOUT_MODES: LayoutMode[] = ['centered', 'full-width'];

const LAYOUT_KEY = 'ascendra:layout-mode';
const SIZE_KEY = 'ascendra:side-bar-size';
const CHANGE_EVENT = 'ascendra:layout-mode-change';

/**
 * Runs before first paint (PageLayout renders it inline), so a saved mode never flashes the default layout first.
 * <html> carries suppressHydrationWarning already (next-themes needs it too). A device that saved the old 'menu'
 * mode gets its nearest equivalent: full width with the rail.
 */
export const LAYOUT_MODE_SCRIPT = `(function(){try{var r=document.documentElement,m=localStorage.getItem('${LAYOUT_KEY}'),s=localStorage.getItem('${SIZE_KEY}');if(m==='menu'){m='full-width';s='rail'}if(m==='full-width')r.setAttribute('data-layout',m);if(s==='rail')r.setAttribute('data-sidebar-size','rail')}catch(e){}})()`;

function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // storage blocked — the setting still applies until the page reloads
  }
}

export function readLayoutMode(): LayoutMode {
  return document.documentElement.getAttribute('data-layout') === 'full-width' ? 'full-width' : 'centered';
}

export function setLayoutMode(mode: LayoutMode): void {
  if (mode === 'centered') document.documentElement.removeAttribute('data-layout');
  else document.documentElement.setAttribute('data-layout', mode);
  store(LAYOUT_KEY, mode);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function readSideBarSize(): SideBarSize {
  return document.documentElement.getAttribute('data-sidebar-size') === 'rail' ? 'rail' : 'expanded';
}

export function setSideBarSize(size: SideBarSize): void {
  if (size === 'expanded') document.documentElement.removeAttribute('data-sidebar-size');
  else document.documentElement.setAttribute('data-sidebar-size', size);
  store(SIZE_KEY, size);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeLayoutMode(onChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}
