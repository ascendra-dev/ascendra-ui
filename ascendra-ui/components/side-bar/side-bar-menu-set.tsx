import { cn } from "@/ascendra-ui/shadcn";

export function SideBarMenuSet({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="side-bar-menu-set"
      className={cn(
        "not-first:mt-8 rail:not-first:mt-3 rail:not-first:border-t rail:not-first:border-border rail:not-first:pt-3",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
