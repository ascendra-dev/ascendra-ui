/**
 * A theme chosen at runtime, one for light mode and one for dark: a preset, then fine-tuning — applied as CSS
 * variables (a <style> element, one rule per mode) and per-mode attributes on <html>, over
 * the defaults in ascendra-ui/styles/theme.css and the project's app/globals.css.
 *
 * Opt-in: nothing reads the saved settings unless the app renders THEME_SETTINGS_SCRIPT (before first paint) or calls
 * applyThemeSettings itself — a project's own globals.css stays in charge otherwise. themeSettingsToCss turns the same
 * settings into the globals.css lines that make them permanent.
 */

export type NeutralsMode = "classic" | "tinted";
export type FocusStyle = "neutral" | "brand";
export type SideBarStyle = "plain" | "branded" | "texture";
export type SideBarTexture = "science" | "chalkboard";

/**
 * The textures a `texture` sidebar can tile, each a seamless image in ascendra-ui/assets/sidebar-textures/ that
 * theme.css names (--sidebar-texture-{id}). Each is used under its free licence with attribution: show `credit`
 * wherever the textures are offered (ThemeBuilder does), or in the app's credits.
 */
export const SIDEBAR_TEXTURES: { id: SideBarTexture; name: string; credit: string }[] = [
  { id: "science", name: "Science", credit: "designed by brgfx - Magnific.com" },
  { id: "chalkboard", name: "Chalkboard", credit: "designed by Olga_spb - Magnific.com" },
];

export type ThemeSettings = {
  /** The preset or saved theme these settings started from — kept while fine-tuning. */
  preset: string;
  primary: string;
  neutrals: NeutralsMode;
  tint: number;
  focus: FocusStyle;
  radius: number;
  sideBar: SideBarStyle;
  /** The texture a `texture` sidebar tiles. */
  sideBarTexture: SideBarTexture;
  fixStatusClash: boolean;
};

export type ThemePreset = {
  id: string;
  name: string;
  description: string;
  settings: ThemeSettings;
};

export type SavedTheme = {
  id: string;
  name: string;
  mode: ThemeMode;
  settings: ThemeSettings;
};

export type ThemeCheck = {
  id: string;
  label: string;
  level: "pass" | "warn" | "fail";
  detail: string;
  ratio?: number;
};

const LIBRARY_PRIMARY = "#6c47ff";
const LIBRARY_TINT = 0.03;
const LIBRARY_RADIUS = 0.625;

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  preset: "classic",
  primary: LIBRARY_PRIMARY,
  neutrals: "classic",
  tint: LIBRARY_TINT,
  focus: "neutral",
  radius: LIBRARY_RADIUS,
  sideBar: "plain",
  sideBarTexture: "science",
  fixStatusClash: true,
};

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "classic",
    name: "Classic",
    description: "The approved theme: violet brand, violet-grey neutrals, plain sidebar.",
    settings: DEFAULT_THEME_SETTINGS,
  },
  {
    id: "tinted",
    name: "Tinted",
    description: "Classic, with every grey a whisper of the brand and the selected items in the brand colour.",
    settings: { ...DEFAULT_THEME_SETTINGS, preset: "tinted", neutrals: "tinted" },
  },
  {
    id: "school-green",
    name: "School green",
    description: "Deep green brand, tinted neutrals, a doodle texture under the sidebar.",
    settings: {
      ...DEFAULT_THEME_SETTINGS,
      preset: "school-green",
      primary: "#016836",
      neutrals: "tinted",
      sideBar: "texture",
      sideBarTexture: "science",
    },
  },
  {
    id: "navy",
    name: "Navy",
    description: "Navy brand, tinted neutrals, a chalkboard texture under the sidebar.",
    settings: {
      ...DEFAULT_THEME_SETTINGS,
      preset: "navy",
      primary: "#1d3a8a",
      neutrals: "tinted",
      sideBar: "texture",
      sideBarTexture: "chalkboard",
    },
  },
  {
    id: "maroon",
    name: "Maroon",
    description: "Maroon brand, tinted neutrals, a doodle texture under the sidebar.",
    settings: {
      ...DEFAULT_THEME_SETTINGS,
      preset: "maroon",
      primary: "#7a1f2b",
      neutrals: "tinted",
      sideBar: "texture",
      sideBarTexture: "science",
    },
  },
];

