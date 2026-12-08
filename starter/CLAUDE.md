# CLAUDE.md

> **This file is yours.** It was created when this project was set up from Ascendra UI and is never touched automatically again. Claude Code reads it automatically — add project-specific conventions, API contracts, domain terminology, and team preferences here.

---

## What This Project Is

This project is built on **Ascendra UI** — a full-stack Next.js design system. The `ascendra-ui/` folder is the component library. It is **managed**: never edit files inside it — running `npm run ascendra-ui:update` (right here, no arguments) pulls the latest version from the public repo over the network and replaces the whole folder.

There is no version to track. An update always takes whatever is current in the source repo — review the diff after updating rather than relying on a changelog.

---

## Check the Library First

**Before writing any UI code**, check whether `ascendra-ui/components/` already has what you need — browse by category, or check `ascendra-ui/index.ts` for the full export list. Props are plain TypeScript types on each component; read the source directly rather than looking for separate docs.

**If a needed pattern is absent from the library**, implement it minimally with Tailwind and mark it:

```tsx
{/* TODO: ascendra-ui candidate — StatusTimeline — sequence of status events with icons; reusable across all record detail views */}
<div className="flex flex-col gap-3">
  {events.map((e) => (
    <div key={e.id} className="flex items-start gap-3 text-sm">
      <span className="mt-0.5 size-2 shrink-0 rounded-full bg-current" />
      <div>
        <p className="font-medium">{e.label}</p>
        <p className="text-muted-foreground">{e.date}</p>
      </div>
    </div>
  ))}
</div>
```

Run `grep -r "ascendra-ui candidate" .` to collect all flagged gaps at any time.

---

## Tech Stack

Everything below is pre-installed and pre-configured. **Do not add packages** without first checking whether an existing tool covers the need.

| Tool | Notes |
|---|---|
| **Next.js App Router** | `"use client"` directive, `<Link>` for routing, server components by default |
| **TypeScript** | All files must be `.ts` or `.tsx` — no `.js` exceptions |
| **Tailwind CSS** | Design tokens in `ascendra-ui/styles/theme.css` (managed); the brand — `--primary`, `--primary-foreground`, `--tint`, `data-theme` — is set in `app/globals.css`. Always use tokens, never hardcoded values |
| **CVA (`class-variance-authority`)** | Use for any variant-driven component |
| **react-hook-form** | `useForm`, `Controller`, `FormProvider` — standard for all forms |
| **zod + @hookform/resolvers/zod** | Schema validation; `zodResolver` passed to `useForm` |
| **@tanstack/react-query** | `QueryProvider` is in root layout; use `useQuery` / `useMutation` for data fetching |
| **axios** | Pre-configured HTTP client at `@/ascendra-ui/lib/api/client.ts` — auth token injected automatically |
| **recharts** | Chart primitives (`AreaChart`, `BarChart`, etc.) — always via `ChartContainer` from `@/ascendra-ui/shadcn` |
| **next-themes** | `ThemeProvider` in root layout; all design tokens auto-adapt to dark/light |
| **Runtime themes** | Only when people choose a theme at runtime: `ThemeBuilder` with a `ThemeStore` (a tenant's theme, each user's on top), `resolveTheme`, `cacheTheme` and `cachedThemeScript` to paint it before first paint. The fixed brand stays in `app/globals.css` |
| **Auth (your choice)** | The axios client takes its token from `setAccessTokenProvider()` — register it once at startup, e.g. `setAccessTokenProvider(async () => (await getSession())?.accessToken)` with next-auth |
| **react-icons/lu** | Lucide icons — always this package, never `lucide-react` directly or heroicons |
| **sonner** | Toasts — `<Toaster />` already in root layout; call `toast()` to trigger |
| **jspdf + html-to-image** | PDF generation and DOM-to-image capture — already installed; no need to add a PDF library |
| **fuse.js** | Client-side fuzzy search — already installed |
| **tiptap** | Rich text editor (`@tiptap/react`, starter-kit, extensions) — already installed |
| **date-fns** | Date formatting and arithmetic — already installed; use before reaching for moment/dayjs |

---

## Project Structure

```
app/
  layout.tsx              ← managed — root HTML shell + all providers (do not edit)
  globals.css              ← yours — imports ascendra-ui/styles/theme.css; set only the brand variables here
  starter/                 ← demo route — read it, then delete it
  {your-routes}/            ← your application pages go here
components/                ← your custom components
hooks/                      ← your custom hooks
lib/                        ← config files, constants, utilities
providers/                  ← custom React context providers
utils/                      ← pure stateless utility functions
ascendra-ui/                ← managed — do not edit (replaced wholesale on update)
ascendra.js                 ← run `npm run ascendra-ui:update` to pull the latest ascendra-ui/
CLAUDE.md                   ← this file — yours to update with project context
README.md                   ← your project README — yours to update
```

---

## Import Rules

