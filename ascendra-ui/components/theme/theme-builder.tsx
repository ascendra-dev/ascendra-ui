"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { LuCopy, LuMoon, LuRotateCcw, LuSun, LuX } from "react-icons/lu";
import { Bar, BarChart, CartesianGrid, Cell, XAxis } from "recharts";
import { ChartContainer, cn, type ChartConfig } from "@/ascendra-ui/shadcn";
import { Button } from "@/ascendra-ui/components/ui/button";
import { Card } from "@/ascendra-ui/components/card/card";
import { CardHeader } from "@/ascendra-ui/components/card/card-header";
import { CardHeaderSubtitle } from "@/ascendra-ui/components/card/card-header-subtitle";
import { CardHeaderTitle } from "@/ascendra-ui/components/card/card-header-title";
import { CardPanel } from "@/ascendra-ui/components/card/card-panel";
import { Checkbox } from "@/ascendra-ui/components/ui/checkbox";
import { ColorPicker } from "@/ascendra-ui/components/ui/color-picker";
import { Input } from "@/ascendra-ui/components/ui/input";
import { KpiLabel, KpiTile, KpiTrend, KpiValue } from "@/ascendra-ui/components/common-ui/kpi-tile";
import { ProgressBar } from "@/ascendra-ui/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/ascendra-ui/components/ui/radio-group";
import { SegmentControl } from "@/ascendra-ui/components/ui/segment-control";
import { SimpleAlert } from "@/ascendra-ui/components/common-ui/simple-alert";
import { SimpleBadge } from "@/ascendra-ui/components/common-ui/simple-badge";
import { StatusDot } from "@/ascendra-ui/components/common-ui/status-dot";
import { Switch } from "@/ascendra-ui/components/ui/switch";
import { Field, FieldError, FieldLabel } from "@/ascendra-ui/components/ui/field";
import { DataTableProvider } from "@/ascendra-ui/providers/data-table/data-table.provider";
import type { ColumnDef } from "@/ascendra-ui/providers/data-table/data-table.types";
import { DataTableBar } from "@/ascendra-ui/components/data-table/data-table-bar";
import { DataTableBarContent } from "@/ascendra-ui/components/data-table/data-table-bar-content";
import { DataTableSearchInput } from "@/ascendra-ui/components/data-table/data-table-search-input";
import { DataTableWrapper } from "@/ascendra-ui/components/data-table/data-table-wrapper";
import { DataTable } from "@/ascendra-ui/components/data-table/data-table";
import { DataTableHeader } from "@/ascendra-ui/components/data-table/data-table-header";
import { DataTableHeaderRow } from "@/ascendra-ui/components/data-table/data-table-header-row";
import { DataTableHead } from "@/ascendra-ui/components/data-table/data-table-head";
import { DataTableBody } from "@/ascendra-ui/components/data-table/data-table-body";
import { DataTableRow } from "@/ascendra-ui/components/data-table/data-table-row";
import { DataTableCell } from "@/ascendra-ui/components/data-table/data-table-cell";
import { DataTableFoot } from "@/ascendra-ui/components/data-table/data-table-foot";
import { DataTableHighlight } from "@/ascendra-ui/components/data-table/data-table-highlight";
import { Tabs } from "@/ascendra-ui/components/tabs/tabs";
import { TabContent } from "@/ascendra-ui/components/tabs/tab-content";
import { TabList } from "@/ascendra-ui/components/tabs/tab-list";
import { TabTrigger } from "@/ascendra-ui/components/tabs/tab-trigger";
import { UnsavedChangesBar } from "@/ascendra-ui/components/common-ui/unsaved-changes-bar";
import {
  applyThemeSettings,
  checkThemeSettings,
  clearAppliedTheme,
  currentThemeMode,
  DEFAULT_THEME_SETTINGS,
  sameThemeSettings,
  SIDEBAR_TEXTURES,
  subscribeThemeSettings,
  THEME_PRESETS,
  themeProblems,
  type SavedTheme,
  type ThemeCheck,
  type ThemeMode,
  type ThemeModes,
  type ThemePreset,
  type ThemeSettings,
  type ThemeStore,
} from "./theme-settings";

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

const BRAND_COLOURS = ["#6c47ff", "#016836", "#1d3a8a", "#7a1f2b", "#0f766e", "#b45309", "#334155"];

