"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { LuCopy, LuMoon, LuRotateCcw, LuSun, LuX } from "react-icons/lu";
import {
  Button,
  Card,
  CardHeader,
  CardHeaderSubtitle,
  CardHeaderTitle,
  CardPanel,
  Checkbox,
  checkThemeSettings,
  clearThemeSettings,
  ColorPicker,
  DEFAULT_THEME_SETTINGS,
  Input,
  KpiLabel,
  KpiTile,
  KpiTrend,
  KpiValue,
  ProgressBar,
  RadioGroup,
  RadioGroupItem,
  parseThemeSnapshot,
  removeSavedTheme,
  sameThemeSettings,
  saveNamedTheme,
  saveThemeSettings,
  SegmentControl,
  SimpleAlert,
  SimpleBadge,
  StatusDot,
  subscribeThemeSettings,
  themeSettingsSnapshot,
  Switch,
  THEME_PRESETS,
  themeSettingsToCss,
  type ThemeCheck,
  type ThemeMode,
  type ThemeState,
  type ThemeSettings,
} from "@/ascendra-ui";
import { cn } from "@/ascendra-ui/shadcn";
import { CodeBlock } from "@/components/code-block";
import { SectionHeader } from "@/components/section-header";

const TINTS = [
  { value: "0.015", label: "Faint" },
  { value: "0.03", label: "Whisper" },
  { value: "0.06", label: "Light" },
  { value: "0.1", label: "Strong" },
] as const;

const RADII = [
  { value: "0.375", label: "Tight" },
  { value: "0.625", label: "Default" },
  { value: "0.875", label: "Round" },
] as const;

const PHOTO_POSITIONS = [
  { value: "25% bottom", label: "Left" },
  { value: "center bottom", label: "Centre" },
  { value: "75% bottom", label: "Right" },
] as const;

const BRAND_COLOURS = ["#6c47ff", "#016836", "#1d3a8a", "#7a1f2b", "#0f766e", "#b45309", "#334155"];

const VARIABLES: { name: string; where: string; what: string }[] = [
  { name: "--primary", where: "globals.css", what: "The brand colour. Buttons, links, focus, checked controls, chart-1 and chart-8 and — when tinted — every grey follow it." },
  { name: "--primary-foreground", where: "globals.css", what: "Text on the primary. Pick white or near-black, whichever reads at 4.5:1." },
  { name: 'data-theme="tinted"', where: "<html>", what: "Neutrals: none = Classic (the approved violet-greys); tinted = every grey takes the brand's hue." },
  { name: 'data-theme-light / data-theme-dark="tinted"', where: "<html>", what: "Tinted neutrals in one mode only — e.g. tinted in light, classic greys in dark." },
  { name: ":root:not(.dark) / :root.dark", where: "globals.css", what: "Give light and dark their own brand colour, tint or corners: put the overrides under these instead of :root." },
  { name: "--tint", where: "globals.css", what: "Tinted only: the greys' share of the primary's chroma. 0 = plain grey, 0.03 = whisper (default), 0.06 = light." },
  { name: "--radius", where: "globals.css", what: "Corner radius of the base size; every rounded-* step is derived from it. Default 0.625rem." },
  { name: 'variant="branded" | "photo"', where: "<SideBar>", what: "A brand-coloured floating sidebar; photo lays --sidebar-image under the colour." },
  { name: "--sidebar-image", where: "globals.css", what: 'Photo variant: url("/sidebar.jpg"). A portrait photo, 1000×1500 or so; a scene fills it better than a cut-out.' },
  { name: "--sidebar-image-position", where: "globals.css", what: "Photo variant: which part of the photo shows — it sits at the sidebar's bottom, e.g. 25% bottom. Default center bottom." },
  { name: "--focus-halo / --focus-edge", where: "globals.css", what: "A field's glow and edge while focused by pointer. Neutral by default; set them from the primary for a brand focus." },
  { name: "--active-indicator", where: "globals.css", what: "The underline of the active nav link and tab. Classic: black; tinted: the primary." },
  { name: "--nav-line", where: "globals.css", what: "The line under the Nav bar. Classic: the border; tinted: the border with a touch of primary." },
  { name: "--active-text", where: "globals.css", what: "Text of the selected tab and nav link. Classic: the foreground; tinted: the primary." },
  { name: "--menu-active-bg / -fg / -line", where: "globals.css", what: "The selected sidebar item's wash, text and line. Classic: grey; tinted: the primary. A branded or photo sidebar keeps them white." },
  { name: "--row-hover", where: "globals.css", what: "A hovered table, data-table or list row. Classic: grey; tinted: a light wash of the brand, scaled by --tint." },
  { name: "--border", where: "globals.css", what: "Row lines, separators, dividers and card edges. Tinted: 3.5× the tint, so thin lines read as tinted." },
  { name: "--positive / --negative / --info", where: "globals.css", what: "Success, danger and info — text and fills. Move one to another hue (same lightness) when it looks like the brand." },
  { name: "--warning / --warning-text", where: "globals.css", what: "Warning fills (bright orange) and warning text (darker, 4.5:1 on white)." },
  { name: "--chart-1 … --chart-8", where: "globals.css", what: "The chart palette. chart-1 and chart-8 follow the primary; move chart-3 (emerald) for a green brand." },
];

