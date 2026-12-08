"use client";

import { ComponentPreview } from "../component-preview";
import { SectionHeader } from "../section-header";
import { CodeBlock } from "../code-block";
import { PropsTable } from "../props-table";
import {
  SideBarMenu,
  SideBarMenuContent,
  SideBarMenuHeader,
  SideBarMenuItem,
  SideBarMenuSet,
  SideBarMenuSetTitle,
  SideBarSearch,
} from "@/ascendra-ui";
import { registry } from "@/lib/registry";
import { LuUsers, LuFileText, LuLayoutDashboard } from "react-icons/lu";

const meta = registry["sidebar-menu"];

export function SidebarMenuDocContent() {
  return (
    <div className="space-y-10">
      <ComponentPreview
        align="start"
        code={`import {
  SideBarMenu, SideBarMenuHeader, SideBarMenuContent,
  SideBarMenuItem, SideBarMenuSet, SideBarMenuSetTitle,
} from "@/ascendra-ui";

<SideBarMenu basePath="/merchant">
  <SideBarMenuHeader icon={LuUsers}>Parents</SideBarMenuHeader>
  <SideBarMenuContent>
    <SideBarMenuItem path="/merchant/parents">All Parents</SideBarMenuItem>
    <SideBarMenuItem path="/merchant/parents/new">Add Parent</SideBarMenuItem>
  </SideBarMenuContent>
</SideBarMenu>`}
      >
        <div className="w-52 rounded-lg border bg-background p-2">
          <SideBarMenu basePath="/showcase">
            <SideBarMenuHeader icon={LuUsers}>Parents</SideBarMenuHeader>
            <SideBarMenuContent>
              <SideBarMenuItem path="/showcase/parents">
                All Parents
              </SideBarMenuItem>
              <SideBarMenuItem path="/showcase/parents/new">
                Add Parent
              </SideBarMenuItem>
            </SideBarMenuContent>
          </SideBarMenu>
        </div>
      </ComponentPreview>

      <div className="space-y-8">
        <SectionHeader>Examples</SectionHeader>

        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">
            Grouped Menu Sets
          </h3>
          <p className="text-xs text-muted-foreground">
            Use{" "}
            <code className="rounded bg-muted px-1 font-mono text-xs">
              SideBarMenuSet
            </code>{" "}
            and{" "}
            <code className="rounded bg-muted px-1 font-mono text-xs">
              SideBarMenuSetTitle
            </code>{" "}
            to group related menus under a heading.
          </p>
          <ComponentPreview
            align="start"
            code={`<div className="flex flex-col gap-0.5">
  <SideBarMenuSet>
    <SideBarMenuSetTitle>Main</SideBarMenuSetTitle>
    <SideBarMenuItem path="/dashboard" icon={LuLayoutDashboard}>
      Dashboard
    </SideBarMenuItem>
  </SideBarMenuSet>

  <SideBarMenuSet>
    <SideBarMenuSetTitle>Management</SideBarMenuSetTitle>
    <SideBarMenu basePath="/merchant/parents">
      <SideBarMenuHeader icon={LuUsers}>Parents</SideBarMenuHeader>
      <SideBarMenuContent>
        <SideBarMenuItem path="/merchant/parents">All Parents</SideBarMenuItem>
        <SideBarMenuItem path="/merchant/parents/new">Add Parent</SideBarMenuItem>
      </SideBarMenuContent>
    </SideBarMenu>
    <SideBarMenu basePath="/merchant/invoices">
      <SideBarMenuHeader icon={LuFileText}>Invoices</SideBarMenuHeader>
      <SideBarMenuContent>
        <SideBarMenuItem path="/merchant/invoices">All Invoices</SideBarMenuItem>
      </SideBarMenuContent>
    </SideBarMenu>
  </SideBarMenuSet>
</div>`}
          >
            <div className="w-52 rounded-lg border bg-background p-2">
              <div className="flex flex-col gap-0.5">
                <SideBarMenuSet>
                  <SideBarMenuSetTitle>Main</SideBarMenuSetTitle>
                  <SideBarMenuItem
                    path="/showcase/dashboard"
                    icon={LuLayoutDashboard}
                  >
                    Dashboard
                  </SideBarMenuItem>
                </SideBarMenuSet>
                <SideBarMenuSet>
                  <SideBarMenuSetTitle>Management</SideBarMenuSetTitle>
                  <SideBarMenu basePath="/showcase/parents">
                    <SideBarMenuHeader icon={LuUsers}>
                      Parents
                    </SideBarMenuHeader>
                    <SideBarMenuContent>
                      <SideBarMenuItem path="/showcase/parents">
                        All Parents
                      </SideBarMenuItem>
                      <SideBarMenuItem path="/showcase/parents/new">
                        Add Parent
                      </SideBarMenuItem>
                    </SideBarMenuContent>
                  </SideBarMenu>
                  <SideBarMenu basePath="/showcase/invoices">
                    <SideBarMenuHeader icon={LuFileText}>
                      Invoices
                    </SideBarMenuHeader>
                    <SideBarMenuContent>
                      <SideBarMenuItem path="/showcase/invoices">
                        All Invoices
                      </SideBarMenuItem>
                    </SideBarMenuContent>
                  </SideBarMenu>
                </SideBarMenuSet>
              </div>
            </div>
          </ComponentPreview>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">
            Sidebar Search
          </h3>
          <p className="text-xs text-muted-foreground">
            Wrap your sidebar menu in{" "}
            <code className="rounded bg-muted px-1 font-mono text-xs">
              SideBarSearch
            </code>{" "}
            to add a search input that filters items directly from the children
            tree — no separate data config required.
          </p>
          <ComponentPreview
            align="start"
            code={`<SideBarSearch>
  <SideBarMenuSet>
    <SideBarMenuSetTitle>Management</SideBarMenuSetTitle>
    <SideBarMenu basePath="/merchant/parents">
      <SideBarMenuHeader icon={LuUsers}>Parents</SideBarMenuHeader>
      <SideBarMenuContent>
        <SideBarMenuItem path="/merchant/parents">All Parents</SideBarMenuItem>
        <SideBarMenuItem path="/merchant/parents/new">Add Parent</SideBarMenuItem>
      </SideBarMenuContent>
    </SideBarMenu>
    <SideBarMenu basePath="/merchant/invoices">
      <SideBarMenuHeader icon={LuFileText}>Invoices</SideBarMenuHeader>
      <SideBarMenuContent>
        <SideBarMenuItem path="/merchant/invoices">All Invoices</SideBarMenuItem>
      </SideBarMenuContent>
    </SideBarMenu>
  </SideBarMenuSet>
</SideBarSearch>`}
          >
            <div className="w-64 rounded-lg border bg-background overflow-hidden">
              <SideBarSearch>
                <div className="pb-2 pt-4">
                  <SideBarMenuSet>
                    <SideBarMenuSetTitle>Management</SideBarMenuSetTitle>
                    <SideBarMenu basePath="/showcase/parents">
                      <SideBarMenuHeader icon={LuUsers}>
                        Parents
                      </SideBarMenuHeader>
                      <SideBarMenuContent>
                        <SideBarMenuItem path="/showcase/parents">
                          All Parents
                        </SideBarMenuItem>
                        <SideBarMenuItem path="/showcase/parents/new">
                          Add Parent
                        </SideBarMenuItem>
                      </SideBarMenuContent>
                    </SideBarMenu>
                    <SideBarMenu basePath="/showcase/invoices">
                      <SideBarMenuHeader icon={LuFileText}>
                        Invoices
                      </SideBarMenuHeader>
                      <SideBarMenuContent>
                        <SideBarMenuItem path="/showcase/invoices">
                          All Invoices
                        </SideBarMenuItem>
                      </SideBarMenuContent>
                    </SideBarMenu>
                  </SideBarMenuSet>
                </div>
              </SideBarSearch>
            </div>
          </ComponentPreview>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">
            Edges: page margins and the icon rail
          </h3>
          <p className="text-xs text-muted-foreground">
            Put{" "}
            <code className="rounded bg-muted px-1 font-mono text-xs">
              SideBarLayoutToggle
            </code>{" "}
            first inside{" "}
            <code className="rounded bg-muted px-1 font-mono text-xs">
              SideBar
            </code>{" "}
            and, on a large screen, the sidebar&apos;s edges become switches —
            hover one and the cursor turns into an arrow pointing the way a
            click moves things (try this page&apos;s sidebar). The{" "}
            <strong className="font-medium text-foreground">left edge</strong>{" "}
            switches the page between{" "}
            <strong className="font-medium text-foreground">centered</strong>{" "}
            (content capped, margins either side) and{" "}
            <strong className="font-medium text-foreground">full width</strong>
            . The{" "}
            <strong className="font-medium text-foreground">right edge</strong>{" "}
            collapses the sidebar to an{" "}
            <strong className="font-medium text-foreground">icon rail</strong>{" "}
            and back. In the rail each item shows its title in a tooltip,
            section titles become dividers, a menu with sub-items opens as a
            flyout on hover (the menu holding the current page stays lit, and
            the flyout marks the page), and search becomes an icon that expands
            the sidebar. Both choices are remembered per device and applied
            before the first paint. Below the large breakpoint the edges are
            hidden — the sidebar is the slide-in menu there.
          </p>
          <CodeBlock
            code={`<PageLayout>
  <SideBarOverlay />
  <Header>…</Header>
  <Nav>…</Nav>
  <MainContainer>
    <SideBarToggle>Showcase</SideBarToggle>  {/* label beside the menu button — default "Menu" */}
    <SideBar>
      <SideBarLayoutToggle />
      <SideBarSearch>…</SideBarSearch>
    </SideBar>
    <ContentArea>{children}</ContentArea>
  </MainContainer>
</PageLayout>`}
          />
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">
            Branded and photo sidebars
          </h3>
          <p className="text-xs text-muted-foreground">
            <code className="rounded bg-muted px-1 font-mono text-xs">
              variant=&quot;branded&quot;
            </code>{" "}
            fills the sidebar with a deep gradient of the primary;{" "}
            <code className="rounded bg-muted px-1 font-mono text-xs">
              variant=&quot;photo&quot;
            </code>{" "}
            lays a photo under the same colour, keeping only its light and
            dark. Docked, both float as a card at least a screen tall; in the
            slide-in menu they fill it. Menu items, headers and search turn
            white-on-colour on their own.
          </p>
          <CodeBlock
            code={`// app/globals.css
:root {
  --primary: #016836;
  --sidebar-image: url("/sidebar.jpg");      /* photo variant only */
  --sidebar-image-position: center bottom;  /* which part shows; the photo sits at the bottom */
}

// app/layout.tsx
<SideBar variant="photo">
  <SideBarLayoutToggle />
  <SideBarSearch>…</SideBarSearch>
</SideBar>`}
          />
        </div>
      </div>

      <div className="space-y-4">
        <SectionHeader>Props</SectionHeader>
        <PropsTable props={meta.props ?? []} />
      </div>
    </div>
  );
}
