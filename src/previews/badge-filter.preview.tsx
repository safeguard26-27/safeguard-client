// Figma "Badge-Web", "Filter-Web" 시안과 같은 배치. (Vitrine 미리보기 전용)
import { Badge } from "@/components/ui/badge"
import { FilterChip, FilterTag } from "@/components/ui/filter-chip"

/** @preview name="Badge/상태" */
export function BadgeStates() {
  return (
    <div className="flex gap-2.5">
      <Badge>정상</Badge>
      <Badge variant="warning">주의</Badge>
      <Badge variant="destructive">위험</Badge>
      <Badge>연결</Badge>
      <Badge variant="muted">미연결</Badge>
      <Badge>온라인</Badge>
      <Badge variant="muted">오프라인</Badge>
    </div>
  )
}

/** @preview name="Filter/칩·태그" */
export function FilterStates() {
  return (
    <div className="flex flex-col gap-4">
      {(["default", "lg"] as const).map((size) => (
        <div key={size} className="flex gap-2.5">
          <FilterChip size={size} defaultPressed>
            선택됨 (Active)
          </FilterChip>
          <FilterChip size={size}>미선택 (Default)</FilterChip>
          <FilterTag size={size} onRemove={() => {}}>
            태그 삭제
          </FilterTag>
        </div>
      ))}
    </div>
  )
}
