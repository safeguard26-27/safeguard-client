import { Summary } from "@/components/ui/summary"

const items = [
  { id: "all", label: "전체 설비", value: 248 },
  { id: "normal", label: "정상", value: 221, color: "#324c0e" },
  { id: "warning", label: "주의", value: 18, color: "#b45309" },
  { id: "danger", label: "위험", value: 6, color: "#ab2227" },
]

/** @preview name="Summary/상태 요약" */
export function SummaryStates() {
  return <div className="grid w-[1148px] gap-4">{([2, 3, 4] as const).map((columns) =>
    <div key={columns} className="grid gap-2"><p className="text-xs">{columns}개 항목</p><Summary items={items} columns={columns} /></div>
  )}</div>
}
