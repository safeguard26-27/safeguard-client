import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/*
 * shadcn Button을 Figma "Component 최종 > WEB > Button-Web" 시안에 맞춘 것.
 * - 크기: sm 32 · default 40 · lg 48, 좌우 패딩 12/16/24, 글자 14 (아이콘 전용 icon-sm · icon · icon-lg)
 * - 상태: hover, 눌림(active → inset-shadow-pressed), disabled
 * - 로딩: <Button disabled aria-busy><Spinner data-icon="inline-start" />저장</Button>
 *   aria-busy면 비활성이어도 기본 색을 유지한다 (시안의 loading 열).
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:inset-shadow-pressed disabled:pointer-events-none disabled:not-aria-busy:bg-disabled disabled:not-aria-busy:text-disabled-foreground aria-busy:cursor-wait aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-600 active:bg-primary-600",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary-600 active:bg-secondary-600",
        outline:
          "border-primary bg-neutral-50 text-primary hover:border-primary-600 hover:bg-accent hover:text-accent-foreground active:border-primary-600 active:bg-accent active:text-accent-foreground disabled:not-aria-busy:border-border disabled:not-aria-busy:bg-neutral-50",
        ghost:
          "bg-transparent text-primary hover:bg-accent hover:text-accent-foreground active:bg-accent active:text-accent-foreground disabled:not-aria-busy:bg-transparent",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-danger-600 active:bg-danger-600 focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
        link: "text-primary underline-offset-4 hover:underline active:inset-shadow-none disabled:not-aria-busy:bg-transparent",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-8 px-3",
        lg: "h-12 px-6",
        icon: "size-10",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
