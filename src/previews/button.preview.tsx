// Figma "Button-Web" 시안과 같은 배치로 Button을 보여준다. (Vitrine 미리보기 전용)
import { PlusIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

const variants = ["default", "secondary", "outline", "ghost", "destructive"] as const
const sizes = ["sm", "default", "lg"] as const
const iconSizes = { sm: "icon-sm", default: "icon", lg: "icon-lg" } as const

function StateRow({
  variant,
  size,
  withIcon,
}: {
  variant: (typeof variants)[number]
  size: (typeof sizes)[number]
  withIcon: boolean
}) {
  const icon = withIcon ? <PlusIcon data-icon="inline-start" /> : null
  return (
    <div className="flex items-center gap-4">
      <Button variant={variant} size={size}>{icon}버튼</Button>
      <Button variant={variant} size={size} disabled>{icon}버튼</Button>
      <Button variant={variant} size={size} disabled aria-busy>
        <Spinner data-icon="inline-start" />
        버튼
      </Button>
    </div>
  )
}

/** @preview name="Button/전체 (variant × 상태)" */
export function ButtonMatrix() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        열: 기본 · 비활성 · 로딩 (hover·눌림은 기본 버튼에 마우스를 올리거나 눌러서 확인)
      </p>
      {sizes.map((size) => (
        <section key={size} className="flex flex-col gap-4">
          <h2 className="text-base font-bold">size: {size}</h2>
          {variants.map((variant) => (
            <div key={variant} className="flex items-center gap-6">
              <span className="w-24 text-sm">{variant}</span>
              <div className="flex flex-col gap-2">
                <StateRow variant={variant} size={size} withIcon={false} />
                <StateRow variant={variant} size={size} withIcon />
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}

/** @preview name="Button/아이콘 전용" */
export function IconButtons() {
  return (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => (
        <div key={variant} className="flex items-center gap-4">
          <span className="w-24 text-sm">{variant}</span>
          {sizes.map((size) => (
            <Button key={size} variant={variant} size={iconSizes[size]} aria-label="추가">
              <PlusIcon />
            </Button>
          ))}
          <Button variant={variant} size="icon" disabled aria-label="추가">
            <PlusIcon />
          </Button>
        </div>
      ))}
    </div>
  )
}
