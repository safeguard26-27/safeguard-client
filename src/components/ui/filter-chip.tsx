import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { CheckIcon, XIcon } from "@phosphor-icons/react"

import { Toggle, toggleVariants } from "@/components/ui/toggle"

/*
 * Figma "Filter-Web" 시안. shadcn Toggle(outline)을 조합한다.
 * - FilterChip: 켜고 끄는 필터. 켜지면 체크 아이콘이 붙는다. (pressed / onPressedChange)
 * - FilterTag: 적용된 조건 태그. onRemove를 주면 X 버튼이 붙는다.
 */
type FilterSize = VariantProps<typeof toggleVariants>["size"]

function FilterChip({
  children,
  ...props
}: Omit<React.ComponentProps<typeof Toggle>, "variant">) {
  return (
    <Toggle data-slot="filter-chip" variant="outline" {...props}>
      <CheckIcon
        aria-hidden
        className="hidden group-data-[state=on]/toggle:block"
      />
      {children}
    </Toggle>
  )
}

function FilterTag({
  className,
  size = "default",
  onRemove,
  removeLabel = "삭제",
  children,
  ...props
}: React.ComponentProps<"span"> & {
  size?: FilterSize
  onRemove?: () => void
  /** X 버튼의 스크린리더용 이름 */
  removeLabel?: string
}) {
  return (
    <span
      data-slot="filter-tag"
      className={cn(
        toggleVariants({ variant: "outline", size }),
        "bg-neutral-50 hover:bg-neutral-50 hover:text-neutral-700",
        onRemove && "pr-1.5",
        className
      )}
      {...props}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          aria-label={removeLabel}
          onClick={onRemove}
          className="inline-flex items-center justify-center rounded-sm p-0.5 text-muted-foreground outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <XIcon aria-hidden />
        </button>
      )}
    </span>
  )
}

export { FilterChip, FilterTag }