```ts
// Library components — always from @/ascendra-ui
import { Button, Badge, DataTable, PageLayout } from "@/ascendra-ui";

// Tooltip* and Drawer* come from @/ascendra-ui like everything else:
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ascendra-ui";
import { Drawer, DrawerContent, DrawerHeader } from "@/ascendra-ui";

// shadcn exceptions — these come from @/ascendra-ui/shadcn, not @/ascendra-ui
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/ascendra-ui/shadcn";

// Chart primitives — always from recharts directly
import { AreaChart, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

// Icons — always react-icons/lu (Lucide), never lucide-react or heroicons
import { LuSearch, LuPlus, LuChevronDown } from "react-icons/lu";

// Path aliases — always use these, never relative paths
import { MyComponent } from "@/components/my-component"; // ✓
import { MyComponent } from "../../components/my-component"; // ✗
```

---

## Page Building

**Server vs client:** Server components by default. Add `"use client"` only when the component uses hooks, event handlers, browser APIs, or local state.

**New routes:** Create `app/{route}/page.tsx`. Your `app/layout.tsx` already wires up theming and providers — no extra wiring needed per route.

**Provider tree:** `QueryProvider`, `ThemeProvider`, and `TooltipProvider` are already in `app/layout.tsx`. Do not re-wrap pages in these providers.

**HTTP / data fetching:** Use the pre-configured `apiClient` from `@/ascendra-ui/lib/api/client.ts` for all API calls. It sends the Bearer token from the provider you registered with `setAccessTokenProvider()` (from `@/ascendra-ui/lib/api`), and its errors are `ApiError` — with `requestId` and per-field `messages` when the server sent them. Pair it with `useQuery` / `useMutation` from `@tanstack/react-query`.

**Forms:** All forms use `react-hook-form` + `zod`. See existing form components under `ascendra-ui/components/forms/` for the pattern.

**DataTable:** Two providers — choose based on data source:
- `DataTableWithQueryProvider` — data comes from the server via named queries; includes `QueryBar`, `QueryParamPanel`, React Query fetching, and saved-query persistence. Use this for any table that hits an API.
- `DataTableProvider` — you supply data directly as a prop; handles sorting, filtering, pagination client-side only. Use for static or already-loaded data sets.

See `ascendra-ui/components/data-table/` for the underlying pieces.

**Charts:** Wrap all charts in `<ChartContainer config={chartConfig}>` from `@/ascendra-ui/shadcn`.

---

## Branching Workflow

| Prefix | Use for |
|---|---|
| `feat/` | New features, pages, components |
| `fix/` | Bug fixes |
| `chore/` | Infra, config, dependency updates |
| `docs/` | Documentation and content changes |

Squash-merge feature branches to main — one clean commit per feature.

---

## Custom Component Conventions

When building components in `components/`, follow the same conventions as the library:

- **CVA for variants** — any component with visual variants must use `cva()` from `class-variance-authority`
- **`data-slot`** — add `data-slot="component-name"` on the root element of every component
- **Spread props** — always accept and spread `...props` and `className` on every component
- **Composable API** — prefer sub-components over `label` / `title` props

```tsx
"use client";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/ascendra-ui/shadcn";

const statusBadgeVariants = cva("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", {
  variants: {
    status: {
      active: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
      inactive: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
    },
  },
  defaultVariants: { status: "active" },
});

export function StatusBadge({
  className,
  status,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof statusBadgeVariants>) {
  return (
    <span
      data-slot="status-badge"
      className={cn(statusBadgeVariants({ status }), className)}
      {...props}
    />
  );
}
```

---

## Code Conventions

- **TypeScript only** — no `.js` files in `components/`, `hooks/`, `lib/`, `providers/`, `utils/`
- **No comments explaining what code does** — write self-documenting code; add a comment only when the WHY is non-obvious
- **No defensive error handling** — don't add try/catch or fallbacks for scenarios that can't happen
- **Validate at boundaries only** — user input and external API responses; trust internal code and framework guarantees

---

## Dos and Don'ts

### Do
- Check `ascendra-ui/components/` (or `ascendra-ui/index.ts`) for an existing component before building custom UI
- Use `apiClient` from `@/ascendra-ui/lib/api/client.ts` for all HTTP calls
- Use `useQuery` / `useMutation` from `@tanstack/react-query` for client-side data
- Import all icons from `react-icons/lu`
- Mark any custom pattern that could be reusable with `{/* TODO: ascendra-ui candidate — ... */}`

### Don't
- Edit any file inside `ascendra-ui/` — replaced wholesale on the next update
- Edit `app/layout.tsx` (managed), or put anything but brand overrides in `app/globals.css` — the tokens live in `ascendra-ui/styles/theme.css` and are replaced on update
- Re-wrap pages in `QueryProvider`, `ThemeProvider`, or `TooltipProvider` — already in root layout
- Use relative imports (`../../`) — always use path aliases (`@/`)
- Import from `lucide-react` directly — use `react-icons/lu`
- Add npm packages without checking whether an existing tool covers the need
