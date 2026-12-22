import { Fragment } from "react"
import { cn } from "cn"

import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

/*
 * Figma "Component 최종 > WEB > Summary-Web". 상태 요약 스트립 (전체 / 정상 / 주의 / 위험).
 * 라벨 14(시안 13) + 숫자 Bold 24(시안 26), 항목 사이 구분선.
 * tone은 숫자 색만 뜻한다. 서버 상태 코드를 어떤 tone으로 보여줄지는 쓰는 화면에서 정한다.
 */
const toneClass = {
  default: "text-foreground",
  normal: "text-secondary-900",
  warning: "text-warning-900",
  danger: "text-danger-600",
} as const

type SummaryItem = {
  label: string
  value: React.ReactNode
  tone?: keyof typeof toneClass
}

function SummaryStrip({
  className,
  items,
  ...props
}: React.ComponentProps<"div"> & { items: SummaryItem[] }) {
  return (
    <Card
      data-slot="summary-strip"
      className={cn(
        "flex-row items-center gap-0 rounded-xl px-2 py-4.5 shadow-summary ring-muted",
        className
      )}
      {...props}
    >
      {items.map((item, index) => (
        <Fragment key={item.label}>
          {index > 0 && <Separator orientation="vertical" className="h-11 self-center bg-muted" />}
          <dl className="flex min-w-0 flex-1 flex-col gap-0.5 px-6 leading-normal whitespace-nowrap">
            <dt className="text-sm text-muted-foreground">{item.label}</dt>
            <dd className={cn("text-2xl font-bold", toneClass[item.tone ?? "default"])}>
              {item.value}
            </dd>
          </dl>
        </Fragment>
      ))}
    </Card>
  )
}

export { SummaryStrip }
export type { SummaryItem }
