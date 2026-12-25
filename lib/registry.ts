import { ComponentMeta } from "./types";

export const registry: Record<string, ComponentMeta> = {
  "report-header": {
    slug: "report-header",
    name: "Report Header",
    description:
      "Composable report title zone. Combines an eyebrow label, bold heading, subtitle, and a metadata footer that renders as an inline row or a multi-column stacked grid for dense field sets.",
    importPath: "@/ascendra-ui",
    importNames: [
      "ReportHeaderContent",
      "ReportHeaderBody",
      "ReportHeaderBodyWrap",
      "ReportTitle",
      "ReportTitleHeader",
      "ReportSubTitle",
      "ReportHeaderFooter",
      "ReportHeaderField",
    ],
    props: [
      {
        name: "className (ReportHeaderContent)",
        type: "string",
        description: "Override the default p-8 pb-6 padding on the header container.",
      },
      {
        name: "className (ReportHeaderBody)",
        type: "string",
        description: "Override the flex row that positions the title group and any right-side content (logo, badge).",
      },
      {
        name: "className (ReportHeaderBodyWrap)",
        type: "string",
        description: "Override the wrapper around ReportTitle, ReportTitleHeader, and ReportSubTitle.",
      },
      {
        name: "className (ReportTitle)",
        type: "string",
        description: "Override the uppercase tracking-widest eyebrow label styles.",
      },
      {
        name: "className (ReportTitleHeader)",
        type: "string",
        description: "Override the text-3xl font-bold h1 heading styles.",
      },
      {
        name: "className (ReportSubTitle)",
        type: "string",
        description: "Override the mt-1 text-sm text-muted-foreground subtitle styles.",
      },
      {
        name: "stacked (ReportHeaderFooter)",
        type: "boolean",
        default: "false",
        description:
          "When true, renders fields as a responsive 2–3 column grid instead of an inline flex row. Use when there are 5 or more metadata fields.",
      },
      {
        name: "className (ReportHeaderFooter)",
        type: "string",
        description:
          "Override the metadata bar container. Default is mt-5 border-t pt-4 text-xs with flex or grid layout.",
      },
      {
        name: "label (ReportHeaderField)",
        type: "string",
        description: 'Field label. Displayed inline as "Label: value" in row mode, or above the value in stacked mode.',
      },
      { name: "className (ReportHeaderField)", type: "string", description: "Override individual field styles." },
    ],
  },

  "report-document": {
    slug: "report-document",
    name: "Report Document",
    description:
      'Document shell and structural dividers. ReportDocumentWrapper is the root element targeted by the PDF export (id="report-content"). ReportSectionHeader separates content zones. ReportDocumentFooter anchors legal notices and attribution.',
    importPath: "@/ascendra-ui",
    importNames: [
      "ReportDocumentWrapper",
      "ReportSectionHeader",
      "ReportDocumentFooter",
      "ReportDocumentFooterNote",
      "ReportDocumentFooterLine",
      "ReportDocumentFooterLineLeft",
      "ReportDocumentFooterLineRight",
    ],
    props: [
      {
        name: "className (ReportDocumentWrapper)",
        type: "string",
        description:
          'Override the flex flex-col gap-10 root container. Note: id="report-content" is hardcoded — the PDF export button targets this id.',
      },
      {
        name: "className (ReportSectionHeader)",
        type: "string",
        description:
          "Override the pb-3 border-b mb-4 section divider. Children are rendered inside — typically a heading or heading + badge.",
      },
      {
        name: "className (ReportDocumentFooter)",
        type: "string",
        description: "Override the border-t pt-6 text-xs text-muted-foreground footer container.",
      },
      {
        name: "className (ReportDocumentFooterNote)",
        type: "string",
        description: "Override individual disclaimer or note paragraph styles.",
      },
      {
        name: "className (ReportDocumentFooterLine)",
        type: "string",
        description: "Override the flex row that holds attribution text and metadata chips.",
      },
      {
        name: "className (ReportDocumentFooterLineLeft)",
        type: "string",
        description: "Override the left-side organization/author label styles.",
      },
      {
        name: "className (ReportDocumentFooterLineRight)",
        type: "string",
        description: "Override the right-side metadata group (version, classification, date).",
      },
    ],
  },

  "report-content": {
    slug: "report-content",
    name: "Report Content",
    description:
      "In-body text blocks for executive summaries, analyst notes, and methodology disclosures. ReportPdfExportButton captures the report document and downloads it as a paginated A4 PDF.",
    importPath: "@/ascendra-ui",
    importNames: [
      "ReportSummary",
      "ReportNotes",
      "ReportNote",
      "ReportNoteHeader",
      "ReportNoteText",
      "ReportPdfExportButton",
    ],
    props: [
      {
        name: "className (ReportSummary)",
        type: "string",
        description: "Override the flex-col gap-3 text-sm leading-relaxed text-muted-foreground summary wrapper.",
      },
      { name: "className (ReportNotes)", type: "string", description: "Override the flex-col gap-5 notes container." },
      { name: "className (ReportNote)", type: "string", description: "Override an individual note block wrapper." },
      {
        name: "className (ReportNoteHeader)",
        type: "string",
        description: "Override the mb-1 font-medium text-foreground note title paragraph.",
      },
      { name: "className (ReportNoteText)", type: "string", description: "Override the note body paragraph." },
      {
        name: "fileName (ReportPdfExportButton)",
        type: "string",
        description: "PDF filename without the .pdf extension. Required.",
      },
      {
        name: "title (ReportPdfExportButton)",
        type: "string",
        default: "'Export PDF'",
        description: "Button label shown when idle.",
      },
    ],
  },

  "chart-legend": {
    slug: "chart-legend",
    name: "Chart Legend",
    description:
      "Inline legend item pairing a colored swatch with a label, and a group wrapper that controls alignment. Use beneath any chart to identify series, segments, or categories.",
    importPath: "@/ascendra-ui",
    importNames: ["ChartLegend", "ChartLegendGroup"],
    props: [
      {
        name: "variant (ChartLegend)",
        type: "'chart-1' | 'chart-2' | 'chart-3' | 'chart-4' | 'chart-5' | 'chart-6' | 'chart-7' | 'chart-8'",
        default: "'chart-1'",
        description: "Chart color token applied to the swatch. Maps to the CSS variables --chart-1 through --chart-8.",
      },
      {
        name: "shape (ChartLegend)",
        type: "'round' | 'square'",
        default: "'round'",
        description: "Shape of the color swatch. Use 'round' for line/pie charts and 'square' for bar/area charts.",
      },
      {
        name: "size (ChartLegend)",
        type: "'xs' | 'sm' | 'md' | 'lg'",
        default: "'sm'",
        description: "Swatch size: xs=4px, sm=8px, md=12px, lg=16px. Also adjusts the gap between swatch and label.",
      },
      {
        name: "className (ChartLegend)",
        type: "string",
        description: "Additional CSS classes on the legend item wrapper.",
      },
      {
        name: "align (ChartLegendGroup)",
        type: "'left' | 'center' | 'right'",
        default: "'center'",
        description: "Horizontal alignment of the legend items within the group.",
      },
      {
        name: "className (ChartLegendGroup)",
        type: "string",
        description: "Additional CSS classes on the group wrapper.",
      },
    ],
  },

  "chart-target-legend": {
    slug: "chart-target-legend",
    name: "Chart Target Legend",
    description:
      "Inline legend item pairing a thin horizontal bar swatch (16×2px md, 24×2px lg) with a label, used to identify target or goal lines on a chart. Shares the same color tokens as ChartLegend.",
    importPath: "@/ascendra-ui",
    importNames: ["ChartTargetLegend", "ChartTargetLegendGroup"],
    props: [
      {
        name: "variant (ChartTargetLegend)",
        type: "'chart-1' | 'chart-2' | 'chart-3' | 'chart-4' | 'chart-5' | 'chart-6' | 'chart-7' | 'chart-8'",
        default: "'chart-1'",
        description:
          "Chart color token applied to the bar swatch. Maps to the CSS variables --chart-1 through --chart-8.",
      },
      {
        name: "size (ChartTargetLegend)",
        type: "'md' | 'lg'",
        default: "'md'",
        description: "Bar width: md=16px, lg=24px. Height is always 2px. Also adjusts the gap between bar and label.",
      },
      {
        name: "className (ChartTargetLegend)",
        type: "string",
        description: "Additional CSS classes on the legend item wrapper.",
      },
      {
        name: "align (ChartTargetLegendGroup)",
        type: "'left' | 'center' | 'right'",
        default: "'center'",
        description: "Horizontal alignment of the legend items within the group.",
      },
      {
        name: "className (ChartTargetLegendGroup)",
        type: "string",
        description: "Additional CSS classes on the group wrapper.",
      },
    ],
  },

  rating: {
    slug: "rating",
    name: "Rating",
    description: "Star rating display and input with half-star precision, multiple sizes, and semantic color variants.",
    importPath: "@/ascendra-ui",
    importNames: ["Rating"],
    props: [
      { name: "rating", type: "number", description: "Current rating value (0–max)." },
      { name: "max", type: "number", default: "5", description: "Total number of stars." },
      { name: "size", type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: "Star size." },
      {
        name: "color",
        type: "'default' | 'amber' | 'orange' | 'red' | 'green' | 'blue' | 'violet'",
        default: "'default'",
        description: "Fill color of active stars.",
      },
      {
        name: "precision",
        type: "'full' | 'half'",
        default: "'half'",
        description: "Whether to render half-star fills for fractional ratings.",
      },
      {
        name: "showValue",
        type: "boolean",
        default: "false",
        description: "Show numeric value label next to the stars.",
      },
      {
        name: "onChange",
        type: "(value: number) => void",
        description: "When provided, enables click-to-rate interaction.",
      },
      {
        name: "readOnly",
        type: "boolean",
        default: "false",
        description: "Disables interaction even when onChange is present.",
      },
    ],
  },

  "color-tile": {
    slug: "color-tile",
    name: "Color Tile",
    description:
      "Solid-color classification tile with a label and optional sublabel. Ideal for category grids, SDG alignments, priority indicators, and status tiles.",
    importPath: "@/ascendra-ui",
    importNames: ["ColorTile", "ColorTileTitle", "ColorTileSubTitle"],
    props: [
      {
        name: "variant (ColorTile)",
        type: "'primary' | 'gray' | 'green' | 'emerald' | 'blue' | 'sky' | 'orange' | 'amber' | 'yellow' | 'red' | 'rose' | 'violet' | 'pink' | 'indigo' | 'teal' | 'cyan'",
        default: "'primary'",
        description: "Solid background color of the tile.",
      },
      {
        name: "className (ColorTile)",
        type: "string",
        description: "Additional CSS classes — use to control width, height, or padding.",
      },
      {
        name: "className (ColorTileTitle)",
        type: "string",
        description: "Override the default text-xs font-bold opacity-80 styles.",
      },
      {
        name: "className (ColorTileSubTitle)",
        type: "string",
        description: "Override the default text-[0.6rem] font-semibold leading-tight styles.",
      },
    ],
  },

  "simple-badge": {
    slug: "simple-badge",
    name: "Simple Badge",
    description: "Small inline status badge for labeling content with semantic color variants.",
    importPath: "@/ascendra-ui",
    importNames: ["SimpleBadge"],
    props: [
      {
        name: "variant",
        type: "'default' | 'secondary' | 'orange' | 'green' | 'blue' | 'red' | 'amber' | 'violet' | 'warning' | 'positive' | 'info'",
        default: "'default'",
        description: "Color variant of the badge.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Render as a child element using Radix Slot.",
      },
      { name: "className", type: "string", description: "Additional CSS classes." },
    ],
  },

  "bubble-badge": {
    slug: "bubble-badge",
    name: "Bubble Badge",
    description: "Gradient pill badges with inset highlight, available in multiple sizes and colors.",
    importPath: "@/ascendra-ui",
    importNames: ["BubbleBadge"],
    props: [
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'sm'", description: "Size of the badge." },
      {
        name: "color",
        type: "'gray' | 'blue' | 'green' | 'red' | 'amber' | 'orange' | 'violet' | 'warning' | 'positive' | 'info'",
        default: "'gray'",
        description: "Color variant.",
      },
    ],
  },

  "status-dot": {
    slug: "status-dot",
    name: "Status Dot",
    description: "Tiny status indicator dot with a halo shadow ring, available in semantic colors.",
    importPath: "@/ascendra-ui",
    importNames: ["StatusDot"],
    props: [
      {
        name: "variant",
        type: "'orange' | 'emerald' | 'sky' | 'violet' | 'rose' | 'amber' | 'red' | 'primary' | 'gray' | 'warning' | 'positive' | 'info'",
        default: "'gray'",
        description: "Color variant.",
      },
    ],
  },

  "kpi-tile": {
    slug: "kpi-tile",
    name: "KPI Tile",
    description:
      "Composable single-metric card for dashboard/report KPI rows — a label, a value, and an optional trend indicator or caption. Not a full Card replacement: wrap in Card/CardPanel for the bordered look, or use bare (no wrapper) for a hero-style oversized metric.",
    importPath: "@/ascendra-ui",
    importNames: ["KpiTile", "KpiLabel", "KpiValue", "KpiTrend", "KpiCaption"],
    props: [
      {
        name: "size (KpiValue)",
        type: "'xl' | '2xl' | '3xl' | '4xl'",
        default: "'2xl'",
        description: "Value text size.",
      },
      {
        name: "variant (KpiValue)",
        type: "'default' | 'warning'",
        default: "'default'",
        description: "Set to warning to color the value amber when a metric breaches a threshold.",
      },
      {
        name: "direction (KpiTrend)",
        type: "'up' | 'down'",
        description: "Drives both the trend icon and its color (green/emerald for up, red/rose for down).",
      },
      {
        name: "variant (KpiTrend)",
        type: "'badge' | 'text'",
        default: "'badge'",
        description:
          "badge renders a SimpleBadge pill (dashboard style); text renders an inline colored label with no pill background (report-hero style).",
      },
      {
        name: "className (KpiTile)",
        type: "string",
        description:
          "Additional CSS classes on the padded flex-col shell — apply mt-auto to a child to pin it (and everything after it) to the bottom.",
      },
    ],
  },

  "simple-alert": {
    slug: "simple-alert",
    name: "Simple Alert",
    description: "Compact alert notification box with semantic severity variants and an optional icon.",
    importPath: "@/ascendra-ui",
    importNames: ["SimpleAlert", "AlertIcon"],
    props: [
      {
        name: "variant",
        type: "'default' | 'secondary' | 'destructive' | 'success' | 'warning' | 'amber' | 'primary'",
        default: "'default'",
        description: "Alert severity variant.",
      },
      {
        name: "icon",
        type: "React.ComponentType<{ className?: string; strokeWidth?: number }>",
        description: "Icon component to display (defaults to InfoIcon).",
      },
    ],
  },

  "pro-badge": {
    slug: "pro-badge",
    name: "Pro Badge",
    description: "Premium feature indicator with a blue-purple gradient treatment.",
    importPath: "@/ascendra-ui",
    importNames: ["ProBadge"],
    props: [],
  },

  button: {
    slug: "button",
    name: "Button",
    description: "Primary CTA button with a 4-layer shadow and gloss system, available in multiple variants and sizes.",
    importPath: "@/ascendra-ui",
    importNames: ["Button"],
    props: [
      {
        name: "variant",
        type: "'primary' | 'secondary' | 'destructive' | 'ghost' | 'link'",
        default: "'primary'",
        description: "Visual style of the button.",
      },
      {
        name: "size",
        type: "'xs' | 'sm' | 'default' | 'lg' | 'icon'",
        default: "'default'",
        description: "Size of the button.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Render as a child element using Radix Slot.",
      },
      { name: "disabled", type: "boolean", default: "false", description: "Disables the button." },
    ],
  },

  input: {
    slug: "input",
    name: "Input",
    description: "Text input with smart focus: shadow ring for pointer interactions, outline for keyboard navigation.",
    importPath: "@/ascendra-ui",
    importNames: ["Input"],
    props: [
      { name: "full", type: "boolean", default: "false", description: "Expands input to full container width." },
      { name: "disabled", type: "boolean", default: "false", description: "Disables the input." },
      { name: "placeholder", type: "string", description: "Placeholder text." },
    ],
  },

  "input-group": {
    slug: "input-group",
    name: "Input Group",
    description: "Composite input system with prefix/suffix text, icon addons, and button addons.",
    importPath: "@/ascendra-ui",
    importNames: [
      "InputGroup",
      "InputGroupAddon",
      "InputGroupButton",
      "InputGroupText",
      "InputGroupInput",
      "InputGroupTextarea",
    ],
    props: [
      {
        name: "align",
        type: "'inline-start' | 'inline-end' | 'block-start' | 'block-end'",
        description: "Position of the addon relative to the input (on InputGroupAddon).",
      },
    ],
  },

  checkbox: {
    slug: "checkbox",
    name: "Checkbox",
    description: "Custom checkbox with gradient overlay and shadow ring on the checked state.",
    importPath: "@/ascendra-ui",
    importNames: ["Checkbox"],
    props: [
      { name: "checked", type: 'boolean | "indeterminate"', description: "Controlled checked state." },
      { name: "defaultChecked", type: "boolean", description: "Uncontrolled default checked state." },
      { name: "disabled", type: "boolean", default: "false", description: "Disables the checkbox." },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        description: "Callback fired when the state changes.",
      },
    ],
  },

  "radio-group": {
    slug: "radio-group",
    name: "Radio Group",
    description: "Custom radio group with glow and gloss effects on the selected item.",
    importPath: "@/ascendra-ui",
    importNames: ["RadioGroup", "RadioGroupItem"],
    props: [
      { name: "value", type: "string", description: "Controlled selected value." },
      { name: "defaultValue", type: "string", description: "Uncontrolled default selected value." },
      { name: "disabled", type: "boolean", default: "false", description: "Disables the entire group." },
      { name: "onValueChange", type: "(value: string) => void", description: "Callback fired when selection changes." },
      {
        name: "wrapperClassName",
        type: "string",
        description: "Additional classes for the item wrapper (on RadioGroupItem).",
      },
    ],
  },

  switch: {
    slug: "switch",
    name: "Switch",
    description: "Toggle switch with a gradient overlay on the active track.",
    importPath: "@/ascendra-ui",
    importNames: ["Switch"],
    props: [
      { name: "checked", type: "boolean", description: "Controlled checked state." },
      { name: "defaultChecked", type: "boolean", description: "Uncontrolled default checked state." },
      { name: "disabled", type: "boolean", default: "false", description: "Disables the switch." },
      { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Callback fired when toggled." },
    ],
  },

  select: {
    slug: "select",
    name: "Select",
    description: "Custom select dropdown with scroll buttons and size variants.",
    importPath: "@/ascendra-ui",
    importNames: [
      "Select",
      "SelectTrigger",
      "SelectContent",
      "SelectItem",
      "SelectGroup",
      "SelectLabel",
      "SelectValue",
      "SelectSeparator",
    ],
    props: [
      {
        name: "size",
        type: "'sm' | 'default'",
        default: "'default'",
        description: "Size of the trigger (on SelectTrigger).",
      },
      {
        name: "showClear",
        type: "boolean",
        default: "false",
        description:
          "Show the × clear button in place of the chevron while a value is selected (on SelectTrigger). Backspace/Delete on the focused trigger also clears.",
      },
      {
        name: "position",
        type: "'popper' | 'item-aligned'",
        default: "'popper'",
        description: "Positioning strategy of the dropdown (on SelectContent).",
      },
    ],
  },

  anchor: {
    slug: "anchor",
    name: "Anchor",
    description: "Styled link component with semantic color variants and keyboard focus states.",
    importPath: "@/ascendra-ui",
    importNames: ["Anchor"],
    props: [
      { name: "variant", type: "'primary' | 'blue' | 'muted'", default: "'primary'", description: "Color variant." },
      { name: "href", type: "string", description: "Link destination URL." },
    ],
  },

  "nav-link": {
    slug: "nav-link",
    name: "Nav Link",
    description: "Navigation link with an active underline indicator driven by the current pathname.",
    importPath: "@/ascendra-ui",
    importNames: ["NavLink", "NavLinkBadge"],
    props: [
      { name: "href", type: "string", description: "Link destination URL." },
      { name: "exact", type: "boolean", default: "false", description: "Only active when the path matches exactly." },
    ],
  },

  header: {
    slug: "header",
    name: "Header",
    description: "Top navigation header with breadcrumb links, slash separators, chevrons, and action slots.",
    importPath: "@/ascendra-ui",
    importNames: ["Header", "HeaderLink", "HeaderSlash", "HeaderChevron", "HeaderActions", "HeaderLinks"],
    props: [],
  },

  dialog: {
    slug: "dialog",
    name: "Dialog",
    description: "Modal dialog with header, body, and footer slots. Centered overlay with max-w-sm default.",
    importPath: "@/ascendra-ui",
    importNames: [
      "Dialog",
      "DialogTrigger",
      "DialogContent",
      "DialogHeader",
      "DialogTitle",
      "DialogDescription",
      "DialogBody",
      "DialogFooter",
      "DialogClose",
    ],
    props: [
      {
        name: "showCloseButton",
        type: "boolean",
        default: "false",
        description: "Show the × close button in the top-right corner (on DialogContent).",
      },
      { name: "footer", type: "ReactNode", description: "Footer content slot (on DialogContent)." },
    ],
  },

  sheet: {
    slug: "sheet",
    name: "Sheet",
    description: "Slide-out drawer panel that opens from any edge of the screen.",
    importPath: "@/ascendra-ui",
    importNames: [
      "Sheet",
      "SheetTrigger",
      "SheetContent",
      "SheetHeader",
      "SheetTitle",
      "SheetDescription",
      "SheetBody",
      "SheetFooter",
      "SheetClose",
      "SheetNavigator",
    ],
    props: [
      {
        name: "index (SheetNavigator)",
        type: "number",
        description: 'Zero-based position of the item the sheet shows. Renders "‹ 3 of 10 ›" beside the close button.',
      },
      {
        name: "count (SheetNavigator)",
        type: "number",
        description: "Number of navigable items. Previous/next disable at either end.",
      },
      {
        name: "onIndexChange (SheetNavigator)",
        type: "(index: number) => void",
        description: "Called with index ± 1.",
      },
      {
        name: "keyboard (SheetNavigator)",
        type: "boolean",
        default: "true",
        description:
          "ArrowUp/ArrowDown step while mounted (ignored inside inputs). For a DataTable, use DataTableSheetNavigator (selectedId, onSelect) — it steps through the rows the table is showing.",
      },
      {
        name: "side",
        type: "'top' | 'right' | 'bottom' | 'left'",
        default: "'right'",
        description: "Edge the sheet slides in from (on SheetContent).",
      },
      {
        name: "showCloseButton",
        type: "boolean",
        default: "true",
        description: "Show the × close button (on SheetContent).",
      },
      {
        name: "lockScroll",
        type: "boolean",
        default: "true",
        description:
          "false keeps the page behind scrollable (on Sheet). An outside click still only closes the sheet — a transparent layer takes it, so the row/button underneath never fires. Use for inspector-style detail sheets; keep the default for forms.",
      },
    ],
  },

  "dropdown-menu": {
    slug: "dropdown-menu",
    name: "Dropdown Menu",
    description: "Full-featured dropdown with items, separators, checkboxes, radio groups, and sub-menus.",
    importPath: "@/ascendra-ui",
    importNames: [
      "DropdownMenu",
      "DropdownMenuTrigger",
      "DropdownMenuContent",
      "DropdownMenuItem",
      "DropdownMenuSeparator",
      "DropdownMenuLabel",
      "DropdownMenuCheckboxItem",
      "DropdownMenuRadioItem",
      "DropdownMenuSub",
      "DropdownMenuSubTrigger",
      "DropdownMenuSubContent",
      "DropdownMenuShortcut",
    ],
    props: [
      {
        name: "variant",
        type: "'default' | 'destructive'",
        default: "'default'",
        description: "Color variant for DropdownMenuItem.",
      },
      {
        name: "inset",
        type: "boolean",
        description: "Add left padding to align items without icons (on DropdownMenuItem).",
      },
      {
        name: "modal",
        type: "boolean",
        default: "false",
        description:
          "true locks page scroll and blocks the page behind while open (on DropdownMenu). Off by default so the page keeps scrolling; an outside click then closes the menu and also reaches the element under it.",
      },
    ],
  },

  "simple-table": {
    slug: "simple-table",
    name: "Simple Table",
    description:
      "Light read-only table for short lists in a sheet, card or panel — one border, a muted header strip, divider lines between rows. No provider.",
    importPath: "@/ascendra-ui",
    importNames: [
      "SimpleTable",
      "SimpleTableHeader",
      "SimpleTableHead",
      "SimpleTableBody",
      "SimpleTableRow",
      "SimpleTableCell",
    ],
    props: [
      {
        name: "className",
        type: "string",
        description:
          'On every part — merged over the built-in styles (e.g. "text-right" on a numeric head and cell). SimpleTable passes it to the <table>.',
      },
      {
        name: "...props",
        type: "native element props",
        description:
          "Each part takes its element's own props: <table>, <thead>, <th>, <tbody>, <tr>, <td> (e.g. colSpan).",
      },
    ],
  },

  table: {
    slug: "table",
    name: "Table",
    description:
      "Data table with header, body, footer, scrollable container, and optional accent border and gradient background.",
    importPath: "@/ascendra-ui",
    importNames: [
      "Table",
      "TableWrapper",
      "TableHeader",
      "TableHeaderRow",
      "TableBody",
      "TableRow",
      "TableHead",
      "TableCell",
      "TableFooter",
      "TableFoot",
      "EmptyBody",
    ],
    props: [
      // Table
      { name: "scrollable", type: "boolean", default: "false", description: "Enables scroll on the table container." },
      { name: "vertical", type: "boolean", default: "false", description: "Enables vertical (y-axis) scroll." },
      { name: "horizontal", type: "boolean", default: "true", description: "Enables horizontal (x-axis) scroll." },
      { name: "height", type: "number", description: "Max height in px when vertical scroll is enabled." },
      { name: "minHeight", type: "number", description: "Minimum height in px for the table container." },
      {
        name: "visibleRows",
        type: "number",
        description:
          "Shows this many body rows whole, then scrolls vertically — measured, so rows of any height fit. Needs no scrollable/vertical and takes over from height. No cap while there are this many rows or fewer. Also on DataTable.",
      },
      // TableHeaderRow
      {
        name: "size (TableHeaderRow)",
        type: "'default' | 'lg'",
        default: "'default'",
        description:
          "default: fixed 40px row of column labels. lg: 16px vertical padding, height from content — for a title + subtitle header. The body card always starts under the measured header.",
      },
      // TableWrapper
      {
        name: "border (TableWrapper)",
        type: "BorderConfig",
        description: "Optional accent border on the outer wrapper.",
      },
      // TableBody
      {
        name: "border (TableBody)",
        type: "BorderConfig",
        description: "Optional accent border on the ::before panel element.",
      },
      {
        name: "bg (TableBody)",
        type: "BgConfig",
        description: "Optional gradient background on the ::before panel. Removes solid bg when set.",
      },
      // BorderConfig
      {
        name: "border.side",
        type: "'t' | 'l' | 'r' | 'b'",
        default: "'t'",
        description: "Side the border appears on.",
      },
      { name: "border.stroke", type: "1 | 2 | 3", default: "3", description: "Border thickness in px." },
      {
        name: "border.color",
        type: "'blue' | 'amber' | 'purple' | 'red' | 'teal' | 'orange' | 'indigo' | 'slate'",
        default: "'orange'",
        description: "Accent color at 60% opacity.",
      },
      // BgConfig
      {
        name: "bg.style",
        type: "'linear' | 'radial' | 'conic'",
        default: "'linear'",
        description: "CSS gradient type.",
      },
      {
        name: "bg.side",
        type: "'t' | 'l' | 'r' | 'b'",
        default: "'b'",
        description: "Gradient direction (linear only).",
      },
      {
        name: "bg.color",
        type: "'blue' | 'amber' | 'purple' | 'red' | 'teal' | 'orange' | 'indigo' | 'slate'",
        default: "'orange'",
        description: "Start color at 7% opacity.",
      },
      {
        name: "bg.to",
        type: "'transparent' | 'white' | 'black' | AccentColor",
        default: "'transparent'",
        description: "End stop color. Accent colors resolve to 500/60.",
      },
    ],
  },

  empty: {
    slug: "empty",
    name: "Empty State",
    description: "Placeholder for empty content areas with optional icon media and call-to-action.",
    importPath: "@/ascendra-ui",
    importNames: ["Empty", "EmptyHeader", "EmptyTitle", "EmptyDescription", "EmptyContent", "EmptyMedia"],
    props: [
      {
        name: "variant",
        type: "'default' | 'icon'",
        default: "'default'",
        description: "Media display style (on EmptyMedia).",
      },
    ],
  },

  card: {
    slug: "card",
    name: "Card",
    description:
      "Settings-style card with header, collapsible panel, panel items, field, crown badge, and footer. Supports accent border and gradient background on the panel. A card's body is one of three: CardPanel (padded content), CardTable (a Table in place of a panel: the card header above, the table's own column header and rows, a CardFooter below; it folds with the card, and maximized the table scrolls its rows under a sticky column header — put the Table and its loading/empty/error bodies in it), or a CardList inside a CardPanel (a one-list section such as \"top sources\": rows that look and behave like a table's, instead of a table whose header row carries the title).",
    importPath: "@/ascendra-ui",
    importNames: [
      "Card",
      "CardHeader",
      "CardHeaderTitle",
      "CardHeaderSubtitle",
      "CardPanel",
      "CardFooter",
      "CardFooterIcon",
      "CardPanelItem",
      "CardPanelItemGroup",
      "CardPanelItemCrown",
      "CardPanelField",
      "CardTable",
      "CardList",
      "CardListItem",
      "CardListLink",
    ],
    props: [
      {
        name: "className (CardTable)",
        type: "string",
        description:
          "Extra classes on the CardTable body. No other props: it reads collapse and maximize from the enclosing Card.",
      },
      {
        name: "columns (CardList)",
        type: "string",
        description:
          'A CSS grid template, such as "auto auto 1fr". Each row\'s children line up in these columns across the list, as table cells would. Without it, each row is a flex line.',
      },
      {
        name: "visibleRows (CardList)",
        type: "number",
        description:
          "Shows that many rows whole, then scrolls, measured like Table's visibleRows. Ignored while the card is maximized, when every row shows.",
      },
      {
        name: "opensSheet (CardListItem)",
        type: "boolean",
        description:
          "The row opens a sheet through its own onClick; the hand cursor says so. A row is otherwise a list item with a separator below it and the table's hover tint.",
      },
      {
        name: "CardListLink",
        type: "TableRowLink props",
        description:
          "Makes the whole row a real link (status-bar URL, cmd/middle-click, Tab focus). Same props as TableRowLink.",
      },
      { name: "danger", type: "boolean", default: "false", description: "Applies red danger styling (on Card)." },
      {
        name: "collapseable",
        type: "'expanded' | 'collapsed'",
        description: "Enables collapse — a click on the CardHeader folds it; a chevron shows the state.",
      },
      {
        name: "maximizable",
        type: "boolean",
        default: "false",
        description:
          "A maximize toggle in CardHeader: the card fills the screen over a light overlay; Esc or an outside click restores it. Maximized, page links in rows and charts restore the card instead of navigating.",
      },
      {
        name: "hasError",
        type: "boolean",
        default: "false",
        description: "Shows a destructive outline ring when collapsed (on Card).",
      },
      { name: "border", type: "BorderConfig", description: "Optional accent border on Card or CardPanel." },
      { name: "bg", type: "BgConfig", description: "Optional gradient background on CardPanel." },
      {
        name: "collapsed",
        type: "boolean",
        description: "Collapses the item/field to zero height (on CardPanelItem / CardPanelField).",
      },
      {
        name: "variant",
        type: "'default' | 'secondary' | 'destructive' | 'success' | 'warning'",
        default: "'default'",
        description: "Crown badge color (on CardPanelItemCrown).",
      },
      {
        name: "nudge",
        type: "boolean",
        default: "false",
        description: "Attention-pulse animation (on CardPanelItemCrown).",
      },
      {
        name: "nudgeVariant",
        type: "'default' | 'secondary' | 'destructive' | 'success' | 'warning'",
        default: "'warning'",
        description: "Nudge color override (on CardPanelItemCrown).",
      },
    ],
  },

  "page-header": {
    slug: "page-header",
    name: "Page Header",
    description:
      "Page-level header with title, subtitle, and an action slot. Composes PageHeaderGroup, PageTitle, PageSubtitle, and PageHeaderAction. Focus mode: wrap PageHeader + PageMain in PageFocus and put PageFocusToggle last in PageHeaderAction — the page fills the screen (with one DataTable, compact: only its rows scroll, the footer stays at the bottom); links that leave the page restore it first.",
    importPath: "@/ascendra-ui",
    importNames: [
      "PageHeader",
      "PageHeaderGroup",
      "PageTitle",
      "PageSubtitle",
      "PageHeaderAction",
      "PageFocus",
      "PageFocusToggle",
      "BackLink",
      "PageBackButton",
      "useBackTo",
    ],
    props: [
      {
        name: "href (BackLink)",
        type: "string",
        description:
          "The page's parent. BackLink always goes there: it is the page's way up, shown above the page header with an arrow.",
      },
      {
        name: "children (BackLink)",
        type: "React.ReactNode",
        description: 'What the link says, such as "Back to people".',
      },
      {
        name: "label (BackLink)",
        type: "string",
        description:
          'The parent\'s name, such as "People". When the page was opened by a cross-link, the title shows its own back icon, and BackLink then shows this label without an arrow, so only one back arrow is on screen.',
      },
      { name: "className (BackLink)", type: "string", description: "Extra classes on the link." },
      {
        name: "PageBackButton",
        type: "—",
        description:
          "The back icon beside the page title. Rendered by PageTitle itself, only when the page was opened by a cross-link built with useBackTo, and not while the page is focused. It returns to where the user came from, with that page's filters as they were.",
      },
      {
        name: "useBackTo(label)",
        type: "(label: string) => backTo(href)",
        description:
          "For a link that leaves this page for another section's page: backTo(href) adds this page's URL and the label to href, so that page shows a back icon reading \"Back to {label}\".",
      },
    ],
  },

  "page-bar": {
    slug: "page-bar",
    name: "Page Bar",
    description:
      "Horizontal toolbar for search, filters, and primary actions above page content. TableBar is the same row (stacked on small screens, side by side from sm) for a toolbar directly above a table.",
    importPath: "@/ascendra-ui",
    importNames: ["PageBar", "PageBarContent", "PageBarAction", "TableBar"],
    props: [],
  },

  "layout-guide": {
    slug: "layout-guide",
    name: "App Shell & Page Layout",
    description:
      "The frame every app is built in. Shell: PageLayout > Header, Nav, MainContainer > (SideBarToggle, SideBar, ContentArea > the page). A page inside ContentArea: PageHeader, then PageMain > PageWrapper > MainContent. PageContent sits below a PageBar and lays out main content beside an AsideContent. DashboardContent stacks dashboard rows. See the Layout Guide showcase page for the four page recipes.",
    importPath: "@/ascendra-ui",
    importNames: [
      "PageLayout",
      "MainContainer",
      "ContentArea",
      "PageMain",
      "PageWrapper",
      "MainContent",
      "PageContent",
      "DashboardContent",
    ],
    props: [
      {
        name: "PageLayout",
        type: "div props",
        description:
          "The root grid (min-h-screen; rows: Header, Nav, content). Applies the device's saved layout mode (centered or full width) and sidebar size (expanded or rail) before first paint.",
      },
      {
        name: "MainContainer",
        type: "main props",
        description:
          "The centered container under the top bars, holding the sidebar beside the content. Drops its max width in the full-width layout mode.",
      },
      {
        name: "ContentArea",
        type: "section props",
        description: "The flexible column beside the sidebar where each page renders (flex-1 min-w-0).",
      },
      {
        name: "PageWrapper",
        type: "div props",
        description:
          "Wraps a page's main content with a separator line above it, hidden when the page holds a Stepper.",
      },
      {
        name: "MainContent",
        type: "main props",
        description: "The page's main column: a full-width flex column with gap-6.",
      },
      {
        name: "PageContent",
        type: "div props",
        description:
          "A row below a PageBar (no top margin when it directly follows one) that places main content beside an AsideContent from lg up.",
      },
      {
        name: "DashboardContent",
        type: "div props",
        description: "A flex column with gap-4 for a dashboard's stacked rows of panels.",
      },
    ],
  },

  "aside-content": {
    slug: "aside-content",
    name: "Aside Content",
    description: "Aside panel with optional dimmed state and gradient mask for overflow content on mobile.",
    importPath: "@/ascendra-ui",
    importNames: ["AsideContent"],
    props: [{ name: "dimmed", type: "boolean", default: "false", description: "Applies a dim overlay on the aside." }],
  },

  "segment-control": {
    slug: "segment-control",
    name: "Segment Control",
    description:
      "One choice out of a few, all visible at once — a period (Past hour / 24 hours / 7 days), a view mode. A radio group: the chosen segment is raised on a muted track; arrow keys move between segments. For switching whole panels of content, use Tabs.",
    importPath: "@/ascendra-ui",
    importNames: ["SegmentControl", "SegmentControlItem"],
    props: [
      {
        name: "segments",
        type: "{ value: string; label: ReactNode; disabled?: boolean }[]",
        description:
          "The segments, in order — each rendered as a SegmentControlItem. Omit to compose SegmentControlItem children instead (icons, counts).",
      },
      { name: "value", type: "string", description: "The chosen segment (controlled)." },
      {
        name: "defaultValue",
        type: "string",
        description: "The initially chosen segment (uncontrolled). Defaults to the first of segments.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        description: "Called with the newly chosen segment — not when the chosen one is clicked again.",
      },
      { name: "size", type: "'sm' | 'default'", default: "'default'", description: "Segment height: 24px or 28px." },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Disables every segment (on SegmentControl), or one (on SegmentControlItem).",
      },
      { name: "value", type: "string", description: "This segment’s value (on SegmentControlItem, required)." },
      {
        name: "aria-label",
        type: "string",
        default: "'Options'",
        description:
          'Names the group for screen readers — say what the choice is about, e.g. "Period" (on SegmentControl).',
      },
    ],
  },

  tabs: {
    slug: "tabs",
    name: "Tabs",
    description: "Tabbed navigation with dirty-state dot indicator and disabled tab support.",
    importPath: "@/ascendra-ui",
    importNames: ["Tabs", "TabList", "TabTrigger", "TabContent"],
    props: [
      { name: "defaultValue", type: "string", description: "Initially active tab value (uncontrolled)." },
      { name: "value", type: "string", description: "Controlled active tab value." },
      { name: "onValueChange", type: "(value: string) => void", description: "Callback when the active tab changes." },
      { name: "disabled", type: "boolean", default: "false", description: "Disable a tab trigger (on TabTrigger)." },
      {
        name: "dirty",
        type: "boolean",
        default: "false",
        description: "Show unsaved-changes dot on a tab trigger (on TabTrigger).",
      },
    ],
  },

  "sidebar-menu": {
    slug: "sidebar-menu",
    name: "Sidebar Menu",
    description:
      "Expandable sidebar navigation with grouped menu sets, icon headers, active link detection, and an optional SideBarSearch wrapper that filters menu items by name as you type. SideBarLayoutToggle (first inside SideBar) turns the sidebar's edges into large-screen switches, remembered per device: the left edge toggles the page margins (centered ⇄ full width), the right edge collapses the sidebar to an icon rail and back. In the rail, items show their title in a tooltip, section titles become dividers, a menu with sub-items opens as a flyout on hover (the menu holding the current page stays highlighted), and search becomes an icon that expands the sidebar. Not for top-of-page navigation — use Nav for that.",
    importPath: "@/ascendra-ui",
    importNames: [
      "SideBar",
      "useSideBar",
      "SideBarFooter",
      "SideBarHeader",
      "SideBarMain",
      "SideBarOverlay",
      "SideBarSearch",
      "SideBarToggle",
      "SideBarLayoutToggle",
      "SideBarMenu",
      "SideBarMenuHeader",
      "SideBarMenuContent",
      "SideBarMenuItem",
      "SideBarMenuItemGroup",
      "SideBarMenuSet",
      "SideBarMenuSetTitle",
    ],
    props: [
      {
        name: "variant (SideBar)",
        type: "'plain' | 'branded' | 'texture'",
        default: "'plain'",
        description:
          "'plain' sits on the page background. 'branded' fills the sidebar with a deep gradient of --primary; 'texture' tiles a doodle texture under that colour (it keeps only its light and dark) with a veil that keeps the text readable — --sidebar-texture picks one of the library's seamless tiles: var(--sidebar-texture-science) (the default) or -chalkboard, each in ascendra-ui/assets/sidebar-textures/ under a free licence with attribution (SIDEBAR_TEXTURES holds the credit lines, which the app shows where textures are offered or in its credits); --sidebar-texture-size sets one tile's size (default 260px). Both coloured variants float as a rounded card at least a screen tall when docked, and turn the menu's tokens white-on-colour, so every SideBar* child works unchanged. Use them for a branded product (a school, a client); keep 'plain' for a neutral admin tool. Without the prop, SideBar follows a runtime theme's sidebar style for the mode on screen (saveThemeSettings / data-side-bar-style-light and data-side-bar-style-dark on <html>), else 'plain' — so light and dark can differ.",
      },
      { name: "basePath", type: "string", description: "Base path used for active link detection (on SideBarMenu)." },
      { name: "icon", type: "IconType", description: "Icon for the menu header (on SideBarMenuHeader)." },
      { name: "path", type: "string", description: "Link path for the menu item (on SideBarMenuItem)." },
      {
        name: "alternate",
        type: "'default' | 'stand-alone'",
        default: "'default'",
        description: "Layout variant for the menu item.",
      },
      {
        name: "children (SideBarSearch)",
        type: "ReactNode",
        description:
          "The menu tree to search — SideBarSearch walks it to extract searchable SideBarMenuItem entries; renders a filtered flat result list in place of the tree while a query is active.",
      },
      {
        name: "children (SideBarToggle)",
        type: "ReactNode",
        default: "'Menu'",
        description: "Label beside the menu button.",
      },
      {
        name: "className (SideBarLayoutToggle)",
        type: "string",
        description:
          "Applied to the edge handles' wrapper. No button or tooltip: hovering an edge shows only a system resize cursor pointing the way a click moves things; each edge is a keyboard-focusable button with an aria-label, showing a primary-coloured line while focused. The settings live on <html data-layout> / <html data-sidebar-size> and in localStorage — setLayoutMode / readLayoutMode and setSideBarSize / readSideBarSize for app code. Style a component for the rail with the rail: variant (theme.css), which applies only inside a docked, collapsed SideBar.",
      },
    ],
  },

  "with-copy-text": {
    slug: "with-copy-text",
    name: "With Copy Text",
    description: "Inline copy-to-clipboard trigger with icon feedback and an optional tooltip confirmation.",
    importPath: "@/ascendra-ui",
    importNames: ["WithCopyText"],
    props: [
      { name: "value", type: "string", description: "Text to copy to the clipboard." },
      {
        name: "opaque",
        type: "boolean",
        default: "false",
        description: "Show the copy icon without hover (always visible).",
      },
      {
        name: "timeout",
        type: "number",
        default: "1200",
        description: "Duration in ms before resetting the copied state.",
      },
      {
        name: "showTooltip",
        type: "boolean",
        default: "false",
        description: 'Show a "Copied" tooltip confirmation on click.',
      },
      {
        name: "onClick",
        type: "(e: MouseEvent) => void | Promise<string>",
        description: "Custom click handler; return a string to override what gets copied.",
      },
    ],
  },

  "name-avatar": {
    slug: "name-avatar",
    name: "Name Avatar",
    description:
      "Auto-generated avatar from name initials with a deterministic background color derived from the name.",
    importPath: "@/ascendra-ui",
    importNames: ["NameAvatar"],
    props: [
      { name: "name", type: "string", description: "Full name to generate initials from." },
      { name: "size", type: "number", default: "28", description: "Avatar size in pixels." },
      {
        name: "href",
        type: "string",
        description:
          "Optional URL. Given, the avatar is a focusable link; omitted, it renders a plain span — use that inside a button (a user-menu trigger) or a clickable row, where a nested link would be invalid.",
      },
    ],
  },

  "theme-toggle": {
    slug: "theme-toggle",
    name: "Theme Toggle",
    description: "Dark/light mode toggle button powered by next-themes.",
    importPath: "@/ascendra-ui",
    importNames: ["ThemeToggle"],
    props: [],
  },

  "pagination-button": {
    slug: "pagination-button",
    name: "Pagination Button",
    description: "Small bordered navigation button for pagination controls.",
    importPath: "@/ascendra-ui",
    importNames: ["PaginationButton"],
    props: [],
  },

  "row-action-button": {
    slug: "row-action-button",
    name: "Row Action Button",
    description: "Icon button for table row actions — hidden by default, visible on row hover.",
    importPath: "@/ascendra-ui",
    importNames: ["RowActionButton"],
    props: [
      {
        name: "opaque",
        type: "boolean",
        default: "false",
        description: "Show the button without row hover (always visible).",
      },
    ],
  },

  field: {
    slug: "field",
    name: "Field",
    description: "Compound form field wrapper with label, description, error display, and orientation variants.",
    importPath: "@/ascendra-ui",
    importNames: [
      "Field",
      "FieldSet",
      "FieldLegend",
      "FieldGroup",
      "FieldContent",
      "FieldLabel",
      "FieldTitle",
      "FieldDescription",
      "FieldSeparator",
      "FieldError",
    ],
    props: [
      {
        name: "orientation",
        type: "'vertical' | 'horizontal' | 'responsive'",
        default: "'vertical'",
        description: "Layout direction of the label and control (on Field).",
      },
      {
        name: "variant",
        type: "'legend' | 'label'",
        default: "'legend'",
        description: "Typography style for FieldLegend.",
      },
      {
        name: "errors",
        type: "Array<{ message?: string }>",
        description: "Array of error objects — deduplicates and displays messages (on FieldError).",
      },
    ],
  },

  "table-lookup": {
    slug: "table-lookup",
    name: "Table Lookup",
    description:
      "Table-based lookup field for large datasets — supports single and multi-select with chips, async search, and configurable multi-column display.",
    importPath: "@/ascendra-ui",
    importNames: ["TableLookup"],
    props: [
      {
        name: "columns",
        type: "TableLookupColumn<T>[]",
        description: "Column definitions — drives table headers and searchable field list.",
      },
      { name: "valueKey", type: "keyof T & string", description: "Key used as the unique identifier for each record." },
      {
        name: "labelKey",
        type: "keyof T & string",
        description: "Key whose value is shown in chips and the single-mode trigger.",
      },
      {
        name: "mode",
        type: "'single' | 'multiple'",
        default: "'single'",
        description: "Single replaces the selection on each pick; multiple accumulates chips.",
      },
      {
        name: "onSearch",
        type: "(query: string, field?: string) => Promise<T[]> | T[]",
        description: "Called to load or filter data. Receives the search string and optional field key.",
      },
      { name: "value", type: "T | T[] | null", description: "Controlled selected value(s)." },
      { name: "onChange", type: "(value: T | T[] | null) => void", description: "Called when the selection changes." },
      { name: "placeholder", type: "string", description: "Placeholder text shown when nothing is selected." },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Disables the trigger and prevents the popup from opening.",
      },
      {
        name: "invalid",
        type: "boolean",
        default: "false",
        description: "Applies a destructive outline to the trigger to signal a validation error.",
      },
    ],
  },

  combobox: {
    slug: "combobox",
    name: "Combobox",
    description: "Searchable dropdown with single and multi-select (chips) modes, built on Base UI.",
    importPath: "@/ascendra-ui",
    importNames: [
      "Combobox",
      "ComboboxInput",
      "ComboboxContent",
      "ComboboxList",
      "ComboboxItem",
      "ComboboxGroup",
      "ComboboxLabel",
      "ComboboxEmpty",
      "ComboboxSeparator",
      "ComboboxChips",
      "ComboboxChip",
      "ComboboxChipsInput",
    ],
    props: [
      {
        name: "showTrigger",
        type: "boolean",
        default: "true",
        description: "Show the chevron toggle button (on ComboboxInput).",
      },
      {
        name: "showClear",
        type: "boolean",
        default: "false",
        description: "Show the × clear button (on ComboboxInput).",
      },
      {
        name: "showRemove",
        type: "boolean",
        default: "true",
        description: "Show the × remove button on each chip (on ComboboxChip).",
      },
      { name: "disabled", type: "boolean", default: "false", description: "Disables the input (on ComboboxInput)." },
    ],
  },

  "sort-field": {
    slug: "sort-field",
    name: "Sort Field",
    description:
      "Picks the columns to sort by as chips in priority order, each toggling ascending / descending. The value is a list of sort tokens (`amount`, `issuedAt:desc`) — toOrderBy turns it into the API contract's `orderBy` param. Also a QueryDef param type: `type: 'sort'`.",
    importPath: "@/ascendra-ui",
    importNames: ["SortField", "toOrderBy", "parseSortToken", "formatSortToken"],
    props: [
      {
        name: "value",
        type: "string[]",
        description: "Required. Sort tokens in priority order — 'amount' (ascending) or 'issuedAt:desc'.",
      },
      {
        name: "onChange",
        type: "(value: string[]) => void",
        description:
          "Required. Called with the new tokens when a column is added, removed or has its direction switched.",
      },
      {
        name: "options",
        type: "{ value: string; label: string }[]",
        description: "Required. Sortable columns — value is the column name sent to the backend.",
      },
      { name: "maxItems", type: "number", description: "Most columns that can be sorted on at once." },
      { name: "placeholder", type: "string", default: "'Sort by…'", description: "Shown while no column is chosen." },
      { name: "invalid", type: "boolean", default: "false", description: "Shows the invalid outline." },
      { name: "disabled", type: "boolean", default: "false", description: "Disables the field." },
    ],
  },

  nav: {
    slug: "nav",
    name: "Nav",
    description: "Sticky horizontal navigation bar with muted background and horizontally scrollable content area.",
    importPath: "@/ascendra-ui",
    importNames: ["Nav"],
    props: [],
  },

  theme: {
    slug: "theme",
    name: "Theme Builder",
    description:
      "Presets, saved themes, fine-tuning, a preview and contrast checks for one theme, light and dark, kept in any ThemeStore. Changes show on the whole page as they are made and are kept only on Save (an UnsavedChangesBar); Cancel or leaving the page puts back what was kept. Save is refused while text fails its contrast check in either mode (themeProblems). For runtime themes in layers — a tenant's theme with each user's own on top: keep each in a ThemeStore (localThemeStore(scope) on the device, or the project's own over its API), pass the layer underneath as base, pick the theme to show with resolveTheme({ tenant, user }), and paint it before first paint with cacheTheme(owner, layers) and cachedThemeScript('user' | 'tenant'). A project's fixed default stays in app/globals.css.",
    importPath: "@/ascendra-ui",
    importNames: ["ThemeBuilder", "localThemeStore", "resolveTheme", "cacheTheme", "cachedThemeScript"],
    props: [
      {
        name: "store",
        type: "ThemeStore",
        description:
          "Where the theme and its saved themes are kept: localThemeStore(scope?) on this device, or a project store with the same five async methods (load, save, listSaved, saveNamed, removeSaved).",
      },
      {
        name: "base",
        type: "ThemeModes | null",
        default: "null",
        description:
          "The theme underneath (e.g. the tenant's under a user's), shown when nothing is saved and restored by the Use button; null = the app's own CSS.",
      },
      {
        name: "appDefault",
        type: "ThemeModes",
        description:
          "What the app's own CSS looks like, as settings, so the builder starts from what's on screen when there's no base.",
      },
      {
        name: "baseLabel",
        type: "string",
        default: "'the default theme'",
        description: "The name of the theme underneath, as in 'Use the default theme'.",
      },
      {
        name: "presets",
        type: "ThemePreset[]",
        default: "[]",
        description: "A project's own presets, shown before the library's.",
      },
      {
        name: "onSaved",
        type: "(modes: ThemeModes | null) => void",
        description: "Called after a save: the theme kept, or null when it went back to the theme underneath.",
      },
      {
        name: "onChange",
        type: "(modes: ThemeModes) => void",
        description: "Called whenever the theme on screen changes, saved or not.",
      },
      { name: "className", type: "string", description: "Classes on the outer wrapper." },
    ],
  },

  "unsaved-changes-bar": {
    slug: "unsaved-changes-bar",
    name: "Unsaved Changes Bar",
    description:
      "Fixed bottom bar that surfaces when a form has unsaved changes, with save/reset actions and status states.",
    importPath: "@/ascendra-ui",
    importNames: ["UnsavedChangesBar"],
    props: [
      { name: "isDirty", type: "boolean", description: "Shows the bar when true." },
      { name: "isSaving", type: "boolean", description: "Shows a loading spinner and hides action buttons." },
      {
        name: "isValid",
        type: "boolean",
        description: "When false on Save click, triggers nudge animation and validation message.",
      },
      {
        name: "onSave",
        type: "() => boolean | Promise<boolean> | void",
        description: "Called on Save; return true for success, false for error.",
      },
      { name: "onReset", type: "() => void", description: "Called on Reset click." },
      {
        name: "onInvalid",
        type: "() => void",
        description: "Called when Save is clicked on an invalid form — use to trigger field-level errors.",
      },
      { name: "message", type: "string", default: "'Unsaved changes'", description: "Idle state message." },
      { name: "saveLabel", type: "string", default: "'Save'", description: "Save button label." },
      { name: "resetLabel", type: "string", default: "'Reset'", description: "Reset button label." },
      {
        name: "className",
        type: "string",
        description: "Extra classes on the outer wrapper — use to offset centering when a sidebar is present.",
      },
    ],
  },

  "scroll-to-top": {
    slug: "scroll-to-top",
    name: "Scroll To Top",
    description:
      "Behavior-only component that scrolls the window to the top on every route change and disables browser scroll restoration.",
    importPath: "@/ascendra-ui",
    importNames: ["ScrollToTop"],
    props: [],
  },

  "export-csv-button": {
    slug: "export-csv-button",
    name: "Export CSV Button",
    description:
      "Button that downloads an array of objects as a CSV file on click, via the downloadCsv utility (@/ascendra-ui/utils/common.util). For a fully custom trigger, call downloadCsv (or the pure objectsToCsv, which just returns CSV text) directly instead of using this component.",
    importPath: "@/ascendra-ui",
    importNames: ["ExportCsvButton"],
    props: [
      { name: "data", type: "T[]", description: "Rows to export. Columns are the first row's own keys." },
      { name: "exclude", type: "(keyof T)[]", description: "Keys to omit from the exported columns." },
      {
        name: "filename",
        type: "string",
        description:
          'Base name — defaults to "export.csv". Either way, a timestamp is always inserted before the extension, e.g. "audit-events-2026-09-27T05-42-10.csv".',
      },
      {
        name: "title",
        type: "string",
        default: "'Export CSV'",
        description: "Button label. Ignored (used as the accessible name instead) when iconOnly is true.",
      },
      { name: "iconOnly", type: "boolean", default: "false", description: "Show only the icon, no visible label." },
      { name: "icon", type: "React.ReactNode", description: "Overrides the default download icon." },
      {
        name: "variant",
        type: "'primary' | 'secondary' | 'destructive' | 'ghost' | 'link'",
        default: "'secondary'",
        description: "Same variant prop as Button.",
      },
    ],
  },

  "date-time": {
    slug: "date-time",
    name: "Date Time",
    description:
      "Renders formatDateTime(value, options) as text, with an optional hover tooltip revealing the original timestamp as a full ISO string.",
    importPath: "@/ascendra-ui",
    importNames: ["DateTime"],
    props: [
      { name: "value", type: "string | Date", description: "The timestamp to format and display." },
      {
        name: "style",
        type: "'short' | 'medium' | 'long' | 'month' | 'relative'",
        default: "'medium'",
        description: "Same as formatDateTime's style option (`'month'` = \"Sep 2026\").",
      },
      {
        name: "time",
        type: "boolean",
        default: "false",
        description: "Append time-of-day. Ignored when style is 'relative'.",
      },
      {
        name: "relativeFallbackDays",
        type: "number",
        default: "7",
        description: "Beyond this age, 'relative' falls back to an absolute 'medium' date.",
      },
      {
        name: "showTooltip",
        type: "boolean",
        default: "false",
        description: "Show a hover tooltip with the original timestamp as a full ISO string.",
      },
      { name: "className", type: "string", description: "Applied to the rendered span." },
    ],
  },

  "with-empty-value": {
    slug: "with-empty-value",
    name: "With Empty Value",
    description:
      "Renders children when value is non-empty, or a fallback (default an em dash) when value is null, undefined, or an empty string. Use for a table cell or detail field whose data may be missing — not for loading/error states, see WithState.",
    importPath: "@/ascendra-ui",
    importNames: ["WithEmptyValue"],
    props: [
      {
        name: "value",
        type: "unknown",
        description: "Tested for emptiness — null, undefined, and an empty string all count as empty.",
      },
      { name: "fallback", type: "React.ReactNode", default: "'—'", description: "Rendered when value is empty." },
      { name: "children", type: "React.ReactNode", description: "Rendered when value is non-empty." },
    ],
  },

  "with-sheet-icon": {
    slug: "with-sheet-icon",
    name: "With Sheet Icon",
    description:
      "Display only: shows a panel icon after children on hover (on a touch screen, while pressed; or when their clickable parent is keyboard-focused), signalling that a click opens a sheet — the sheet counterpart of an external link's arrow. It adds no click, label or tooltip; wrap the content inside your own button. Space for the icon is always reserved, so nothing shifts.",
    importPath: "@/ascendra-ui",
    importNames: ["WithSheetIcon"],
    props: [
      { name: "children", type: "React.ReactNode", description: "The content the icon follows." },
      { name: "className", type: "string", description: "Applied to the wrapping span." },
    ],
  },

  "with-tooltip": {
    slug: "with-tooltip",
    name: "With Tooltip",
    description:
      "Wraps any children — plain text, multiple elements, a custom component — in a hoverable tooltip, without callers needing to worry about asChild's single-element requirement.",
    importPath: "@/ascendra-ui",
    importNames: ["WithTooltip"],
    props: [
      { name: "tooltip", type: "React.ReactNode", description: "Content shown inside the tooltip on hover/focus." },
      { name: "children", type: "React.ReactNode", description: "What gets wrapped — any shape, any number of nodes." },
      { name: "className", type: "string", description: "Applied to the wrapping span." },
    ],
  },

  "id-text": {
    slug: "id-text",
    name: "Id Text",
    description:
      'Fixed-monospace, truncated display for a uuid/id-shaped value ("head…tail"), with copy-to-clipboard and a full-value hover tooltip on by default. Composes WithCopyText and WithTooltip rather than reimplementing either.',
    importPath: "@/ascendra-ui",
    importNames: ["IdText"],
    props: [
      {
        name: "value",
        type: "string",
        description:
          "The full, untruncated id/uuid value — copied and shown in the tooltip in full, regardless of size.",
      },
      {
        name: "size",
        type: "'full' | 'sm' | 'md' | 'lg'",
        default: "'full'",
        description:
          "'full' shows the value as-is; 'sm'/'md'/'lg' truncate to \"head…tail\" with progressively more characters, kept on one line.",
      },
      {
        name: "copyable",
        type: "boolean",
        default: "true",
        description: "Copy-to-clipboard on click, with icon feedback.",
      },
      { name: "showTooltip", type: "boolean", default: "true", description: "Hover tooltip showing the full value." },
      {
        name: "className",
        type: "string",
        description: "Applied to the text span — the monospace font itself is fixed.",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Applied to the text span, e.g. to override font-size.",
      },
    ],
  },

  calendar: {
    slug: "calendar",
    name: "Calendar",
    description:
      "Full-featured calendar built on react-day-picker. Supports single, multiple, and range selection with optional month/year dropdowns.",
    importPath: "@/ascendra-ui",
    importNames: ["Calendar"],
    props: [
      {
        name: "fixedWeeks",
        type: "boolean",
        default: "true",
        description:
          "Always draw 6 week rows (padding with next-month days), so the height never changes while paging months — a popover opened above its field keeps its arrows under the cursor. Also on in DatePicker and DateRangePicker.",
      },
      { name: "mode", type: "'single' | 'multiple' | 'range'", description: "Selection mode." },
      { name: "selected", type: "Date | Date[] | DateRange | undefined", description: "Controlled selected value." },
      { name: "onSelect", type: "function", description: "Called when the selection changes." },
      { name: "showOutsideDays", type: "boolean", default: "true", description: "Show days from adjacent months." },
      {
        name: "captionLayout",
        type: "'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years'",
        description: "Caption style. Defaults to 'dropdown' when startMonth/endMonth are set.",
      },
      {
        name: "startMonth",
        type: "Date",
        description: "Earliest month available — also enables the dropdown caption.",
      },
      { name: "endMonth", type: "Date", description: "Latest month available." },
      {
        name: "numberOfMonths",
        type: "number",
        default: "1",
        description: "Number of months to display side-by-side.",
      },
    ],
  },

  "date-picker": {
    slug: "date-picker",
    name: "Date Picker",
    description: "Popover-based single date picker with a trigger button and an embedded Calendar.",
    importPath: "@/ascendra-ui",
    importNames: ["DatePicker"],
    props: [
      { name: "value", type: "Date | undefined", description: "Controlled selected date." },
      { name: "onChange", type: "(date: Date | undefined) => void", description: "Called when the date changes." },
      {
        name: "placeholder",
        type: "string",
        default: "'Pick a date'",
        description: "Trigger button placeholder text.",
      },
      { name: "disabled", type: "boolean", default: "false", description: "Disables the trigger button." },
      {
        name: "invalid",
        type: "boolean",
        default: "false",
        description: "Applies destructive outline to the trigger.",
      },
      { name: "fromYear", type: "number", description: "Enables year/month dropdown starting from this year." },
      { name: "toYear", type: "number", description: "Enables year/month dropdown ending at this year." },
      {
        name: "showClear",
        type: "boolean",
        default: "false",
        description:
          "Show a × while a value is set; clicking it (or Backspace/Delete on the trigger) clears to undefined without opening the calendar. The query panel turns it on for optional fields.",
      },
      {
        name: "minDate / maxDate",
        type: "Date",
        description: "Earliest / latest selectable day — days outside are disabled.",
      },
      {
        name: "editable",
        type: "boolean",
        default: "false",
        description:
          "Adds a pencil button: the field looks and opens the calendar as usual, and the pencil (or typing a digit on the focused field) switches to a dd/mm/yyyy text box, read on blur/Enter (unreadable text reverts, empty clears, Escape cancels). A range is typed in the same single field.",
      },
      {
        name: "dateFormat",
        type: "string",
        default: "'dd/MM/yyyy'",
        description:
          "date-fns pattern of the editable text box (display mode keeps the friendly format); /, - and . separators are all accepted.",
      },
      {
        name: "captionLayout",
        type: "CalendarProps['captionLayout']",
        description: "Caption style passed to the inner Calendar.",
      },
    ],
  },

  "date-range-picker": {
    slug: "date-range-picker",
    name: "Date Range Picker",
    description: "Popover-based date range picker with configurable month count and an embedded range Calendar.",
    importPath: "@/ascendra-ui",
    importNames: ["DateRangePicker"],
    props: [
      { name: "value", type: "DateRange | undefined", description: "Controlled selected range ({ from, to })." },
      {
        name: "onChange",
        type: "(range: DateRange | undefined) => void",
        description: "Called when the range changes.",
      },
      {
        name: "placeholder",
        type: "string",
        default: "'Pick a date range'",
        description: "Trigger button placeholder text.",
      },
      {
        name: "numberOfMonths",
        type: "number",
        default: "2",
        description: "Number of calendar months shown in the popover.",
      },
      { name: "disabled", type: "boolean", default: "false", description: "Disables the trigger button." },
      {
        name: "invalid",
        type: "boolean",
        default: "false",
        description: "Applies destructive outline to the trigger.",
      },
      { name: "fromYear", type: "number", description: "Enables year/month dropdown starting from this year." },
      { name: "toYear", type: "number", description: "Enables year/month dropdown ending at this year." },
      {
        name: "showClear",
        type: "boolean",
        default: "false",
        description:
          "Show a × while a value is set; clicking it (or Backspace/Delete on the trigger) clears to undefined without opening the calendar. The query panel turns it on for optional fields.",
      },
      {
        name: "minDate / maxDate",
        type: "Date",
        description: "Earliest / latest selectable day — days outside are disabled.",
      },
      {
        name: "editable",
        type: "boolean",
        default: "false",
        description:
          "Adds a pencil button: the field looks and opens the calendar as usual, and the pencil (or typing a digit on the focused field) switches to a dd/mm/yyyy text box, read on blur/Enter (unreadable text reverts, empty clears, Escape cancels). A range is typed in the same single field.",
      },
      {
        name: "dateFormat",
        type: "string",
        default: "'dd/MM/yyyy'",
        description:
          "date-fns pattern of the editable text box (display mode keeps the friendly format); /, - and . separators are all accepted.",
      },
      {
        name: "maxRangeDays",
        type: "number",
        description: "Longest range, counting both ends — once a start is picked, days beyond it are disabled.",
      },
    ],
  },

  "data-table": {
    slug: "data-table",
    name: "Data Table",
    description:
      "Feature-rich data table with built-in search, filtering, sorting, column management, and pagination — composed via DataTableProvider and QueryProvider.",
    importPath: "@/ascendra-ui",
    importNames: [
      "DataTable",
      "DataTableHeader",
      "DataTableHeaderRow",
      "DataTableHead",
      "DataTableBody",
      "DataTableRow",
      "DataTableCell",
      "DataTableHighlight",
      "DataTableWrapper",
      "DataTableFoot",
      "DataTableLoadingBody",
      "DataTableEmptyBody",
      "DataTableSearchInput",
      "DataTableColumnManager",
      "DataTableSortDropdown",
      "DataTableFilterDropdown",
      "DataTableFilterBar",
      "DataTableFilterItem",
      "DataTableSortIcon",
      "DataTableCheckboxCell",
      "DataTableCheckboxHead",
      "DataTableErrorBody",
      "DataTableBar",
      "DataTableBarAction",
      "DataTableBarContent",
      "DataTableExportButton",
      "DataTableSheetNavigator",
      "DataTableHeadAction",
      "DataTableHeadActionItem",
      "DataTableExportHeadAction",
      "DataTableRefreshHeadAction",
      "DataTableManageColumnsHeadAction",
      "DataTableBulkExportHeadAction",
      "DataTableBulkDeleteHeadAction",
      "DataTableRowAction",
      "DataTableRowActionItem",
      "DataTableEditRowAction",
      "DataTableDuplicateRowAction",
      "DataTableDeleteRowAction",
      "DataTableViewRowAction",
      "DataTableCopyValueAction",
      "DataTableRunQueryAction",
      "BatchNavigator",
      "ManageQueriesDialog",
      "QueryBar",
      "QueryFieldRenderer",
      "QueryParamPanel",
      "SaveQueryDialog",
    ],
    props: [
      { name: "key", type: "keyof T", description: "Data property key for this column." },
      { name: "label", type: "string", description: "Column header label." },
      {
        name: "type",
        type: "'string' | 'number' | 'date'",
        default: "'string'",
        description: "Data type — drives sort order and search formatting.",
      },
      {
        name: "sortable",
        type: "boolean",
        default: "true",
        description: "Set to false to remove the sort icon and click handler.",
      },
      {
        name: "freeze",
        type: "boolean",
        default: "false",
        description: "Always visible; cannot be hidden via the column manager.",
      },
      {
        name: "locked",
        type: "boolean",
        default: "false",
        description: "Column position cannot be changed by reordering.",
      },
      { name: "active", type: "boolean", default: "true", description: "Whether the column is visible by default." },
      {
        name: "filter",
        type: "boolean",
        default: "false",
        description: "Whether the column appears in the filter picker.",
      },
      {
        name: "align",
        type: "'left' | 'right'",
        default: "'left'",
        description:
          "Right-aligns the header (label and sort icon) and every cell — for counts and amounts, so the digits line up.",
      },
      {
        name: "displayValue",
        type: "(raw: string) => string",
        description: "Converts raw data values to labels in filter chips and options.",
      },
      {
        name: "pin",
        type: "'left' | 'right'",
        description:
          "Keeps the column in view at that edge while a wide table scrolls sideways. Pins run inward from an edge with no gap (a pin elsewhere is ignored, with a development warning); a pinned column is also frozen and locked. The selection checkbox joins the left pins; the row-action column is always pinned right. Off below 768 px.",
      },
      {
        name: "placeholder (DataTableSearchInput)",
        type: "string",
        default: "'Search...'",
        description: 'What the search box asks for — e.g. "Search staff".',
      },
    ],
  },

  item: {
    slug: "item",
    name: "Item",
    description:
      "Flexible list item with media, title, description, actions, header, and footer slots. Supports outline and muted variants.",
    importPath: "@/ascendra-ui",
    importNames: [
      "Item",
      "ItemMedia",
      "ItemContent",
      "ItemTitle",
      "ItemDescription",
      "ItemActions",
      "ItemGroup",
      "ItemSeparator",
      "ItemHeader",
      "ItemFooter",
    ],
    props: [
      {
        name: "variant",
        type: "'default' | 'outline' | 'muted'",
        default: "'default'",
        description: "Border and background style of the item (on Item).",
      },
      {
        name: "size",
        type: "'default' | 'sm' | 'xs'",
        default: "'default'",
        description: "Padding and gap size (on Item).",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Render as a child element using Radix Slot (on Item).",
      },
      {
        name: "variant",
        type: "'default' | 'icon' | 'image'",
        default: "'default'",
        description: "Media display type (on ItemMedia).",
      },
    ],
  },

  tooltips: {
    slug: "tooltips",
    name: "Tooltip",
    description:
      "Floating label that appears on hover or focus. Wraps Radix UI Tooltip with TooltipProvider, all four placements, and rich content support.",
    importPath: "@/ascendra-ui",
    importNames: ["Tooltip", "TooltipTrigger", "TooltipContent", "TooltipProvider"],
    props: [
      {
        name: "side",
        type: "'top' | 'right' | 'bottom' | 'left'",
        default: "'top'",
        description: "Which side the tooltip appears on (on TooltipContent).",
      },
      {
        name: "sideOffset",
        type: "number",
        default: "4",
        description: "Distance in px between trigger and tooltip (on TooltipContent).",
      },
      {
        name: "align",
        type: "'start' | 'center' | 'end'",
        default: "'center'",
        description: "Alignment relative to the trigger (on TooltipContent).",
      },
      {
        name: "delayDuration",
        type: "number",
        default: "700",
        description: "Hover delay in ms before showing (on TooltipProvider).",
      },
    ],
  },

  progress: {
    slug: "progress",
    name: "Progress & Stepper",
    description:
      "ProgressBar wraps Radix Progress with size and color variants plus an indeterminate animation. Stepper is a fully custom horizontal step indicator with four statuses. For a multi-step form, StepperProvider holds the steps and the current step, and StepperNavigator renders Previous and Next (Submit on the last step) inside it.",
    importPath: "@/ascendra-ui",
    importNames: ["ProgressBar", "Stepper", "StepperProvider", "StepperNavigator", "useStepperContext"],
    props: [
      { name: "value", type: "number", description: "ProgressBar — progress value 0–100. Omit for indeterminate." },
      { name: "size", type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", description: "ProgressBar — bar height." },
      {
        name: "color",
        type: "'default' | 'success' | 'warning' | 'destructive' | 'info'",
        default: "'default'",
        description: "ProgressBar — fill color.",
      },
      {
        name: "indeterminate",
        type: "boolean",
        default: "false",
        description: "ProgressBar — looping animation when progress is unknown.",
      },
      {
        name: "steps",
        type: "StepperItem[]",
        description: "Stepper — array of step objects with label, optional description, and optional status.",
      },
      {
        name: "currentStep",
        type: "number",
        description: "Stepper — active step index. Drives completed/active/pending status automatically.",
      },
      {
        name: "steps (StepperProvider)",
        type: "StepperStep[]",
        description:
          "Each step: label, optional description, and an optional onNext() => Promise<boolean> that validates before moving on. Returning false stays on the step.",
      },
      {
        name: "onSubmit (StepperProvider)",
        type: "() => Promise<boolean>",
        description: 'Runs when Next is pressed on the last step. StepperNavigator shows "Submitting…" meanwhile.',
      },
      {
        name: "StepperNavigator",
        type: "—",
        description:
          "No props. Previous (disabled on the first step) and Next or Submit, read from the StepperProvider context.",
      },
    ],
  },

  skeleton: {
    slug: "skeleton",
    name: "Skeleton",
    description:
      "Animated loading placeholder. Includes preset compositions for text blocks, user rows, stat tiles, cards, and table rows — built on shadcn skeleton.",
    importPath: "@/ascendra-ui",
    importNames: [
      "Skeleton",
      "SkeletonText",
      "SkeletonUser",
      "SkeletonCard",
      "SkeletonTableRow",
      "SkeletonTable",
      "SkeletonStat",
    ],
    props: [
      { name: "className", type: "string", description: "Skeleton — additional CSS classes to set size and shape." },
      { name: "lines", type: "number", default: "3", description: "SkeletonText — number of text lines." },
      { name: "rows", type: "number", default: "5", description: "SkeletonTable — number of data rows." },
    ],
  },

  "with-state": {
    slug: "with-state",
    name: "With State",
    description:
      "Self-guarding sibling components for a loading/error/empty/normal branch, without a ternary chain or nested `DataTable*Body` trio. Each state checks its own `if` prop independently — usable standalone anywhere, not just inside WithState, and nothing enforces the four are mutually exclusive, so pass non-overlapping conditions yourself. LoadingMessage/ErrorMessage/EmptyMessage are the gate-free default content each *State delegates to — use them directly when you need that default content nested inside your own wrapper (e.g. a Card) under a separately-gated *State, rather than nesting a *State inside itself.",
    importPath: "@/ascendra-ui",
    importNames: [
      "WithState",
      "LoadingState",
      "ErrorState",
      "EmptyState",
      "NormalState",
      "LoadingMessage",
      "ErrorMessage",
      "EmptyMessage",
    ],
    props: [
      {
        name: "if",
        type: "boolean",
        description: "Gates whether this branch renders. Required on every state component.",
      },
      {
        name: "children (WithState)",
        type: "React.ReactNode",
        description:
          "The sibling state components to render together — WithState itself is a decorative wrapper with no logic.",
      },
      {
        name: "children (LoadingState)",
        type: "React.ReactNode",
        description:
          "Optional. When given, fully overrides the default loading UI — title/description/icon/className are then ignored.",
      },
      {
        name: "title (LoadingState)",
        type: "string",
        default: "'Loading…'",
        description: "Heading shown in the default loading UI.",
      },
      {
        name: "description (LoadingState)",
        type: "string",
        default: "'Please wait while we load your data.'",
        description: "Body text shown in the default loading UI.",
      },
      {
        name: "icon (LoadingState)",
        type: "React.ReactNode",
        default: '<LuLoaderCircle className="animate-spin" />',
        description: "Icon shown in the default loading UI.",
      },
      {
        name: "children (ErrorState)",
        type: "React.ReactNode",
        description: "Optional. When given, fully overrides the default error UI.",
      },
      {
        name: "error (ErrorState)",
        type: "Error | null",
        description:
          "Source error. Its message becomes the default description when description is not explicitly set.",
      },
      {
        name: "title (ErrorState)",
        type: "string",
        default: "'Failed to load data'",
        description: "Heading shown in the default error UI.",
      },
      {
        name: "description (ErrorState)",
        type: "string",
        default: "error?.message ?? 'Something went wrong.'",
        description: "Body text shown in the default error UI.",
      },
      {
        name: "icon (ErrorState)",
        type: "React.ReactNode",
        default: "<LuCircleAlert />",
        description: "Icon shown in the default error UI.",
      },
      {
        name: "onRetry (ErrorState)",
        type: "() => void",
        description: "When given, renders a Retry button beneath the message.",
      },
      {
        name: "children (EmptyState)",
        type: "React.ReactNode",
        description: "Optional. When given, fully overrides the default empty UI.",
      },
      {
        name: "title (EmptyState)",
        type: "string",
        default: "'No results found'",
        description: "Heading shown in the default empty UI.",
      },
      {
        name: "description (EmptyState)",
        type: "string",
        default: "'There are no items to display right now.'",
        description: "Body text shown in the default empty UI.",
      },
      {
        name: "icon (EmptyState)",
        type: "React.ReactNode",
        default: "<LuTextSearch />",
        description: "Icon shown in the default empty UI.",
      },
      {
        name: "className (LoadingState / ErrorState / EmptyState)",
        type: "string",
        description:
          "Additional classes on the outer Empty container. Only applies to the default UI — dropped along with the rest of the default when children override it.",
      },
      {
        name: "children (NormalState)",
        type: "React.ReactNode",
        description: 'Required — there is no generic "success" UI, so real content must always be supplied.',
      },
      {
        name: "LoadingMessage / ErrorMessage / EmptyMessage",
        type: "component",
        description:
          "No `if` and no `children` prop — always render. Take the same title/description/icon/className props as their *State counterpart (plus error/onRetry on ErrorMessage), and are exactly what each *State renders internally when given no children. Use one directly when you need the default content wrapped in something (e.g. Card/CardPanel) while a separate *State (or any other condition) controls whether it shows at all.",
      },
    ],
  },

  "with-skeleton": {
    slug: "with-skeleton",
    name: "With Skeleton",
    description:
      "Minimal pair for \"real content vs. skeleton\" — pair SkeletonState with NormalState (from With State) to swap in a loading skeleton without a ternary. Deliberately has no built-in skeleton UI: a skeleton's shape (KPI tile vs. bar chart vs. table row) is always specific to what it's replacing, so both branches' content is supplied by the caller.",
    importPath: "@/ascendra-ui",
    importNames: ["WithSkeleton", "SkeletonState"],
    props: [
      { name: "if", type: "boolean", description: "Gates whether this branch renders." },
      {
        name: "children (WithSkeleton)",
        type: "React.ReactNode",
        description:
          "The SkeletonState/NormalState pair to render together — WithSkeleton itself is a decorative wrapper with no logic.",
      },
      {
        name: "children (SkeletonState)",
        type: "React.ReactNode",
        description:
          "Required — the skeleton markup to show while loading. Pair with NormalState (see With State) for the real-content branch.",
      },
    ],
  },

  "with-loading": {
    slug: "with-loading",
    name: "With Loading",
    description:
      "Narrower entry point into With State for a section where loading/normal are the only two states possible — no error, no empty. Pairs LoadingState with NormalState. Same components as With State, reused here so the wrapper's name itself tells a reader not to look for error/empty handling in this block.",
    importPath: "@/ascendra-ui",
    importNames: ["WithLoading", "LoadingState", "NormalState"],
    props: [
      { name: "if", type: "boolean", description: "Gates whether this branch renders." },
      {
        name: "children (WithLoading)",
        type: "React.ReactNode",
        description:
          "The LoadingState/NormalState pair to render together — WithLoading itself is a decorative wrapper with no logic, identical to WithState/WithSkeleton/WithError.",
      },
      {
        name: "children (LoadingState)",
        type: "React.ReactNode",
        description:
          "Optional — see With State for LoadingState's full prop reference (title/description/icon/className defaults).",
      },
      {
        name: "children (NormalState)",
        type: "React.ReactNode",
        description: 'Required — there is no generic "success" UI, so real content must always be supplied.',
      },
    ],
  },

  "with-error": {
    slug: "with-error",
    name: "With Error",
    description:
      "Narrower entry point into With State for a section where error/normal are the only two states possible — no loading, no empty (e.g. a value that's always already available except when a background action fails). Pairs ErrorState with NormalState. Same components as With State, reused here so the wrapper's name itself tells a reader not to look for loading/empty handling in this block.",
    importPath: "@/ascendra-ui",
    importNames: ["WithError", "ErrorState", "NormalState"],
    props: [
      { name: "if", type: "boolean", description: "Gates whether this branch renders." },
      {
        name: "children (WithError)",
        type: "React.ReactNode",
        description:
          "The ErrorState/NormalState pair to render together — WithError itself is a decorative wrapper with no logic, identical to WithState/WithSkeleton/WithLoading.",
      },
      {
        name: "children (ErrorState)",
        type: "React.ReactNode",
        description:
          "Optional — see With State for ErrorState's full prop reference (error/title/description/icon/onRetry/className defaults).",
      },
      {
        name: "children (NormalState)",
        type: "React.ReactNode",
        description: 'Required — there is no generic "success" UI, so real content must always be supplied.',
      },
    ],
  },

  "command-palette": {
    slug: "command-palette",
    name: "Command Palette",
    description:
      "Keyboard-first command palette dialog built on shadcn Command + Dialog. Groups commands with icons and shortcuts. Registers ⌘K/Ctrl+K via useCommandPalette hook.",
    importPath: "@/ascendra-ui",
    importNames: ["CommandPalette", "useCommandPalette"],
    props: [
      { name: "open", type: "boolean", description: "Controlled open state." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when open state changes." },
      { name: "groups", type: "CommandPaletteGroup[]", description: "Array of grouped command items." },
      { name: "placeholder", type: "string", default: "'Search commands…'", description: "Search input placeholder." },
      {
        name: "emptyMessage",
        type: "string",
        default: "'No results found.'",
        description: "Message shown when no items match.",
      },
    ],
  },

  "file-upload": {
    slug: "file-upload",
    name: "File Upload",
    description:
      "Fully custom file upload with three variants (dropzone, button, inline) and five controlled states (idle, dragover, uploading, success, error). Includes drag-and-drop, type validation, size limits, and a progress bar.",
    importPath: "@/ascendra-ui",
    importNames: ["FileUpload"],
    props: [
      {
        name: "variant",
        type: "'dropzone' | 'button' | 'inline'",
        default: "'dropzone'",
        description: "Layout variant.",
      },
      { name: "accept", type: "string", description: "Comma-separated accepted extensions or MIME types." },
      { name: "maxSize", type: "number", description: "Max file size in bytes — validated client-side." },
      { name: "multiple", type: "boolean", default: "false", description: "Allow selecting multiple files." },
      {
        name: "state",
        type: "'idle' | 'dragover' | 'uploading' | 'success' | 'error'",
        default: "'idle'",
        description: "Controlled state override.",
      },
      { name: "uploadProgress", type: "number", description: "Progress 0–100 shown during uploading state." },
      { name: "errorMessage", type: "string", description: "Error text in error state." },
      { name: "onFiles", type: "(files: File[]) => void", description: "Called with validated files when selected." },
      { name: "disabled", type: "boolean", default: "false", description: "Disables all interactions." },
    ],
  },

  "rich-text-editor": {
    slug: "rich-text-editor",
    name: "Rich Text Editor",
    description:
      "Tiptap-based rich text editor with a 6-action toolbar (bold, italic, strike, bullet list, numbered list, link). Controlled value/onChange API compatible with react-hook-form. Matches input ring and shadow tokens.",
    importPath: "@/ascendra-ui",
    importNames: ["RichTextEditor"],
    props: [
      { name: "value", type: "string", description: "Controlled HTML content." },
      { name: "onChange", type: "(html: string) => void", description: "Called with full HTML on every change." },
      {
        name: "placeholder",
        type: "string",
        default: "'Write something…'",
        description: "Placeholder shown in the empty editor.",
      },
      { name: "readOnly", type: "boolean", default: "false", description: "Hides toolbar and disables editing." },
      { name: "minHeight", type: "number", default: "120", description: "Min height of the editor area in px." },
      { name: "className", type: "string", description: "Additional CSS classes on the container." },
    ],
  },

  toasts: {
    slug: "toasts",
    name: "Toast",
    description:
      "Lightweight, accessible toast notifications powered by Sonner. Mount <Toaster /> once in the root layout and call toast() from anywhere.",
    importPath: "@/ascendra-ui",
    importNames: ["toast", "Toaster"],
    props: [
      { name: "description", type: "string", description: "Optional supporting text shown below the title." },
      {
        name: "action",
        type: "{ label: string; onClick: () => void }",
        description: "Inline action button shown inside the toast.",
      },
      {
        name: "duration",
        type: "number",
        default: "4000",
        description: "Auto-dismiss delay in milliseconds. Pass Infinity to persist.",
      },
      { name: "id", type: "string | number", description: "Unique ID for updating or dismissing a specific toast." },
    ],
  },

  "color-picker": {
    slug: "color-picker",
    name: "Color Picker",
    description:
      "Fully custom color picker using Radix DropdownMenu as the floating shell — the same token-aligned popover as all other dropdowns. Supports HSL sliders, hex input, and a configurable preset grid.",
    importPath: "@/ascendra-ui",
    importNames: ["ColorPicker"],
    props: [
      { name: "value", type: "string", default: "'#2563eb'", description: "Controlled hex color value (6-digit)." },
      {
        name: "onChange",
        type: "(hex: string) => void",
        description: "Called with the new hex when the color changes.",
      },
      {
        name: "presets",
        type: "string[]",
        description: "Array of hex preset swatches. Defaults to a 30-color system palette.",
      },
      {
        name: "presetsOnly",
        type: "boolean",
        default: "false",
        description: "Hide sliders and hex input — show only the preset grid.",
      },
      { name: "disabled", type: "boolean", default: "false", description: "Prevents opening the picker." },
      { name: "className", type: "string", description: "Additional CSS classes on the trigger button." },
    ],
  },
};