type Rgb = [number, number, number];
type Oklch = { l: number; c: number; h: number };

function hexToRgb(hex: string): Rgb {
  const n = hex.replace("#", "");
  const full = n.length === 3 ? n.replace(/./g, (ch) => ch + ch) : n.padEnd(6, "0");
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) || 0) as Rgb;
}

const toLinear = (v: number) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const fromLinear = (c: number) => {
  const v = c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055;
  return Math.round(Math.min(1, Math.max(0, v)) * 255);
};

function rgbToOklch([r, g, b]: Rgb): Oklch {
  const [lr, lg, lb] = [toLinear(r), toLinear(g), toLinear(b)];
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const h = (Math.atan2(B, A) * 180) / Math.PI;
  return { l: L, c: Math.hypot(A, B), h: h < 0 ? h + 360 : h };
}

function oklchToRgb({ l: L, c, h }: Oklch): Rgb {
  const A = c * Math.cos((h * Math.PI) / 180);
  const B = c * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [
    fromLinear(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    fromLinear(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    fromLinear(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

function luminance([r, g, b]: Rgb) {
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrast(a: Rgb, b: Rgb) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function blend(fg: Rgb, bg: Rgb, alpha: number): Rgb {
  return fg.map((v, i) => Math.round(v * alpha + bg[i] * (1 - alpha))) as Rgb;
}

const hueGap = (a: number, b: number) => {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
};

const WHITE: Rgb = [255, 255, 255];
const CLASH_DEGREES = 20;

const STATUS = {
  positive: { label: "Success", color: "#15892b" },
  negative: { label: "Danger", color: "#e02e2e" },
  warning: { label: "Warning", color: "#c3540f" },
  info: { label: "Info", color: "#236dd7" },
} as const;

type StatusKey = keyof typeof STATUS;

function isNeutral(primary: Oklch) {
  return primary.c < 0.04;
}

function clashes(primary: Oklch, status: StatusKey) {
  return !isNeutral(primary) && hueGap(primary.h, rgbToOklch(hexToRgb(STATUS[status].color)).h) < CLASH_DEGREES;
}

/** Text on the primary: white when it reads at 4.5:1, else near-black. */
export function primaryForeground(primary: string): string {
  return contrast(hexToRgb(primary), WHITE) >= 4.5 ? "#ffffff" : "#111113";
}

function movedPositiveHue(primary: Oklch): number {
  const base = rgbToOklch(hexToRgb(STATUS.positive.color));
  return Math.round(primary.h >= base.h ? primary.h - 25 : primary.h + 25);
}

function movedPositive(primary: Oklch): string {
  return `oklch(0.55 0.17 ${movedPositiveHue(primary)})`;
}

function vars(s: ThemeSettings): Record<string, string> {
  const primary = rgbToOklch(hexToRgb(s.primary));
  const out: Record<string, string> = {};
  if (s.primary.toLowerCase() !== LIBRARY_PRIMARY) {
    out["--primary"] = s.primary;
    out["--primary-foreground"] = primaryForeground(s.primary);
  }
  if (s.neutrals === "tinted" && s.tint !== LIBRARY_TINT) out["--tint"] = String(s.tint);
  if (s.radius !== LIBRARY_RADIUS) out["--radius"] = `${s.radius}rem`;
  if (s.focus === "brand") {
    out["--focus-halo"] = "color-mix(in oklab, var(--primary) 16%, transparent)";
    out["--focus-edge"] = "color-mix(in oklab, var(--primary) 55%, transparent)";
  }
  if (s.sideBar === "texture" && s.sideBarTexture !== "science") {
    out["--sidebar-texture"] = `var(--sidebar-texture-${s.sideBarTexture})`;
  }
  if (s.fixStatusClash && clashes(primary, "positive")) {
    out["--positive-light"] = movedPositive(primary);
    out["--positive-dark"] = `oklch(0.76 0.2 ${movedPositiveHue(primary)})`;
    out["--chart-3-light"] = "oklch(0.606 0.23 281)";
    out["--chart-3-dark"] = "oklch(0.72 0.26 281)";
  }
  return out;
}

export type ThemeMode = "light" | "dark";
export type ThemeModes = Record<ThemeMode, ThemeSettings>;

const MODES: ThemeMode[] = ["light", "dark"];
// Each mode's rule also covers a nested .dark — a branded or texture SideBar carries one, and theme.css's .dark rule
// would otherwise reset --primary to the library's inside it.
const MODE_SELECTOR: Record<ThemeMode, string> = {
  light: ":root:not(.dark),\n:root:not(.dark) .dark",
  dark: ":root.dark,\n:root.dark .dark",
};

const LEGACY_INLINE_VARS = [
  "--primary",
  "--primary-foreground",
  "--tint",
  "--radius",
  "--focus-halo",
  "--focus-edge",
  "--sidebar-image",
  "--sidebar-image-position",
  "--sidebar-texture",
  "--positive-light",
  "--positive-dark",
  "--chart-3-light",
  "--chart-3-dark",
];

const STYLE_ID = "ascendra-theme-settings";
const ATTRS = ["data-theme-light", "data-theme-dark", "data-side-bar-style-light", "data-side-bar-style-dark"];

type Applied = { css: string; attrs: Record<string, string> };

function block(selector: string, v: Record<string, string>) {
  const lines = Object.entries(v).map(([k, val]) => `  ${k}: ${val};`);
  return lines.length ? `${selector} {\n${lines.join("\n")}\n}` : "";
}

function resolve(modes: ThemeModes): Applied {
  const attrs: Record<string, string> = {};
  const css: string[] = [];
  for (const mode of MODES) {
    const s = modes[mode];
    css.push(block(MODE_SELECTOR[mode], vars(s)));
    if (s.neutrals === "tinted") attrs[`data-theme-${mode}`] = "tinted";
    if (s.sideBar !== "plain") attrs[`data-side-bar-style-${mode}`] = s.sideBar;
  }
  return { css: css.filter(Boolean).join("\n"), attrs };
}

function styleElement(doc: Document) {
  let el = doc.getElementById(STYLE_ID);
  if (!el) {
    el = doc.createElement("style");
    el.id = STYLE_ID;
    doc.head.appendChild(el);
  }
  return el;
}

function applyResolved({ css, attrs }: Applied, root: HTMLElement) {
  for (const name of LEGACY_INLINE_VARS) root.style.removeProperty(name);
  styleElement(root.ownerDocument).textContent = css;
  root.removeAttribute("data-theme");
  root.removeAttribute("data-side-bar-style");
  for (const name of ATTRS) {
    if (attrs[name]) root.setAttribute(name, attrs[name]);
    else root.removeAttribute(name);
  }
}

const STORAGE_KEY = "ascendra:theme-settings";
const CHANGE_EVENT = "ascendra:theme-settings-change";

/**
 * Runs before first paint, so saved settings never flash the default theme. Render it inline in <head> or at the top
 * of the layout — only in an app that lets people choose a theme at runtime.
 */
const APPLY_CACHED = `var p=a&&a.applied;if(!p||typeof p.css!=='string')return;var d=document,r=d.documentElement,s=d.getElementById('${STYLE_ID}');if(!s){s=d.createElement('style');s.id='${STYLE_ID}';d.head.appendChild(s)}s.textContent=p.css;r.removeAttribute('data-theme');for(var k in p.attrs)r.setAttribute(k,p.attrs[k])`;

export const THEME_SETTINGS_SCRIPT = `(function(){try{var a=JSON.parse(localStorage.getItem('${STORAGE_KEY}')||'null');${APPLY_CACHED}}catch(e){}})()`;

const bothModes = (s: ThemeSettings): ThemeModes => ({ light: s, dark: s });

/** Takes away a theme applied at runtime, so the app's own CSS shows again. */
export function clearAppliedTheme(root: HTMLElement = document.documentElement): void {
  root.ownerDocument.getElementById(STYLE_ID)?.remove();
  for (const name of ATTRS) root.removeAttribute(name);
}

/** The mode on screen: dark when <html> has the .dark class next-themes sets. */
export function currentThemeMode(): ThemeMode {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

/** Applies settings without saving them — one ThemeSettings for both modes, or one for each. */
export function applyThemeSettings(s: ThemeSettings | ThemeModes, root: HTMLElement = document.documentElement): void {
  applyResolved(resolve("light" in s ? s : bothModes(s)), root);
}

const TEXTURE_IDS = new Set<string>(SIDEBAR_TEXTURES.map((t) => t.id));

/**
 * Stored settings with the library's defaults filled in. A theme saved before textures replaced the photo sidebar
 * (`sideBar: 'photo'`, `sideBarImage`) becomes the default texture; an unknown texture becomes the default too.
 */
const withDefaults = (s: Partial<ThemeSettings> | undefined): ThemeSettings => {
  const {
    sideBarImage: _image,
    sideBarImagePosition: _position,
    ...rest
  } = (s ?? {}) as Partial<ThemeSettings> & {
    sideBarImage?: unknown;
    sideBarImagePosition?: unknown;
  };
  const out = { ...DEFAULT_THEME_SETTINGS, ...rest };
  if ((out.sideBar as string) === "photo") out.sideBar = "texture";
  if (!TEXTURE_IDS.has(out.sideBarTexture)) out.sideBarTexture = DEFAULT_THEME_SETTINGS.sideBarTexture;
  return out;
};

/** The saved settings for each mode, a mode never chosen with the library defaults; null when nothing is saved. */
function parseSavedModes(raw: string | null): ThemeModes | null {
  try {
    const saved = JSON.parse(raw ?? "null");
    if (saved?.light || saved?.dark) return { light: withDefaults(saved.light), dark: withDefaults(saved.dark) };
    if (saved?.settings) return bothModes(withDefaults(saved.settings));
  } catch {
    // corrupt
  }
  return null;
}

function parseModes(raw: string | null): ThemeModes {
  return parseSavedModes(raw) ?? bothModes(DEFAULT_THEME_SETTINGS);
}

/** The part of Web Storage a theme store uses — localStorage, or anything with the same three methods. */
export type ThemeStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const NO_STORAGE: ThemeStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };

function deviceStorage(): ThemeStorage {
  try {
    return typeof localStorage === "undefined" ? NO_STORAGE : localStorage;
  } catch {
    return NO_STORAGE;
  }
}

function readKey(key: string, storage: ThemeStorage = deviceStorage()): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function notifyChange() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(CHANGE_EVENT));
}

function storeModes(modes: ThemeModes | null, key: string, storage: ThemeStorage) {
  try {
    if (modes) storage.setItem(key, JSON.stringify({ ...modes, applied: resolve(modes) }));
    else storage.removeItem(key);
  } catch {
    // storage blocked — the theme still applies until the page reloads
  }
}

export function readThemeModes(): ThemeModes {
  return parseModes(readKey(STORAGE_KEY));
}

export function readThemeSettings(mode: ThemeMode = currentThemeMode()): ThemeSettings {
  return readThemeModes()[mode];
}

function writeModes(modes: ThemeModes) {
  applyResolved(resolve(modes), document.documentElement);
  const isDefault = MODES.every((m) => sameThemeSettings(modes[m], DEFAULT_THEME_SETTINGS));
  storeModes(isDefault ? null : modes, STORAGE_KEY, deviceStorage());
  notifyChange();
}

/** Saves and applies these settings for one mode (the one on screen unless named); the other mode keeps its own. */
export function saveThemeSettings(s: ThemeSettings, mode: ThemeMode = currentThemeMode()): void {
  writeModes({ ...readThemeModes(), [mode]: s });
}

/** Back to the library defaults — for one mode, or both when none is named. */
export function clearThemeSettings(mode?: ThemeMode): void {
  writeModes(mode ? { ...readThemeModes(), [mode]: DEFAULT_THEME_SETTINGS } : bothModes(DEFAULT_THEME_SETTINGS));
}

/** Whether two settings look the same — which preset or saved theme they started from aside. */
export function sameThemeSettings(a: ThemeSettings, b: ThemeSettings): boolean {
  return (Object.keys(a) as (keyof ThemeSettings)[]).every((k) => k === "preset" || a[k] === b[k]);
}

const SAVED_KEY = "ascendra:saved-themes";

function parseSavedThemes(raw: string | null): SavedTheme[] {
  try {
    const saved = JSON.parse(raw ?? "[]");
    return Array.isArray(saved)
      ? saved.map((t: SavedTheme) => ({
          ...t,
          mode: t.mode === "dark" ? "dark" : "light",
          settings: { ...withDefaults(t.settings), preset: t.id },
        }))
      : [];
  } catch {
    return [];
  }
}

function readAllSavedThemes(key: string = SAVED_KEY, storage: ThemeStorage = deviceStorage()): SavedTheme[] {
  return parseSavedThemes(readKey(key, storage));
}

/** Themes saved on this device for one mode — light themes in light mode, dark themes in dark. */
export function readSavedThemes(mode: ThemeMode = currentThemeMode()): SavedTheme[] {
  return readAllSavedThemes().filter((t) => t.mode === mode);
}

function writeSavedThemes(themes: SavedTheme[], key: string = SAVED_KEY, storage: ThemeStorage = deviceStorage()) {
  try {
    storage.setItem(key, JSON.stringify(themes));
  } catch {
    // storage blocked
  }
  notifyChange();
}

function namedTheme(name: string, s: ThemeSettings, mode: ThemeMode): SavedTheme {
  const id = `saved-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  return { id, name: name.trim(), mode, settings: { ...s, preset: id } };
}

/** Keeps these settings under a name for one mode, on this device; returns the saved theme, now that mode's theme. */
export function saveNamedTheme(name: string, s: ThemeSettings, mode: ThemeMode = currentThemeMode()): SavedTheme {
  const theme = namedTheme(name, s, mode);
  writeSavedThemes([...readAllSavedThemes(), theme]);
  saveThemeSettings(theme.settings, mode);
  return theme;
}

export function removeSavedTheme(id: string): void {
  writeSavedThemes(readAllSavedThemes().filter((t) => t.id !== id));
}

/**
 * Where one theme and its saved themes are kept. localThemeStore keeps them on this device; a project that keeps them
 * elsewhere, such as its API, writes its own. A store only keeps: applying a theme is applyThemeSettings.
 */
export type ThemeStore = {
  /** The theme chosen, both modes; null when none is, so the theme underneath shows. */
  load(): Promise<ThemeModes | null>;
  /** Keeps both modes' settings; null clears the choice. */
  save(modes: ThemeModes | null): Promise<void>;
  /** The saved themes, both modes'. */
  listSaved(): Promise<SavedTheme[]>;
  /** Keeps settings under a name for one mode and returns the saved theme; doesn't choose it. */
  saveNamed(name: string, settings: ThemeSettings, mode: ThemeMode): Promise<SavedTheme>;
  removeSaved(id: string): Promise<void>;
};

/**
 * A ThemeStore on this device. With a scope, such as a signed-in person's id, each scope keeps its own theme and saved
 * themes, so several people on one device keep theirs; without one, the keys the Theme Builder has always used.
 */
export function localThemeStore(scope?: string, storage: ThemeStorage = deviceStorage()): ThemeStore {
  const themeKey = scope ? `${STORAGE_KEY}:${scope}` : STORAGE_KEY;
  const savedKey = scope ? `${SAVED_KEY}:${scope}` : SAVED_KEY;
  return {
    async load() {
      return parseSavedModes(readKey(themeKey, storage));
    },
    async save(modes) {
      storeModes(modes, themeKey, storage);
      notifyChange();
    },
    async listSaved() {
      return readAllSavedThemes(savedKey, storage);
    },
    async saveNamed(name, settings, mode) {
      const theme = namedTheme(name, settings, mode);
      writeSavedThemes([...readAllSavedThemes(savedKey, storage), theme], savedKey, storage);
      return theme;
    },
    async removeSaved(id) {
      writeSavedThemes(
        readAllSavedThemes(savedKey, storage).filter((t) => t.id !== id),
        savedKey,
        storage,
      );
    },
  };
}

/** Calls onChange when settings are saved and when the mode switches (the .dark class on <html> changes). */
export function subscribeThemeSettings(onChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onChange);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", ...ATTRS] });
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    observer.disconnect();
  };
}

export type ThemeState = { mode: ThemeMode; modes: ThemeModes; saved: SavedTheme[] };

/**
 * A string that changes whenever the saved settings, the saved themes or the mode on screen do — the getSnapshot of
 * useSyncExternalStore(subscribeThemeSettings, themeSettingsSnapshot). parseThemeSnapshot turns it into ThemeState.
 */
export function themeSettingsSnapshot(): string {
  return JSON.stringify([currentThemeMode(), readKey(STORAGE_KEY), readKey(SAVED_KEY)]);
}

/** The mode on screen, both modes' settings and that mode's saved themes — from a themeSettingsSnapshot string. */
export function parseThemeSnapshot(snapshot: string): ThemeState {
  const [mode, settings, saved] = JSON.parse(snapshot) as [ThemeMode, string | null, string | null];
  return { mode, modes: parseModes(settings), saved: parseSavedThemes(saved).filter((t) => t.mode === mode) };
}

/** The sidebar style a runtime theme asked for in the mode on screen, or null — SideBar follows it when it has no variant prop. */
export function readSideBarStyle(): SideBarStyle | null {
  const style = document.documentElement.getAttribute(`data-side-bar-style-${currentThemeMode()}`);
  return style === "branded" || style === "texture" ? style : null;
}

/** The app/globals.css lines, the <html> attributes and the SideBar prop that make these settings permanent. */
export function themeSettingsToCss(input: ThemeSettings | ThemeModes): string {
  const modes = "light" in input ? input : bothModes(input);
  const { light, dark } = modes;
  const same = sameThemeSettings(light, dark);
  const css = same
    ? block(":root,\n.dark", vars(light))
    : MODES.map((m) => block(MODE_SELECTOR[m], vars(modes[m])))
        .filter(Boolean)
        .join("\n\n");
  const notes: string[] = [];
  if (light.neutrals === "tinted" && dark.neutrals === "tinted") notes.push('<html data-theme="tinted">');
  else for (const m of MODES) if (modes[m].neutrals === "tinted") notes.push(`<html data-theme-${m}="tinted">`);
  if (light.sideBar === dark.sideBar) {
    if (light.sideBar !== "plain") notes.push(`<SideBar variant="${light.sideBar}">`);
  } else
    for (const m of MODES)
      if (modes[m].sideBar !== "plain")
        notes.push(`<html data-side-bar-style-${m}="${modes[m].sideBar}">  (SideBar without a variant prop)`);
  const body = css || "/* no overrides: the library defaults */";
  return notes.length ? `${body}\n\n/* in app/layout.tsx:\n   ${notes.join("\n   ")} */` : body;
}

function sidebarStops(primary: Oklch): Rgb[] {
  return [
    oklchToRgb({ l: 0.38, c: primary.c * 0.95, h: primary.h }),
    oklchToRgb({ l: 0.22, c: primary.c * 0.62, h: primary.h + 8 }),
  ];
}

const grade = (ratio: number, min: number): ThemeCheck["level"] =>
  ratio >= min ? "pass" : ratio >= min - 0.5 ? "warn" : "fail";

const DARK_STATUS: Record<StatusKey, string> = {
  positive: "#31c854",
  negative: "#f73d3d",
  warning: "#fd7224",
  info: "#307ff6",
};

/** Readability (WCAG contrast) and brand-versus-status checks for these settings in one mode. */
export function checkThemeSettings(s: ThemeSettings, mode: ThemeMode = "light"): ThemeCheck[] {
  const rgb = hexToRgb(s.primary);
  const primary = rgbToOklch(rgb);
  const tinted = s.neutrals === "tinted";
  const dark = mode === "dark";
  const page: Rgb = dark
    ? tinted
      ? oklchToRgb({ l: 0.2238, c: primary.c * s.tint * 2, h: primary.h })
      : [27, 27, 31]
    : tinted
      ? oklchToRgb({ l: 0.9854, c: primary.c * s.tint, h: primary.h })
      : [250, 250, 251];
  const pageName = dark ? "the dark page" : "the muted bars";
  const checks: ThemeCheck[] = [];
  const add = (id: string, label: string, a: Rgb, b: Rgb, min = 4.5) => {
    const ratio = contrast(a, b);
    checks.push({ id, label, ratio, level: grade(ratio, min), detail: `${ratio.toFixed(2)}:1 — needs ${min}:1` });
  };

  add("button-text", "Button text on the primary", hexToRgb(primaryForeground(s.primary)), rgb);
  if (dark) {
    const primaryText = oklchToRgb({ l: Math.max(primary.l + 0.07, 0.66), c: primary.c, h: primary.h });
    add("link-text", "Primary as text (links, ghost buttons) on the dark page", primaryText, page);
  } else {
    add("link-text", "Primary as text (links, ghost buttons) on white", rgb, WHITE);
    add("link-muted", "Primary as text on the muted bars", rgb, page);
  }
  if (s.sideBar !== "plain") {
    const [top, bottom] = sidebarStops(primary);
    const ratio = Math.min(contrast(blend(WHITE, top, 0.7), top), contrast(blend(WHITE, bottom, 0.7), bottom));
    checks.push({
      id: "sidebar-text",
      label: "Sidebar muted text on the brand colour",
      ratio,
      level: grade(ratio, 4.5),
      detail: `${ratio.toFixed(2)}:1 at its weakest — needs 4.5:1${s.sideBar === "texture" ? " (before the texture)" : ""}`,
    });
  }

  for (const key of Object.keys(STATUS) as StatusKey[]) {
    const moved = key === "positive" && s.fixStatusClash && clashes(primary, "positive");
    const movedValue = dark ? `oklch(0.76 0.2 ${movedPositiveHue(primary)})` : movedPositive(primary);
    const color = moved ? parseOklch(movedValue) : hexToRgb(dark ? DARK_STATUS[key] : STATUS[key].color);
    add(`${key}-text`, `${STATUS[key].label} text on ${pageName}`, color, page);
    if (clashes(primary, key)) {
      checks.push({
        id: `${key}-clash`,
        label: `${STATUS[key].label} looks like the brand`,
        level: moved ? "pass" : "warn",
        detail: moved
          ? `moved to ${movedValue}, away from the brand's hue`
          : `the brand's hue is within ${CLASH_DEGREES}° of ${STATUS[key].label.toLowerCase()}'s — set --${key} to another hue of the same lightness`,
      });
    }
  }
  return checks;
}
function parseOklch(value: string): Rgb {
  const [l, c, h] = value
    .replace(/[^\d.\s]/g, " ")
    .trim()
    .split(/\s+/)
    .map(Number);
  return oklchToRgb({ l, c, h });
}