function Row({ label, hint, children, disabled }: { label: string; hint?: string; children: React.ReactNode; disabled?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6", disabled && "opacity-50")}>
      <div className="min-w-0">
        <div className="text-sm font-medium text-foreground">{label}</div>
        {hint && <div className="text-xs text-muted-foreground">{hint}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function PresetSwatch({ settings }: { settings: ThemeSettings }) {
  const p = settings.primary;
  const side =
    settings.sideBar === "plain"
      ? "var(--muted)"
      : `linear-gradient(165deg, oklch(from ${p} 0.38 calc(c * 0.95) h), oklch(from ${p} 0.22 calc(c * 0.62) h))`;
  const grey =
    settings.neutrals === "tinted"
      ? `oklch(from ${p} 0.9437 calc(c * ${settings.tint * 3}) h)`
      : "var(--color-gray-200)";
  return (
    <div className="flex h-16 overflow-hidden rounded-md ring-1 ring-(--umbra-8)">
      <div className="w-1/4" style={{ background: side }} />
      <div className="flex flex-1 flex-col gap-1.5 bg-white p-2">
        <div className="h-2 w-3/4 rounded-full" style={{ background: grey }} />
        <div className="h-2 w-1/2 rounded-full" style={{ background: grey }} />
        <div className="mt-auto h-3 w-10 rounded-sm" style={{ background: p }} />
      </div>
    </div>
  );
}

function ThemeCards({
  themes,
  current,
  customized,
  onChoose,
  onRemove,
}: {
  themes: { id: string; name: string; description?: string; settings: ThemeSettings }[];
  current: string;
  customized: boolean;
  onChoose: (settings: ThemeSettings) => void;
  onRemove?: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {themes.map((theme) => {
        const active = theme.id === current;
        return (
          <div
            key={theme.id}
            className={cn(
              "relative flex flex-col gap-3 rounded-xl bg-muted p-3 ring-1 ring-transparent transition",
              "has-[[data-choose]:hover]:ring-(--umbra-12)",
              active && "ring-2 ring-primary has-[[data-choose]:hover]:ring-primary"
            )}
          >
            <button
              type="button"
              data-choose=""
              aria-pressed={active}
              onClick={() => {
                if (!active) onChoose(theme.settings);
              }}
              className={cn("flex flex-col gap-3 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary", active ? "cursor-default" : "cursor-pointer")}
            >
              <PresetSwatch settings={theme.settings} />
              <div>
                <div className="text-sm font-medium text-foreground">{theme.name}</div>
                {theme.description && <div className="text-xs text-muted-foreground">{theme.description}</div>}
              </div>
            </button>
            {onRemove && !active && (
              <button
                type="button"
                aria-label={`Remove ${theme.name}`}
                onClick={() => onRemove(theme.id)}
                className="absolute top-1.5 right-1.5 rounded-sm bg-background/85 p-1 text-muted-foreground hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
              >
                <LuX className="size-3.5" />
              </button>
            )}
            {onRemove && active && (
              <p data-slot="theme-card-in-use" className="text-primary-text -mt-1 text-[0.6875rem] leading-tight">
                In use — choose another theme to remove it
              </p>
            )}
            {active && customized && (
              <div className="flex items-center justify-between gap-2">
                <SimpleBadge variant="warning">Customized</SimpleBadge>
                <Button size="xs" variant="ghost" onClick={() => onChoose(theme.settings)}>
                  <LuRotateCcw /> Reset
                </Button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const LEVEL_BADGE: Record<ThemeCheck["level"], { variant: "positive" | "warning" | "red"; text: string }> = {
  pass: { variant: "positive", text: "Pass" },
  warn: { variant: "warning", text: "Borderline" },
  fail: { variant: "red", text: "Fails" },
};

const MODE_SEGMENTS = [
  { value: "light", label: <span className="inline-flex items-center gap-1.5"><LuSun /> Light mode</span> },
  { value: "dark", label: <span className="inline-flex items-center gap-1.5"><LuMoon /> Dark mode</span> },
];

const SERVER_STATE: ThemeState = {
  mode: "light",
  modes: { light: DEFAULT_THEME_SETTINGS, dark: DEFAULT_THEME_SETTINGS },
  saved: [],
};

export default function ThemeBuilderPage() {
  const snapshot = useSyncExternalStore(subscribeThemeSettings, themeSettingsSnapshot, () => "");
  const { mode, modes, saved } = useMemo(() => (snapshot ? parseThemeSnapshot(snapshot) : SERVER_STATE), [snapshot]);
  const other: ThemeMode = mode === "dark" ? "light" : "dark";
  const settings = modes[mode];
  const otherSettings = modes[other];
  const { setTheme } = useTheme();
  const [name, setName] = useState("");

  const choose = (next: ThemeSettings) => saveThemeSettings(next, mode);
  const update = (patch: Partial<ThemeSettings>) => choose({ ...settings, ...patch });
  const reset = () => clearThemeSettings(mode);
  const copyToOther = () => saveThemeSettings(settings, other);

  const saveAs = () => {
    if (!name.trim()) return;
    saveNamedTheme(name, settings, mode);
    setName("");
  };

  const themes = [...THEME_PRESETS, ...saved];
  const base = themes.find((t) => t.id === settings.preset);
  const customized = !base || !sameThemeSettings(base.settings, settings);
  const checks = useMemo(() => checkThemeSettings(settings, mode), [settings, mode]);
  const css = useMemo(() => themeSettingsToCss(modes), [modes]);
  const tinted = settings.neutrals === "tinted";
  const modeName = mode === "dark" ? "dark" : "light";
  const otherName = mode === "dark" ? "light" : "dark";
  const sameAsOther = sameThemeSettings(settings, otherSettings);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="mb-3 text-3xl font-semibold tracking-tight text-foreground">Theme Builder</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Start from a preset, then fine-tune. Every change applies to this whole showcase at once — the header, nav and
          sidebar around this page are the live preview — and is remembered on this device. Copy the CSS at the bottom
          into a project&apos;s <code className="rounded bg-muted px-1 font-mono text-xs">app/globals.css</code> to make
          it permanent.
        </p>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Light and dark mode each keep their own theme — say tinted greys in light and classic greys in dark. You&apos;re
          editing the mode on screen; switch below or with the toggle in the header.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <SegmentControl
            segments={MODE_SEGMENTS}
            value={mode}
            onValueChange={(v) => setTheme(v)}
            aria-label="Mode to edit"
          />
          <Button variant="ghost" size="sm" onClick={copyToOther} disabled={sameAsOther}>
            <LuCopy /> {sameAsOther ? `Same as ${otherName} mode` : `Use for ${otherName} mode too`}
          </Button>
        </div>
      </div>

      <section className="space-y-4">
        <SectionHeader>1 · Preset</SectionHeader>
        <ThemeCards
          themes={THEME_PRESETS}
          current={settings.preset}
          customized={customized}
          onChoose={choose}
        />
      </section>

      <section className="space-y-4">
        <SectionHeader>Your {modeName} themes</SectionHeader>
        {saved.length > 0 ? (
          <ThemeCards themes={saved} current={settings.preset} customized={customized} onChoose={choose} onRemove={removeSavedTheme} />
        ) : (
          <p className="text-xs text-muted-foreground">
            You haven&apos;t saved a {modeName} theme yet. Fine-tune a preset below, give it a name and save it —
            it&apos;s kept on this device and shows here whenever {modeName} mode is on.
          </p>
        )}
        <form
          className="flex flex-wrap items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            saveAs();
          }}
        >
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={customized ? "Name this theme" : "Fine-tune a theme to save it"}
            disabled={!customized}
            className="w-64"
            aria-label="Theme name"
          />
          <Button type="submit" size="sm" disabled={!customized || !name.trim()}>
            Save theme
          </Button>
        </form>
      </section>

      <section className="space-y-4">
        <SectionHeader>2 · Fine-tune</SectionHeader>
        <Card>
          <CardHeader>
            <CardHeaderTitle>Settings</CardHeaderTitle>
            <CardHeaderSubtitle>For {modeName} mode — {otherName} mode keeps its own</CardHeaderSubtitle>
          </CardHeader>
          <CardPanel>
            <div className="divide-y divide-border px-4">
              <Row label="Brand colour" hint={settings.primary}>
                <ColorPicker value={settings.primary} onChange={(primary) => update({ primary })} presets={BRAND_COLOURS} />
              </Row>
              <Row label="Neutrals" hint="Classic keeps the approved greys; tinted derives every grey from the brand">
                <SegmentControl
                  size="sm"
                  segments={[
                    { value: "classic", label: "Classic" },
                    { value: "tinted", label: "Tinted" },
                  ]}
                  value={settings.neutrals}
                  onValueChange={(v) => update({ neutrals: v as ThemeSettings["neutrals"] })}
                />
              </Row>
              <Row label="Tint strength" hint="How much of the brand the greys carry" disabled={!tinted}>
                <SegmentControl
                  size="sm"
                  disabled={!tinted}
                  segments={TINTS}
                  value={String(settings.tint)}
                  onValueChange={(v) => update({ tint: Number(v) })}
                />
              </Row>
              <Row label="Focus" hint="A focused field's glow and edge — neutral by default">
                <SegmentControl
                  size="sm"
                  segments={[
                    { value: "neutral", label: "Neutral" },
                    { value: "brand", label: "Brand" },
                  ]}
                  value={settings.focus}
                  onValueChange={(v) => update({ focus: v as ThemeSettings["focus"] })}
                />
              </Row>
              <Row label="Corners" hint={`--radius: ${settings.radius}rem`}>
                <SegmentControl size="sm" segments={RADII} value={String(settings.radius)} onValueChange={(v) => update({ radius: Number(v) })} />
              </Row>
              <Row label="Sidebar" hint="Docked, branded and photo float as a card">
                <SegmentControl
                  size="sm"
                  segments={[
                    { value: "plain", label: "Plain" },
                    { value: "branded", label: "Branded" },
                    { value: "photo", label: "Photo" },
                  ]}
                  value={settings.sideBar}
                  onValueChange={(v) =>
                    update({
                      sideBar: v as ThemeSettings["sideBar"],
                      sideBarImage: v === "photo" && !settings.sideBarImage ? "/showcase/sidebar-school.jpg" : settings.sideBarImage,
                    })
                  }
                />
              </Row>
              {settings.sideBar === "photo" && (
                <>
                  <Row label="Photo" hint="A path in public/ or a full URL">
                    <Input
                      value={settings.sideBarImage}
                      onChange={(e) => update({ sideBarImage: e.target.value })}
                      placeholder="/sidebar.jpg"
                      className="w-64"
                    />
                  </Row>
                  <Row label="Photo framing" hint="Which part of the photo the narrow sidebar shows">
                    <SegmentControl
                      size="sm"
                      segments={PHOTO_POSITIONS}
                      value={settings.sideBarImagePosition}
                      onValueChange={(v) => update({ sideBarImagePosition: v })}
                    />
                  </Row>
                </>
              )}
              <Row label="Keep status colours apart from the brand" hint="Moves success to another hue when the brand is green">
                <Switch checked={settings.fixStatusClash} onCheckedChange={(fixStatusClash) => update({ fixStatusClash })} />
              </Row>
            </div>
          </CardPanel>
        </Card>
        <div className="flex justify-end">
          <Button variant="secondary" size="sm" onClick={reset}>
            Reset {modeName} mode to Classic
          </Button>
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeader>3 · Preview</SectionHeader>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardHeaderTitle>Controls</CardHeaderTitle>
              <CardHeaderSubtitle>Click into the field to see the focus</CardHeaderSubtitle>
            </CardHeader>
            <CardPanel>
              <div className="flex flex-col gap-4 p-4">
                <div className="flex flex-wrap gap-2">
                  <Button size="sm">Save</Button>
                  <Button size="sm" variant="secondary">Cancel</Button>
                  <Button size="sm" variant="destructive">Delete</Button>
                  <Button size="sm" variant="ghost">More</Button>
                  <Button size="sm" variant="link">Details</Button>
                </div>
                <Input placeholder="Student name" full />
                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <label className="flex items-center gap-2">
                    <Checkbox defaultChecked /> Notify payer
                  </label>
                  <RadioGroup defaultValue="term" className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <RadioGroupItem value="term" /> Term
                    </label>
                    <label className="flex items-center gap-2">
                      <RadioGroupItem value="year" /> Year
                    </label>
                  </RadioGroup>
                  <label className="flex items-center gap-2">
                    <Switch defaultChecked /> Auto-remind
                  </label>
                </div>
                <SegmentControl
                  size="sm"
                  segments={[
                    { value: "day", label: "Today" },
                    { value: "week", label: "This week" },
                    { value: "term", label: "This term" },
                  ]}
                  defaultValue="week"
                />
              </div>
            </CardPanel>
          </Card>

          <Card>
            <CardHeader>
              <CardHeaderTitle>Status</CardHeaderTitle>
              <CardHeaderSubtitle>Success, warning, danger and info against the brand</CardHeaderSubtitle>
            </CardHeader>
            <CardPanel>
              <div className="flex flex-col gap-4 p-4">
                <div className="flex flex-wrap gap-2">
                  <SimpleBadge>Brand</SimpleBadge>
                  <SimpleBadge variant="positive">Paid</SimpleBadge>
                  <SimpleBadge variant="warning">Due soon</SimpleBadge>
                  <SimpleBadge variant="red">Overdue</SimpleBadge>
                  <SimpleBadge variant="info">Waived</SimpleBadge>
                  <SimpleBadge variant="secondary">Draft</SimpleBadge>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5"><StatusDot variant="primary" /> Brand</span>
                  <span className="flex items-center gap-1.5"><StatusDot variant="positive" /> Online</span>
                  <span className="flex items-center gap-1.5"><StatusDot variant="warning" /> Syncing</span>
                  <span className="flex items-center gap-1.5"><StatusDot variant="red" /> Offline</span>
                </div>
                <SimpleAlert variant="success">Payment of Rs 42,000 received.</SimpleAlert>
                <SimpleAlert variant="warning">3 payers have fees due this week.</SimpleAlert>
                <div className="grid grid-cols-2 gap-4">
                  <KpiTile className="p-0">
                    <KpiLabel>Collected</KpiLabel>
                    <KpiValue size="xl">Rs 11.2M</KpiValue>
                    <KpiTrend direction="up">+8%</KpiTrend>
                  </KpiTile>
                  <KpiTile className="p-0">
                    <KpiLabel>Overdue</KpiLabel>
                    <KpiValue size="xl">Rs 1.9M</KpiValue>
                    <KpiTrend direction="down">-3%</KpiTrend>
                  </KpiTile>
                </div>
                <div className="flex flex-col gap-2">
                  <ProgressBar value={76} />
                  <ProgressBar value={100} color="success" />
                </div>
              </div>
            </CardPanel>
          </Card>
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeader>4 · Checks</SectionHeader>
        <p className="text-xs text-muted-foreground">
          Text contrast against the WCAG 4.5:1 minimum for normal text, and whether a status colour can be mistaken for the
          brand — for {modeName} mode, against its own page colours.
        </p>
        <div className="divide-y divide-border rounded-xl bg-muted px-4">
          {checks.map((check) => (
            <div key={check.id} className="flex items-center justify-between gap-4 py-2.5">
              <div className="min-w-0">
                <div className="text-sm text-foreground">{check.label}</div>
                <div className="text-xs text-muted-foreground">{check.detail}</div>
              </div>
              <SimpleBadge variant={LEVEL_BADGE[check.level].variant}>{LEVEL_BADGE[check.level].text}</SimpleBadge>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeader>5 · CSS for app/globals.css</SectionHeader>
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
