"use client";

import { useEffect, useMemo, useState } from "react";
import {
  applyThemeSettings,
  clearAppliedTheme,
  DEFAULT_THEME_SETTINGS,
  localThemeStore,
  resolveTheme,
  SegmentControl,
  ThemeBuilder,
  themeSettingsToCss,
  type ThemeModes,
} from "@/ascendra-ui";
import { CodeBlock } from "@/components/code-block";
import { SectionHeader } from "@/components/section-header";

const VARIABLES: { name: string; where: string; what: string }[] = [
  {
    name: "--primary",
    where: "globals.css",
    what: "The brand colour. Buttons, links, focus, checked controls, chart-1 and chart-8 and — when tinted — every grey follow it.",
  },
  {
    name: "--primary-foreground",
    where: "globals.css",
    what: "Text on the primary. Pick white or near-black, whichever reads at 4.5:1.",
  },
  {
    name: 'data-theme="tinted"',
    where: "<html>",
    what: "Neutrals: none = Classic (the approved violet-greys); tinted = every grey takes the brand's hue.",
  },
  {
    name: 'data-theme-light / data-theme-dark="tinted"',
    where: "<html>",
    what: "Tinted neutrals in one mode only — e.g. tinted in light, classic greys in dark.",
  },
  {
    name: ":root:not(.dark) / :root.dark",
    where: "globals.css",
    what: "Give light and dark their own brand colour, tint or corners: put the overrides under these instead of :root.",
  },
  {
    name: "--tint",
    where: "globals.css",
    what: "Tinted only: the greys' share of the primary's chroma. 0 = plain grey, 0.03 = whisper (default), 0.06 = light.",
  },
  {
    name: "--radius",
    where: "globals.css",
    what: "Corner radius of the base size; every rounded-* step is derived from it. Default 0.625rem.",
  },
  {
    name: 'variant="branded" | "texture"',
    where: "<SideBar>",
    what: "A brand-coloured floating sidebar; texture tiles a doodle texture under the colour.",
  },
  {
    name: "--sidebar-texture",
    where: "globals.css",
    what: "Texture variant: var(--sidebar-texture-science) (default) or -chalkboard, the library's seamless tiles. Credits: SIDEBAR_TEXTURES.",
  },
  { name: "--sidebar-texture-size", where: "globals.css", what: "Texture variant: one tile's size. Default 260px." },
  {
    name: "--focus-halo / --focus-edge",
    where: "globals.css",
    what: "A field's glow and edge while focused by pointer. Neutral by default; set them from the primary for a brand focus.",
  },
  {
    name: "--active-indicator",
    where: "globals.css",
    what: "The underline of the active nav link and tab. Classic: black; tinted: the primary.",
  },
  {
    name: "--nav-line",
    where: "globals.css",
    what: "The line under the Nav bar. Classic: the border; tinted: the border with a touch of primary.",
  },
  {
    name: "--active-text",
    where: "globals.css",
    what: "Text of the selected tab and nav link. Classic: the foreground; tinted: the primary.",
  },
  {
    name: "--menu-active-bg / -fg / -line",
    where: "globals.css",
    what: "The selected sidebar item's wash, text and line. Classic: grey; tinted: the primary. A branded or texture sidebar keeps them white.",
  },
  {
    name: "--row-hover",
    where: "globals.css",
    what: "A hovered table, data-table or list row. Classic: grey; tinted: a light wash of the brand, scaled by --tint.",
  },
  {
    name: "--border",
    where: "globals.css",
    what: "Row lines, separators, dividers and card edges. Tinted: 3.5× the tint, so thin lines read as tinted.",
  },
  {
    name: "--positive / --negative / --info",
    where: "globals.css",
    what: "Success, danger and info — text and fills. Move one to another hue (same lightness) when it looks like the brand.",
  },
  {
    name: "--warning / --warning-text",
    where: "globals.css",
    what: "Warning fills (bright orange) and warning text (darker, 4.5:1 on white).",
  },
  {
    name: "--chart-1 … --chart-8",
    where: "globals.css",
    what: "The chart palette. chart-1 and chart-8 follow the primary; move chart-3 (emerald) for a green brand.",
  },
];

