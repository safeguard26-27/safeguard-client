import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const cardVariants = cva(
  "group/card flex flex-col gap-1 rounded-[12px] border border-input bg-card p-5 text-card-foreground transition-[background-color,border-color,box-shadow]",
  {
    variants: {
      variant: {
        default: "",
        elevated: "border-transparent shadow-md",
        hover: "border-primary shadow-md",
        selected: "border-primary bg-accent",
        action: "",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function Card({ className, variant, size = "default", ...props }: React.ComponentProps<"div"> & VariantProps<typeof cardVariants> & { size?: "default" | "sm" }) {
  return <div data-slot="card" data-variant={variant ?? "default"} data-size={size} className={cn(cardVariants({ variant }), size === "sm" && "gap-4 p-4", className)} {...props} />
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("grid gap-1", className)} {...props} />
}
function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-title" className={cn("text-lg leading-5 font-medium", className)} {...props} />
}
function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-description" className={cn("text-sm leading-4", className)} {...props} />
}
function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("text-sm leading-4", className)} {...props} />
}
function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-action" className={cn("mt-5 flex justify-end gap-2", className)} {...props} />
}
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-footer" className={cn("mt-5 flex items-center justify-end gap-2 group-data-[variant=action]/card:border-t group-data-[variant=action]/card:border-border group-data-[variant=action]/card:pt-3", className)} {...props} />
}

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardAction, CardFooter, cardVariants }