const LEVEL_BADGE: Record<ThemeCheck["level"], { variant: "positive" | "warning" | "red"; text: string }> = {
  pass: { variant: "positive", text: "Pass" },
  warn: { variant: "warning", text: "Borderline" },
  fail: { variant: "red", text: "Fails" },
};

const MODE_SEGMENTS = [
  {
    value: "light",
    label: (
      <span className="inline-flex items-center gap-1.5">
        <LuSun /> Light mode
      </span>
    ),
  },
  {
    value: "dark",
    label: (
      <span className="inline-flex items-center gap-1.5">
        <LuMoon /> Dark mode
      </span>
    ),
  },
];

const LIBRARY_DEFAULT: ThemeModes = { light: DEFAULT_THEME_SETTINGS, dark: DEFAULT_THEME_SETTINGS };

export type ThemeBuilderProps = {
  /** Where the theme and its saved themes are kept. */
  store: ThemeStore;
  /** The theme underneath this one, shown when nothing is saved and applied again on Reset; none means the app's own CSS. */
  base?: ThemeModes | null;
  /** What the app's own CSS looks like, as settings, so the builder starts from it when there's no base. */
  appDefault?: ThemeModes;
  /** The name of the theme underneath, as in "Use the default theme". */
  baseLabel?: string;
  /** A project's own presets, shown before the library's. */
  presets?: ThemePreset[];
  /** Called after a save: the theme kept, or null when it went back to the theme underneath. */
  onSaved?: (modes: ThemeModes | null) => void;
  /** Called whenever the theme on screen changes, saved or not. */
  onChange?: (modes: ThemeModes) => void;
  className?: string;
};

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 pb-1">
      <h2 className="text-sm font-semibold whitespace-nowrap text-foreground">{children}</h2>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}

function Row({
  label,
  hint,
  children,
  disabled,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6",
        disabled && "opacity-50",
      )}
    >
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
              active && "ring-2 ring-primary has-[[data-choose]:hover]:ring-primary",
            )}
          >
            <button
              type="button"
              data-choose=""
              aria-pressed={active}
              onClick={() => {
                if (!active) onChoose(theme.settings);
              }}
              className={cn(
                "flex flex-col gap-3 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                active ? "cursor-default" : "cursor-pointer",
              )}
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
                className="absolute top-1.5 right-1.5 cursor-pointer rounded-sm bg-background/85 p-1 text-muted-foreground hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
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

const CHART_DATA = Array.from({ length: 8 }, (_, i) => ({
  name: `${i + 1}`,
  value: [62, 48, 71, 39, 55, 66, 44, 58][i],
}));
const CHART_CONFIG = { value: { label: "Value" } } satisfies ChartConfig;

type PreviewRow = {
  id: string;
  name: string;
  reference: string;
  plan: string;
  due: string;
  status: "paid" | "due" | "overdue";
  amount: number;
};

const PREVIEW_ROWS: PreviewRow[] = [
  {
    id: "1",
    name: "Ayesha Siddiqui",
    reference: "R-1042",
    plan: "Standard",
    due: "10 Jan",
    status: "paid",
    amount: 4500,
  },
  { id: "2", name: "Bilal Ahmed", reference: "R-1043", plan: "Standard", due: "10 Jan", status: "due", amount: 3200 },
  { id: "3", name: "Sara Khan", reference: "R-1044", plan: "Premium", due: "15 Jan", status: "overdue", amount: 5100 },
  { id: "4", name: "Omar Farooq", reference: "R-1045", plan: "Basic", due: "15 Jan", status: "paid", amount: 2800 },
  { id: "5", name: "Hina Malik", reference: "R-1046", plan: "Premium", due: "20 Jan", status: "due", amount: 5600 },
];

const PREVIEW_COLUMNS: ColumnDef<PreviewRow>[] = [
  { key: "name", label: "Name", pin: "left" },
  { key: "reference", label: "Reference" },
  { key: "plan", label: "Plan" },
  { key: "due", label: "Due" },
  { key: "status", label: "Status", sortable: false },
  { key: "amount", label: "Amount", type: "number" },
];

const STATUS_BADGE: Record<PreviewRow["status"], { variant: "positive" | "warning" | "red"; text: string }> = {
  paid: { variant: "positive", text: "Paid" },
  due: { variant: "warning", text: "Due" },
  overdue: { variant: "red", text: "Overdue" },
};

