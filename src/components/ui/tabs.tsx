import * as React from "react"
import { cn } from "cn"
import { Tabs as TabsPrimitive } from "radix-ui"

type TabsSize = "md" | "sm"

function Tabs({ className, orientation = "horizontal", ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" orientation={orientation} className={cn("group/tabs flex gap-2 data-horizontal:flex-col", className)} {...props} />
}

function TabsList({ className, variant = "line", size = "md", ...props }: React.ComponentProps<typeof TabsPrimitive.List> & { variant?: "default" | "line"; size?: TabsSize }) {
  return (
    <TabsPrimitive.List data-slot="tabs-list" data-variant={variant} data-size={size}
      className={cn("group/tabs-list inline-flex w-fit items-center text-muted-foreground", variant === "line" ? "border-b border-border" : "rounded-lg bg-muted p-[3px]", size === "md" ? "h-10" : "h-8", className)} {...props} />
  )
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger data-slot="tabs-trigger" className={cn(
      "relative inline-flex h-full items-center justify-center whitespace-nowrap px-4 text-base leading-5 font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[state=active]:text-primary",
      "group-data-[size=sm]/tabs-list:px-3 group-data-[size=sm]/tabs-list:text-[14px] group-data-[size=sm]/tabs-list:leading-4 group-data-[variant=default]/tabs-list:rounded-md group-data-[variant=default]/tabs-list:data-[state=active]:bg-background",
      "group-data-[variant=line]/tabs-list:after:absolute group-data-[variant=line]/tabs-list:after:inset-x-0 group-data-[variant=line]/tabs-list:after:bottom-0 group-data-[variant=line]/tabs-list:after:h-0.5 group-data-[variant=line]/tabs-list:after:bg-transparent group-data-[variant=line]/tabs-list:data-[state=active]:after:bg-primary",
      className
    )} {...props} />
  )
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn("flex-1 text-sm outline-none", className)} {...props} />
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
export type { TabsSize }