/** A tenant's theme and a user's own theme, each a whole theme or none. */
export type ThemeLayers = { tenant?: ThemeModes | null; user?: ThemeModes | null };

/** Who the cached theme belongs to on this device: the person signed in last, and their tenant. */
export type ThemeCacheOwner = { userId: string; tenantId?: string };

/** The theme to show: the user's own, else the tenant's, else null for the app's own CSS. */
export function resolveTheme({ tenant, user }: ThemeLayers): ThemeModes | null {
  return user ?? tenant ?? null;
}

const CACHE_OWNER_KEY = "ascendra:theme:last";
const cacheKey = (where: "user" | "tenant", id: string) => `ascendra:theme:${where}:${id}`;

function writeCache(key: string, modes: ThemeModes | null, storage: ThemeStorage) {
  try {
    storage.setItem(key, JSON.stringify(modes ? { ...modes, applied: resolve(modes) } : { none: true }));
  } catch {
    // storage blocked
  }
}

function readOwner(storage: ThemeStorage): ThemeCacheOwner | null {
  try {
    const owner = JSON.parse(readKey(CACHE_OWNER_KEY, storage) ?? "null");
    return typeof owner?.userId === "string" ? owner : null;
  } catch {
    return null;
  }
}

/** Names who signs in on this device, so the pre-paint script picks their cached theme before the app knows more. */
export function setThemeCacheOwner(owner: ThemeCacheOwner, storage: ThemeStorage = deviceStorage()): void {
  try {
    storage.setItem(CACHE_OWNER_KEY, JSON.stringify(owner));
  } catch {
    // storage blocked
  }
}