function TablePreview() {
  return (
    <DataTableProvider data={PREVIEW_ROWS} columns={PREVIEW_COLUMNS} getRowId={(r) => r.id}>
      <DataTableBar>
        <DataTableBarContent>
          <DataTableSearchInput placeholder="Search" />
        </DataTableBarContent>
      </DataTableBar>
      <DataTableWrapper>
        <DataTable horizontal>
          <DataTableHeader>
            <DataTableHeaderRow>
              {PREVIEW_COLUMNS.map((c) => (
                <DataTableHead key={c.key} column={c.key} />
              ))}
            </DataTableHeaderRow>
          </DataTableHeader>
          <DataTableBody>
            {(row: PreviewRow) => (
              <DataTableRow key={row.id} active={row.id === "2"}>
                <DataTableCell column="name">
                  <DataTableHighlight text={row.name} item={row} itemKey="name" />
                </DataTableCell>
                <DataTableCell column="reference">{row.reference}</DataTableCell>
                <DataTableCell column="plan">{row.plan}</DataTableCell>
                <DataTableCell column="due">{row.due}</DataTableCell>
                <DataTableCell column="status">
                  <SimpleBadge variant={STATUS_BADGE[row.status].variant}>{STATUS_BADGE[row.status].text}</SimpleBadge>
                </DataTableCell>
                <DataTableCell column="amount">{row.amount.toLocaleString()}</DataTableCell>
              </DataTableRow>
            )}
          </DataTableBody>
        </DataTable>
        <DataTableFoot />
      </DataTableWrapper>
    </DataTableProvider>
  );
}