const LIBRARY_DEFAULT: ThemeModes = { light: DEFAULT_THEME_SETTINGS, dark: DEFAULT_THEME_SETTINGS };

const SCOPES = [
  { value: "shared", label: "Shared theme" },
  { value: "person-a", label: "Person A" },
  { value: "person-b", label: "Person B" },
];

export default function ThemeBuilderPage() {
  const shared = useMemo(() => localThemeStore(), []);
  const [scope, setScope] = useState("shared");
  const store = useMemo(() => (scope === "shared" ? shared : localThemeStore(scope)), [scope, shared]);
  const [sharedModes, setSharedModes] = useState<ThemeModes | null>(null);
  const [modes, setModes] = useState<ThemeModes>(LIBRARY_DEFAULT);

  useEffect(() => {
    let live = true;
    Promise.all([shared.load(), scope === "shared" ? null : store.load()]).then(([sharedTheme, own]) => {
      if (!live) return;
      setSharedModes(sharedTheme);
      const shown = resolveTheme({ tenant: sharedTheme, user: own });
      if (shown) applyThemeSettings(shown);
      else clearAppliedTheme();
    });
    return () => {
      live = false;
    };
  }, [scope, shared, store]);
  const css = useMemo(() => themeSettingsToCss(modes), [modes]);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="mb-3 text-3xl font-semibold tracking-tight text-foreground">Theme Builder</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          The library&apos;s <code className="rounded bg-muted px-1 font-mono text-xs">ThemeBuilder</code>, kept on this
          device. The header, nav and sidebar around this page are the live preview. Copy the CSS at the bottom into a
          project&apos;s <code className="rounded bg-muted px-1 font-mono text-xs">app/globals.css</code> to make a
          theme its default.
        </p>
      </div>

      <section className="space-y-3 rounded-xl bg-muted p-4">
        <div className="flex flex-wrap items-center gap-3">
          <SegmentControl segments={SCOPES} value={scope} onValueChange={setScope} aria-label="Whose theme" />
        </div>
        <p className="max-w-2xl text-xs text-muted-foreground">
          How a project layers themes. The shared theme stands for an organisation&apos;s, such as a school&apos;s;
          Person A and Person B each keep their own on top of it, and with none of their own they see the shared one.
          Here all three are kept on this device, each under its own key (
          <code className="font-mono">localThemeStore(&apos;person-a&apos;)</code>); a project keeps them in its API.
        </p>
      </section>

      <ThemeBuilder
        key={scope}
        store={store}
        base={scope === "shared" ? null : sharedModes}
        baseLabel={scope === "shared" ? "the library default" : "the shared theme"}
        onChange={setModes}
        onSaved={(kept) => {
          if (scope === "shared") setSharedModes(kept);
        }}
      />

      <section className="space-y-4">
        <SectionHeader>CSS for app/globals.css</SectionHeader>
        <CodeBlock code={css} lang="css" />
      </section>

      <section className="space-y-4">
        <SectionHeader>Every option</SectionHeader>
        <p className="text-xs text-muted-foreground">
          What a project can set. Everything else comes from{" "}
          <code className="rounded bg-muted px-1 font-mono text-xs">ascendra-ui/styles/theme.css</code>, which{" "}
          <code className="rounded bg-muted px-1 font-mono text-xs">ascendra-ui:update</code> replaces.
        </p>
        <div className="overflow-x-auto rounded-xl ring-1 ring-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-2 font-medium">Variable or prop</th>
                <th className="px-4 py-2 font-medium">Set in</th>
                <th className="px-4 py-2 font-medium">What it does</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {VARIABLES.map((v) => (
                <tr key={v.name}>
                  <td className="px-4 py-2 align-top font-mono text-xs whitespace-nowrap text-foreground">{v.name}</td>
                  <td className="px-4 py-2 align-top text-xs whitespace-nowrap text-muted-foreground">{v.where}</td>
                  <td className="px-4 py-2 align-top text-xs text-muted-foreground">{v.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