/**
 * Keeps on this device what the theme layers resolve to for this person, and the tenant's theme for the sign-in page,
 * and makes them the device's last owner. Other people's cached themes stay as they are.
 */
export function cacheTheme(owner: ThemeCacheOwner, layers: ThemeLayers, storage: ThemeStorage = deviceStorage()): void {
  writeCache(cacheKey("user", owner.userId), resolveTheme(layers), storage);
  if (owner.tenantId) writeCache(cacheKey("tenant", owner.tenantId), layers.tenant ?? null, storage);
  setThemeCacheOwner(owner, storage);
}

/**
 * The cached theme of the device's last owner — 'user' for the app, 'tenant' for the sign-in page: null when it is the
 * app's own CSS, undefined when nothing is cached.
 */
export function readCachedTheme(
  where: "user" | "tenant",
  storage: ThemeStorage = deviceStorage(),
): ThemeModes | null | undefined {
  const owner = readOwner(storage);
  const id = owner && (where === "user" ? owner.userId : owner.tenantId);
  if (!id) return undefined;
  const raw = readKey(cacheKey(where, id), storage);
  if (raw === null) return undefined;
  try {
    return JSON.parse(raw).none ? null : parseSavedModes(raw);
  } catch {
    return undefined;
  }
}

/** Whether this device has a cached theme for its last owner, so the app can paint at once instead of waiting. */
export function hasCachedTheme(storage: ThemeStorage = deviceStorage()): boolean {
  return readCachedTheme("user", storage) !== undefined;
}

/**
 * Runs before first paint and applies the cached theme of the device's last owner: 'user' in the app's pages, 'tenant'
 * on the sign-in pages. Render it inline at the top of that part's layout. With nothing cached, the app's own CSS shows.
 */
export function cachedThemeScript(where: "user" | "tenant"): string {
  const field = where === "user" ? "userId" : "tenantId";
  return `(function(){try{var o=JSON.parse(localStorage.getItem('${CACHE_OWNER_KEY}')||'null');var id=o&&o.${field};if(!id)return;var a=JSON.parse(localStorage.getItem('ascendra:theme:${where}:'+id)||'null');${APPLY_CACHED}}catch(e){}})()`;
}

/** A check a theme fails in one of its modes. */
export type ThemeProblem = { mode: ThemeMode; check: ThemeCheck };

/**
 * The checks a theme fails, in either mode: text below the readable minimum. A theme with any is not to be kept.
 * Borderline contrast and a status colour that looks like the brand are warnings, not problems.
 */
export function themeProblems(modes: ThemeModes): ThemeProblem[] {
  return MODES.flatMap((mode) =>
    checkThemeSettings(modes[mode], mode)
      .filter((check) => check.level === "fail")
      .map((check) => ({ mode, check })),
  );
}
