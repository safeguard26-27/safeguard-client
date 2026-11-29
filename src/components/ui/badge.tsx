import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/*
 * shadcn Badge를 Figma "Badge-Web" 시안에 맞춘 것. 상태(정상/주의/위험)와 연결 상태에만 쓴다.
 * height 22 · padding 4/8 · radius 4 · 테두리·점 없음.
 * variant는 색만 뜻한다. 서버 상태 코드를 어떤 variant로 보여줄지는 쓰는 화면에서 정한다
 * (코드 표 하드코딩 금지). 시안 예: 정상·연결·온라인 = default, 주의 = warning,
 * 위험 = destructive, 미연결·오프라인 = muted.
 */
const badgeVariants = cva(
  "group/badge inline-flex h-5.5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-sm border border-transparent px-2 py-1 text-xs font-normal whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-accent text-accent-foreground",
        warning: "bg-warning-50 text-warning-700",
        destructive: "bg-danger-50 text-danger-600",
        muted: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