function MorePreviews() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardHeaderTitle>Chart colours</CardHeaderTitle>
          <CardHeaderSubtitle>The eight chart colours; the first and last follow the brand</CardHeaderSubtitle>
        </CardHeader>
        <CardPanel>
          <div className="p-4">
            <ChartContainer config={CHART_CONFIG} className="h-44 w-full">
              <BarChart data={CHART_DATA} margin={{ top: 4, right: 4, bottom: 0, left: 4 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <Bar dataKey="value" radius={4} isAnimationActive={false}>
                  {CHART_DATA.map((d, i) => (
                    <Cell key={d.name} fill={`var(--chart-${i + 1})`} />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </div>
        </CardPanel>
      </Card>

      <Card>
        <CardHeader>
          <CardHeaderTitle>Form</CardHeaderTitle>
          <CardHeaderSubtitle>A field in error; click into a field to see the focus</CardHeaderSubtitle>
        </CardHeader>
        <CardPanel>
          <div className="flex flex-col gap-4 p-4">
            <Field>
              <FieldLabel htmlFor="theme-preview-name">Name</FieldLabel>
              <Input id="theme-preview-name" defaultValue="Ayesha Siddiqui" full />
            </Field>
            <Field>
              <FieldLabel htmlFor="theme-preview-email">Email</FieldLabel>
              <Input id="theme-preview-email" defaultValue="ayesha@" aria-invalid full />
              <FieldError>Enter a whole email address, such as name@example.com</FieldError>
            </Field>
          </div>
        </CardPanel>
      </Card>

      <Card>
        <CardHeader>
          <CardHeaderTitle>Tabs</CardHeaderTitle>
          <CardHeaderSubtitle>The active tab&apos;s text and underline</CardHeaderSubtitle>
        </CardHeader>
        <CardPanel>
          <div className="p-4">
            <Tabs defaultValue="overview">
              <TabList>
                <TabTrigger value="overview">Overview</TabTrigger>
                <TabTrigger value="history">History</TabTrigger>
                <TabTrigger value="notes">Notes</TabTrigger>
              </TabList>
              <TabContent value="overview" className="mt-4 text-sm text-muted-foreground">
                The first tab&apos;s content.
              </TabContent>
              <TabContent value="history" className="mt-4 text-sm text-muted-foreground">
                The second tab&apos;s content.
              </TabContent>
              <TabContent value="notes" className="mt-4 text-sm text-muted-foreground">
                The third tab&apos;s content.
              </TabContent>
            </Tabs>
          </div>
        </CardPanel>
      </Card>
    </div>
  );
}

function Preview() {
  return (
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
              <Button size="sm" variant="secondary">
                Cancel
              </Button>
              <Button size="sm" variant="destructive">
                Delete
              </Button>
              <Button size="sm" variant="ghost">
                More
              </Button>
              <Button size="sm" variant="link">
                Details
              </Button>
            </div>
            <Input placeholder="Full name" full />
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <label className="flex items-center gap-2">
                <Checkbox defaultChecked /> Email me a copy
              </label>
              <RadioGroup defaultValue="month" className="flex gap-4">
                <label className="flex items-center gap-2">
                  <RadioGroupItem value="month" /> Monthly
                </label>
                <label className="flex items-center gap-2">
                  <RadioGroupItem value="year" /> Yearly
                </label>
              </RadioGroup>
              <label className="flex items-center gap-2">
                <Switch defaultChecked /> Reminders
              </label>
            </div>
            <SegmentControl
              size="sm"
              segments={[
                { value: "day", label: "Today" },
                { value: "week", label: "This week" },
                { value: "month", label: "This month" },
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
              <span className="flex items-center gap-1.5">
                <StatusDot variant="primary" /> Brand
              </span>
              <span className="flex items-center gap-1.5">
                <StatusDot variant="positive" /> Online
              </span>
              <span className="flex items-center gap-1.5">
                <StatusDot variant="warning" /> Syncing
              </span>
              <span className="flex items-center gap-1.5">
                <StatusDot variant="red" /> Offline
              </span>
            </div>
            <SimpleAlert variant="success">Payment received.</SimpleAlert>
            <SimpleAlert variant="warning">3 payments are due this week.</SimpleAlert>
            <div className="grid grid-cols-2 gap-4">
              <KpiTile className="p-0">
                <KpiLabel>Collected</KpiLabel>
                <KpiValue size="xl">11.2M</KpiValue>
                <KpiTrend direction="up">+8%</KpiTrend>
              </KpiTile>
              <KpiTile className="p-0">
                <KpiLabel>Overdue</KpiLabel>
                <KpiValue size="xl">1.9M</KpiValue>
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
  );
}

type Pending = { modes: ThemeModes; clears: boolean };

/**
 * Presets, saved themes, fine-tuning, a preview and contrast checks for one theme, light and dark. Changes show on the
 * whole page as they are made and are kept only on Save, in the given store; Cancel or leaving puts back what was there.
 */
export function ThemeBuilder({
  store,
  base = null,
  appDefault,
  baseLabel = "the default theme",
  presets = [],
  onSaved,
  onChange,
  className,
}: ThemeBuilderProps) {
  const mode = useSyncExternalStore(subscribeThemeSettings, currentThemeMode, () => "light" as ThemeMode);
  const { setTheme } = useTheme();
  const [saved, setSaved] = useState<ThemeModes | null>(null);
  const [library, setLibrary] = useState<SavedTheme[]>([]);
  const [pending, setPending] = useState<Pending | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [name, setName] = useState("");
  // A store's refusal of Save theme or remove, shown under the name field until the next typing or choice.
  const [refusal, setRefusal] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    Promise.all([store.load(), store.listSaved()]).then(([modes, themes]) => {
      if (!live) return;
      setSaved(modes);
      setLibrary(themes);
    });
    return () => {
      live = false;
    };
  }, [store]);

  const underneath = base ?? appDefault ?? LIBRARY_DEFAULT;
  const current = pending?.modes ?? saved ?? underneath;
  const settings = current[mode];
  const reportChange = useRef(onChange);
  useEffect(() => {
    reportChange.current = onChange;
  });
  useEffect(() => {
    reportChange.current?.(current);
  }, [current]);
  const other: ThemeMode = mode === "dark" ? "light" : "dark";

  const showKept = () => {
    if (saved) applyThemeSettings(saved);
    else if (base) applyThemeSettings(base);
    else clearAppliedTheme();
  };
  const onLeave = useRef<(() => void) | null>(null);
  useEffect(() => {
    onLeave.current = pending ? showKept : null;
  });
  useEffect(() => () => onLeave.current?.(), []);

  const change = (next: Pending) => {
    setRefusal(null);
    setPending(next);
    applyThemeSettings(next.modes);
  };
  const choose = (next: ThemeSettings) => change({ modes: { ...current, [mode]: next }, clears: false });
  const update = (patch: Partial<ThemeSettings>) => choose({ ...settings, ...patch });
  const copyToOther = () => change({ modes: { ...current, [other]: settings }, clears: false });
  const useBase = () => change({ modes: underneath, clears: true });

  const cancel = () => {
    setPending(null);
    showKept();
  };

  const save = async () => {
    if (!pending) return true;
    setIsSaving(true);
    try {
      const kept = pending.clears ? null : pending.modes;
      await store.save(kept);
      setSaved(kept);
      setPending(null);
      if (!kept) {
        if (base) applyThemeSettings(base);
        else clearAppliedTheme();
      }
      onSaved?.(kept);
      return true;
    } catch {
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const refusalOf = (error: unknown) =>
    error instanceof Error && error.message ? error.message : "Couldn't save the theme. Try again.";

  const saveAs = async () => {
    if (!name.trim()) return;
    setRefusal(null);
    try {
      const theme = await store.saveNamed(name, settings, mode);
      setLibrary((themes) => [...themes, theme]);
      setName("");
      choose(theme.settings);
    } catch (error) {
      setRefusal(refusalOf(error));
    }
  };

  const remove = async (id: string) => {
    setRefusal(null);
    try {
      await store.removeSaved(id);
      setLibrary((themes) => themes.filter((t) => t.id !== id));
    } catch (error) {
      setRefusal(refusalOf(error));
    }
  };

  const allPresets = [...presets, ...THEME_PRESETS];
  const yours = library.filter((t) => t.mode === mode);
  const started = [...allPresets, ...yours].find((t) => t.id === settings.preset);
  const customized = !started || !sameThemeSettings(started.settings, settings);
  const checks = useMemo(() => checkThemeSettings(settings, mode), [settings, mode]);
  const problems = useMemo(() => (pending && !pending.clears ? themeProblems(pending.modes) : []), [pending]);
  const problemText = problems.map((p) => `${p.check.label} (${p.mode} mode, ${p.check.detail})`).join("; ");
  const tinted = settings.neutrals === "tinted";
  const otherName = other;
  const sameAsOther = sameThemeSettings(settings, current[other]);
  const atBase = !saved && !pending;

  return (
    <div className={cn("space-y-12", className)}>
      <div className="space-y-3">
        <p className="max-w-2xl text-sm text-muted-foreground">
          Start from a preset, then fine-tune. Changes show on the whole page as you make them; save to keep them. Light
          and dark mode each keep their own settings — you&apos;re editing the mode on screen.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <SegmentControl
            segments={MODE_SEGMENTS}
            value={mode}
            onValueChange={(v) => setTheme(v)}
            aria-label="Mode to edit"
          />
          <Button variant="ghost" size="sm" onClick={copyToOther} disabled={sameAsOther}>
            <LuCopy /> {sameAsOther ? `Same as ${otherName} mode` : `Use for ${otherName} mode too`}
          </Button>
          <Button variant="ghost" size="sm" onClick={useBase} disabled={atBase || pending?.clears}>
            <LuRotateCcw /> Use {baseLabel}
          </Button>
        </div>
      </div>

      <section className="space-y-4">
        <Heading>Presets</Heading>
        <ThemeCards themes={allPresets} current={settings.preset} customized={customized} onChoose={choose} />
      </section>

      <section className="space-y-4">
        <Heading>Your {mode} themes</Heading>
        {yours.length > 0 ? (
          <ThemeCards
            themes={yours}
            current={settings.preset}
            customized={customized}
            onChoose={choose}
            onRemove={remove}
          />
        ) : (
          <p className="text-xs text-muted-foreground">
            You haven&apos;t saved a {mode} theme yet. Fine-tune a preset below, give it a name and save it — it shows
            here whenever {mode} mode is on.
          </p>
        )}
        <form
          className="flex flex-wrap items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void saveAs();
          }}
        >
          <Input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setRefusal(null);
            }}
            placeholder={customized ? "Name this theme" : "Fine-tune a theme to save it"}
            disabled={!customized}
            maxLength={40}
            className="w-64"
            aria-label="Theme name"
          />
          <Button type="submit" size="sm" disabled={!customized || !name.trim()}>
            Save theme
          </Button>
        </form>
        {refusal && <FieldError>{refusal}</FieldError>}
      </section>

      <section className="space-y-4">
        <Heading>Fine-tune</Heading>
        <Card>
          <CardHeader>
            <CardHeaderTitle>Settings</CardHeaderTitle>
            <CardHeaderSubtitle>
              For {mode} mode — {otherName} mode keeps its own
            </CardHeaderSubtitle>
          </CardHeader>
          <CardPanel>
            <div className="divide-y divide-border px-4">
              <Row label="Brand colour" hint={settings.primary}>
                <ColorPicker
                  value={settings.primary}
                  onChange={(primary) => update({ primary })}
                  presets={BRAND_COLOURS}
                />
              </Row>
              <Row label="Neutrals" hint="Classic keeps the standard greys; tinted derives every grey from the brand">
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
              <Row label="Corners" hint="How round boxes, buttons and fields are">
                <SegmentControl
                  size="sm"
                  segments={RADII}
                  value={String(settings.radius)}
                  onValueChange={(v) => update({ radius: Number(v) })}
                />
              </Row>
              <Row label="Sidebar" hint="Branded and texture float as a card">
                <SegmentControl
                  size="sm"
                  segments={[
                    { value: "plain", label: "Plain" },
                    { value: "branded", label: "Branded" },
                    { value: "texture", label: "Texture" },
                  ]}
                  value={settings.sideBar}
                  onValueChange={(v) => update({ sideBar: v as ThemeSettings["sideBar"] })}
                />
              </Row>
              {settings.sideBar === "texture" && (
                <Row label="Texture" hint="Tiled under the brand colour">
                  <TexturePicker
                    value={settings.sideBarTexture}
                    onChange={(sideBarTexture) => update({ sideBarTexture })}
                  />
                </Row>
              )}
              <Row
                label="Keep status colours apart from the brand"
                hint="Moves success to another hue when the brand is green"
              >
                <Switch
                  checked={settings.fixStatusClash}
                  onCheckedChange={(fixStatusClash) => update({ fixStatusClash })}
                />
              </Row>
            </div>
          </CardPanel>
        </Card>
      </section>

      <section className="space-y-4">
        <Heading>Preview</Heading>
        <Preview />
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">
            A data table: hover a row; the second row is the active one; the name column stays put when the table
            scrolls sideways.
          </p>
          <TablePreview />
        </div>
        <MorePreviews />
      </section>

      <section className="space-y-4">
        <Heading>Checks</Heading>
        <p className="text-xs text-muted-foreground">
          Text contrast against the WCAG 4.5:1 minimum for normal text, and whether a status colour can be mistaken for
          the brand — for {mode} mode, against its own page colours.
        </p>
        {problems.length > 0 && (
          <SimpleAlert variant="destructive">
            This theme can&apos;t be saved until these read well enough: {problemText}.
          </SimpleAlert>
        )}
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

      <UnsavedChangesBar
        isDirty={pending !== null}
        isSaving={isSaving}
        isValid={problems.length === 0}
        validationMessage="Fix the failing checks first"
        onSave={save}
        onReset={cancel}
        resetLabel="Cancel"
        message={pending?.clears ? `Back to ${baseLabel}` : "Unsaved theme"}
        successMessage="Theme saved"
        errorMessage="Couldn't save the theme. Try again."
      />
    </div>
  );
}

/** The sidebar textures as swatches, each over the brand colour as the sidebar shows it, with their credits beneath. */
function TexturePicker({
  value,
  onChange,
}: {
  value: ThemeSettings["sideBarTexture"];
  onChange: (id: ThemeSettings["sideBarTexture"]) => void;
}) {
  const credits = SIDEBAR_TEXTURES.filter((t) => t.credit).map((t) => `${t.name} ${t.credit}`);
  return (
    <div className="flex flex-col items-end gap-2">
      <div role="radiogroup" aria-label="Texture" className="flex gap-2">
        {SIDEBAR_TEXTURES.map((t) => (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={value === t.id}
            aria-label={t.name}
            title={t.name}
            onClick={() => onChange(t.id)}
            className={cn(
              "size-12 rounded-md ring-1 ring-border outline-offset-2 transition-[outline-color] focus-visible:outline-2 focus-visible:outline-ring",
              value === t.id && "outline-2 outline-primary",
            )}
            data-sidebar-texture-swatch={t.id}
          />
        ))}
      </div>
      {credits.length > 0 && <p className="text-muted-foreground max-w-64 text-right text-xs">{credits.join("; ")}</p>}
    </div>
  );
}
